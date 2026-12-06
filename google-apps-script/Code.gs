/**
 * DAY OFF · Capodanno — riceve le registrazioni dal sito e le salva nello Spreadsheet.
 *
 * Due fogli (creati in automatico al primo invio):
 *  - "Registrazioni": una riga per modulo inviato (referente + elenco accompagnatori)
 *  - "Partecipanti":  una riga per ogni persona (comodo per liste, camere, check-in)
 *
 * Installazione: vedi README.md, sezione "Google Sheets".
 */

const SHEET_REG = 'Registrazioni'
const SHEET_PEOPLE = 'Partecipanti'
const MAX_PEOPLE = 10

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

    const reg = sheet(ss, SHEET_REG, ['Data', 'ID', 'Nome', 'Cognome', 'Cellulare', 'Email', 'N. persone', 'Accompagnatori', 'Stato', 'Instagram referente', 'Instagram accompagnatori'])
    reg.appendRow([now, id, nome, cognome, "'" + cell, email, n,
      ospiti.map(o => o.nome + ' ' + o.cognome).join(', '), 'Da confermare', ig,
      ospiti.map(o => o.nome + ' ' + o.cognome + ': ' + (o.ig || '—')).join('\n')])

    const people = sheet(ss, SHEET_PEOPLE, ['Data', 'ID gruppo', 'Ruolo', 'Nome', 'Cognome', 'Cellulare referente', 'Email referente', 'Instagram'])
    const rows = [[now, id, 'Referente', nome, cognome, "'" + cell, email, ig]]
      .concat(ospiti.map(o => [now, id, 'Accompagnatore', o.nome, o.cognome, "'" + cell, email, o.ig]))
    people.getRange(people.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows)

    return json({ ok: true, id: id })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

// Per verificare che il deploy risponda: apri l'URL /exec nel browser
function doGet() {
  return json({ ok: true, service: 'dayoff-capodanno' })
}

function sheet(ss, name, header) {
  let sh = ss.getSheetByName(name)
  if (!sh) {
    sh = ss.insertSheet(name)
    sh.appendRow(header)
    sh.setFrozenRows(1)
  } else if (sh.getLastColumn() < header.length) {
    // foglio creato con una versione precedente: aggiunge in fondo le colonne nuove (es. Instagram)
    sh.getRange(1, 1, 1, header.length).setValues([header])
  } else {
    return sh
  }
  sh.getRange(1, 1, 1, header.length).setFontWeight('bold').setBackground('#0b0b0b').setFontColor('#ffffff')
  return sh
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
