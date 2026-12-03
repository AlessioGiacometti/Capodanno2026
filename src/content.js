// =====================================================================
//  TUTTI I TESTI DEL SITO — modifica qui, i componenti li leggono da qui.
//  I valori marcati "PROVVISORIO" sono da sostituire con quelli definitivi.
// =====================================================================

const img = (p) => ({ src: `img/${p}.jpg`, srcSet: `img/${p}-800.jpg 800w, img/${p}.jpg 1800w` })

export const EVENT = {
  // Mezzanotte del 1 gennaio 2027, ora italiana
  midnight: '2027-01-01T00:00:00+01:00',
  instagram: 'https://www.instagram.com/dayoff.event',
  instagramHandle: '@dayoff.event',
  email: 'info.dayoffevent@gmail.com',
  maxPartecipanti: 10,
}

export const NAV = [
  { href: '#evento', label: "L'evento" },
  { href: '#viaggio', label: 'Viaggio' },
  { href: '#hotel', label: 'Hotel' },
  { href: '#programma', label: 'Programma' },
  { href: '#info', label: 'Info' },
]

export const BRAND = {
  name: 'DAY OFF × Random Chic',
  partner: 'Random Chic',
}

export const HERO = {
  eyebrow: 'DAY OFF × Random Chic presentano',
  title: ['Capodanno', '2027'],
  lead: "Una notte, un hotel tutto per noi, DJ set fino all'alba. Ti veniamo a prendere in bus.",
  facts: [
    { k: '31.12', v: 'Partenza in bus' },
    { k: '1 notte', v: 'In hotel' },
    { k: '01.01', v: 'Brunch e rientro' },
  ],
  // SLOT VIDEO: metti l'aftermovie in public/video/hero.mp4 (e hero-mobile.mp4, verticale, leggero)
  video: 'video/hero.mp4',
  videoMobile: 'video/hero-mobile.mp4',
  poster: img('viaggio/bus'),
}

export const EVENTO = {
  eyebrow: "L'evento",
  title: ['DAY OFF × Random Chic', 'Capodanno insieme'],
  // PROVVISORIO
  big: "Niente locale affollato, niente taxi introvabili alle quattro di notte. Per il 31 dicembre DAY OFF e Random Chic uniscono le loro community e le portano fuori città: partiamo insieme, dormiamo in hotel, balliamo fino all'alba.",
  body: "Il bus parte nel pomeriggio, check-in e cena, poi il party con i nostri DJ resident. Il primo gennaio ci svegliamo con calma, brunch in stile Morning Groove e si torna a casa. Tu pensi solo a goderti la notte.",
  pillars: [
    { t: 'Bus andata e ritorno', d: 'Si parte e si torna insieme. Nessuno guida dopo mezzanotte.' },
    { t: 'Camere in hotel', d: 'Doppie, triple e quadruple. Scegli tu con chi dividere la stanza.' },
    { t: "DJ set fino all'alba", d: 'Il sound DAY OFF dal countdown al sorgere del sole.' },
  ],
}

export const VIAGGIO = {
  eyebrow: 'Il viaggio',
  title: ['Si parte', 'tutti insieme'],
  lead: 'Ritrovo nel primo pomeriggio del 31, carichi le valigie e la festa comincia già a bordo. Il ritorno è il primo gennaio dopo il brunch.',
  photo: { ...img('viaggio/bus'), alt: 'Partecipanti DAY OFF con le valigie davanti al bus' },
  // PROVVISORIO
  specs: [
    { k: 'Ritrovo', v: 'Milano, da confermare' },
    { k: 'Partenza', v: '31.12, ore 15:00' },
    { k: 'Rientro', v: '01.01, ore 15:00' },
  ],
}

export const HOTEL = {
  eyebrow: "L'hotel",
  title: 'Le camere',
  lead: 'Legno, travi a vista e letti veri dopo una notte in pista. Scorri per vederle tutte.',
  rooms: [
    { ...img('camere/camera-4'), alt: 'Camera matrimoniale con soffitto in travi di legno', t: 'Doppia mansardata', d: 'Letto matrimoniale, travi a vista e finestra sul verde.' },
    { ...img('camere/camera-3'), alt: 'Camera quadrupla mansardata con letti in legno', t: 'Quadrupla', d: 'Un matrimoniale e due singoli: la stanza per il gruppo.' },
    { ...img('camere/camera-2'), alt: 'Camera tripla con letto matrimoniale e singolo', t: 'Tripla', d: 'Matrimoniale più singolo, armadio a giorno e parquet.' },
    { ...img('camere/camera-1'), alt: 'Camera matrimoniale con testiera in legno', t: 'Doppia classica', d: 'Testiera in legno e tutto il necessario per ricaricarsi.' },
  ],
}

export const PROGRAMMA = {
  eyebrow: 'Programma',
  title: 'Dal bus al brunch',
  // ORARI PROVVISORI
  steps: [
    { time: '31.12 · 15:00', t: 'Partenza', d: 'Ritrovo, valigie nel bagagliaio, si parte.' },
    { time: '31.12 · 18:00', t: 'Check-in', d: 'Arrivo in hotel e consegna delle camere.' },
    { time: '31.12 · 20:30', t: 'Cena', d: 'Cena di gala tutti insieme.' },
    { time: '31.12 · 23:00', t: 'Party & countdown', d: "DJ set, brindisi a mezzanotte, si balla fino all'alba.", key: true },
    { time: '01.01 · 11:30', t: 'Morning Groove', d: 'Brunch con musica per ripartire con calma.' },
    { time: '01.01 · 15:00', t: 'Rientro', d: 'Bus di ritorno al punto di partenza.' },
  ],
}

export const FAQ = {
  eyebrow: 'Info utili',
  title: ['Domande', 'frequenti'],
  items: [
    { q: 'Cosa è incluso nel pacchetto?', a: "Bus andata e ritorno, una notte in hotel, cena, ingresso al party e brunch del primo gennaio. Dettagli e prezzo in arrivo." },
    { q: 'Come funziona la registrazione?', a: 'Compili il modulo con i tuoi dati e i nomi di chi viene con te. Ti contattiamo noi su WhatsApp per confermare posto e pagamento.' },
    { q: 'Posso scegliere con chi dormire?', a: 'Sì: chi si registra nello stesso modulo viene sistemato nella stessa camera, in base alla disponibilità.' },
    { q: "C'è un limite di età?", a: "L'evento è riservato ai maggiorenni. Porta un documento valido." },
    { q: 'Quanti posti ci sono?', a: "I posti sono limitati ai letti dell'hotel. Registrati presto." },
  ],
}

export const REGISTRATI = {
  eyebrow: 'Registrazione',
  title: ['Prenota il', 'tuo posto'],
  lead: 'Lascia i tuoi contatti e indica quanti siete. Per ogni accompagnatore ci basta nome e cognome. Ti ricontattiamo noi per la conferma.',
  privacy: "Acconsento al trattamento dei dati per la gestione dell'evento.",
  doneTitle: 'Sei dentro.',
  doneText: 'Registrazione ricevuta. Ti scriviamo a breve per la conferma.',
}

export const FOOTER = {
  claim: ['Unconventional venues,', 'unstoppable beats.'],
}
