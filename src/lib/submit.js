// Invio della registrazione al Google Apps Script collegato allo Spreadsheet.
// L'URL va in .env.local:  VITE_SHEETS_URL=https://script.google.com/macros/s/XXXX/exec
// Senza URL il sito funziona in modalità MOCKUP: simula l'invio e salva in localStorage.

const URL = import.meta.env.VITE_SHEETS_URL

export const isMockup = !URL

export async function submitRegistration(data) {
  const payload = { ...data, inviatoIl: new Date().toISOString(), pagina: location.href }

  if (!URL) {
    await new Promise((r) => setTimeout(r, 900))
    const all = JSON.parse(localStorage.getItem('dayoff-registrazioni') || '[]')
    all.push(payload)
    localStorage.setItem('dayoff-registrazioni', JSON.stringify(all))
    console.info('[MOCKUP] Registrazione salvata in localStorage', payload)
    return { ok: true, mockup: true }
  }

  // text/plain evita il preflight CORS: Apps Script risponde col JSON dopo il redirect
  const res = await fetch(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow',
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok || json.ok === false) throw new Error(json.error || 'Invio non riuscito')
  return json
}
