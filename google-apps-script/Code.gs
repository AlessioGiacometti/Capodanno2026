/**
 * DAY OFF · Capodanno — riceve le registrazioni dal sito e le salva nello Spreadsheet.
 *
 * Due fogli (creati in automatico al primo invio):
 *  - "Registrazioni": una riga per modulo inviato (referente + elenco accompagnatori)
 *  - "Partecipanti":  una riga per ogni persona, con il suo Instagram (comodo per liste, camere, check-in)
 *
 * Ogni dato va nella colonna con il suo nome, ovunque sia: le colonne mancanti vengono aggiunte in fondo,
 * e le colonne aggiunte a mano nel foglio non vengono toccate.
 *
 * Installazione: vedi README.md, sezione "Google Sheets".
 */

const VERSION = '2026-12-06 instagram'
const SHEET_REG = 'Registrazioni'
const SHEET_PEOPLE = 'Partecipanti'
const MAX_PEOPLE = 10

const REG_COLS = ['Data', 'ID', 'Nome', 'Cognome', 'Cellulare', 'Email', 'N. persone', 'Accompagnatori', 'Stato',
  'Instagram referente', 'Instagram accompagnatori']
const PEOPLE_COLS = ['Data', 'ID gruppo', 'Ruolo', 'Nome', 'Cognome', 'Instagram', 'Cellulare referente', 'Email referente']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const d = JSON.parse(e.postData.contents)

    // validazione minima lato server
    const clean = (s, n) => String(s || '').trim().slice(0, n || 80)
    const nome = clean(d.nome), cognome = clean(d.cognome)
    const cell = clean(d.cellulare, 20), email = clean(d.email, 120).toLowerCase()
    const ig = clean(d.instagram, 40)
    const n = Math.min(MAX_PEOPLE, Math.max(1, parseInt(d.partecipanti, 10) || 1))
    const ospiti = (Array.isArray(d.ospiti) ? d.ospiti : []).slice(0, n - 1)
      .map(o => ({ nome: clean(o.nome), cognome: clean(o.cognome), ig: clean(o.instagram, 40) }))
    if (!nome || !cognome || !cell || !/@/.test(email)) return json({ ok: false, error: 'Dati mancanti' })

    const ss = SpreadsheetApp.getActiveSpreadsheet()
    const id = 'DO-' + Utilities.getUuid().slice(0, 8).toUpperCase()
    const now = new Date()

    const reg = sheet(ss, SHEET_REG, REG_COLS, { 'Instagram': 'Instagram referente' })
    writeRows(reg, [{
      'Data': now, 'ID': id, 'Nome': nome, 'Cognome': cognome, 'Cellulare': "'" + cell, 'Email': email,
      'N. persone': n,
      'Accompagnatori': ospiti.map(o => o.nome + ' ' + o.cognome).join(', '),
      'Stato': 'Da confermare',
      'Instagram referente': ig,
      'Instagram accompagnatori': ospiti.map(o => o.nome + ' ' + o.cognome + ': ' + (o.ig || '—')).join('\n'),
    }])

    const people = sheet(ss, SHEET_PEOPLE, PEOPLE_COLS)
    const person = (ruolo, p) => ({
      'Data': now, 'ID gruppo': id, 'Ruolo': ruolo, 'Nome': p.nome, 'Cognome': p.cognome, 'Instagram': p.ig,
      'Cellulare referente': "'" + cell, 'Email referente': email,
    })
    writeRows(people, [person('Referente', { nome, cognome, ig })].concat(ospiti.map(o => person('Accompagnatore', o))))

    return json({ ok: true, id: id, version: VERSION })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

// Per verificare quale codice è attivo: apri l'URL /exec nel browser e guarda "version"
function doGet() {
  return json({ ok: true, service: 'dayoff-capodanno', version: VERSION })
}

// Apre (o crea) il foglio e si assicura che abbia tutte le colonne: quelle mancanti vanno in fondo.
// renames: vecchi nomi di colonna da aggiornare, es. { 'Instagram': 'Instagram referente' }
function sheet(ss, name, cols, renames) {
  let sh = ss.getSheetByName(name)
  if (!sh) {
    sh = ss.insertSheet(name)
    sh.setFrozenRows(1)
  }
  const width = Math.max(sh.getLastColumn(), 1)
  const header = sh.getRange(1, 1, 1, width).getValues()[0].map(h => String(h).trim())
  Object.keys(renames || {}).forEach(old => {
    const i = header.indexOf(old)
    if (i >= 0 && header.indexOf(renames[old]) < 0) header[i] = renames[old]
  })
  cols.forEach(c => { if (header.indexOf(c) < 0) header[header[0] === '' && header.length === 1 ? 0 : header.length] = c })
  sh.getRange(1, 1, 1, header.length).setValues([header])
    .setFontWeight('bold').setBackground('#0b0b0b').setFontColor('#ffffff')
  return sh
}

// Scrive le righe mettendo ogni valore sotto l'intestazione con lo stesso nome
function writeRows(sh, objs) {
  const header = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map(h => String(h).trim())
  const rows = objs.map(o => header.map(h => (h in o ? o[h] : '')))
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, header.length).setValues(rows)
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
