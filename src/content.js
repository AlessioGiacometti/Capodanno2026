// =====================================================================
//  TUTTI I TESTI DEL SITO — modifica qui, i componenti li leggono da qui.
//  Contenuti presi esclusivamente dalla scheda evento ufficiale.
// =====================================================================

// w = larghezza reale del file grande (serve al browser per scegliere la versione giusta)
const img = (p, w = 1800) => ({ src: `img/${p}.jpg`, srcSet: `img/${p}-800.jpg 800w, img/${p}.jpg ${w}w` })

export const EVENT = {
  // Mezzanotte del 1 gennaio 2027, ora italiana
  midnight: '2027-01-01T00:00:00+01:00',
  instagram: 'https://www.instagram.com/dayoff.event',
  instagramHandle: '@dayoff.event',
  // Profili Instagram mostrati nel footer, uno sotto l'altro
  instagramAccounts: [
    { handle: '@dayoff.event', url: 'https://www.instagram.com/dayoff.event' },
    { handle: '@randomchic.events', url: 'https://www.instagram.com/randomchic.events' },
  ],
  email: 'info.dayoffevent@gmail.com',
  maxPartecipanti: 10,
}

export const NAV = [
  { href: '#evento', label: "L'evento" },
  { href: '#video', label: 'Video' },
  { href: '#viaggio', label: 'Viaggio' },
  { href: '#hotel', label: 'Hotel' },
  { href: '#programma', label: 'Programma' },
  { href: '#quota', label: 'Quota' },
]

export const BRAND = {
  name: 'DAY OFF × Random Chic',
  partner: 'Random Chic',
}

export const HERO = {
  eyebrow: 'DAY OFF × Random Chic presentano',
  title: ['Capodanno', '2027'],
  place: 'Lizzano in Belvedere',
  lead: 'Dal 31 dicembre al 2 gennaio: tre giorni in montagna tra musica, après-ski e nuove esperienze.',
  facts: [
    { k: '31.12 – 02.01', v: '3 giorni in montagna' },
    { k: 'Lizzano', v: 'in Belvedere' },
    { k: '350 €', v: 'a persona' },
  ],
  // Clip muta in loop dal video ufficiale (orizzontale per desktop, verticale per telefono)
  video: 'video/hero.mp4',
  videoMobile: 'video/hero-mobile.mp4',
  poster: img('hero/copertina', 1280),
}

export const EVENTO = {
  eyebrow: "L'evento",
  title: ['Capodanno 2027', 'Lizzano in Belvedere'],
  big: "Il Capodanno è uno di quei momenti che meritano qualcosa di speciale. Quest'anno abbiamo deciso di viverlo in modo diverso: tre giorni in montagna, lontani dalla routine e immersi in un'atmosfera fatta di musica, après-ski e nuove esperienze.",
  body: [
    "Dal 31 dicembre al 2 gennaio, Day Off e Random Chic ti portano a Lizzano in Belvedere per un'esperienza che unisce l'atmosfera della montagna a un programma ricco di attività, momenti di condivisione e serate indimenticabili, tutto questo per inaugurare il nuovo anno nel migliore dei modi.",
    "Il modo migliore per iniziare il nuovo anno? È vivere qualcosa che non hai mai provato prima!",
  ],
  photo: { ...img('evento/gatto-neve', 1200), alt: 'Discesa dal gatto delle nevi davanti a Le Rocce, Corno alle Scale' },
  pillars: [
    { t: '3 giorni in montagna', d: 'Dal 31 dicembre al 2 gennaio a Lizzano in Belvedere.' },
    { t: 'Après-ski e DJ set', d: 'Le Rocce Club, La Tana del Lupo e il Palaghiaccio di Fanano con DJ set a bordo pista.' },
    { t: 'Hotel e trasporti', d: 'Camere hotel e trasporti privati da Casalecchio di Reno, inclusi nella quota.' },
  ],
}

export const VIDEO = {
  eyebrow: 'Il video',
  title: ['Capodanno', 'DAY OFF × Random Chic'],
  src: 'video/aftermovie.mp4',
  srcMobile: 'video/aftermovie-720.mp4',
  poster: 'img/video/poster.jpg',
  play: 'Guarda il video',
}

export const VIAGGIO = {
  eyebrow: 'Il viaggio',
  title: ['Si parte da', 'Casalecchio di Reno'],
  lead: "La quota comprende i trasporti privati per l'intera durata dell'esperienza: dalla partenza da Casalecchio di Reno fino al rientro dal Palaghiaccio di Fanano.",
  photo: { ...img('viaggio/bus'), alt: 'Gruppo con le valigie davanti al pullman' },
  specs: [
    { k: 'Partenza', v: '31.12 · Casalecchio di Reno' },
    { k: 'Rientro', v: '02.01 · Casalecchio di Reno' },
    { k: 'Trasporti', v: 'Privati, inclusi' },
  ],
}

export const HOTEL = {
  eyebrow: "L'hotel",
  title: 'Le camere',
  lead: 'Si dorme in camere hotel: 100 posti in tutto.',
  rooms: [
    { ...img('camere/camera-4'), alt: 'Camera con letto matrimoniale e soffitto in travi di legno', t: 'Camere hotel', d: 'Check-in nelle strutture il 31 dicembre, check-out il 2 gennaio dopo la colazione.' },
    { ...img('camere/camera-2'), alt: 'Camera con letto matrimoniale e letto singolo', t: '100 posti', d: 'I posti disponibili sono 100 in totale.' },
    { ...img('camere/camera-1'), alt: 'Camera con testiera in legno', t: 'Colazione a buffet', d: 'Prima colazione a buffet il 1° e il 2 gennaio.' },
  ],
}

export const PROGRAMMA = {
  eyebrow: 'Programma',
  title: 'Tre giorni, giorno per giorno',
  days: [
    {
      date: '31.12.2026',
      t: 'San Silvestro',
      items: [
        'Partenza da Casalecchio di Reno direzione Hotel',
        'Check-in nelle strutture',
        'Bombardino e brioche per iniziare al meglio la giornata',
        'Salita con la seggiovia al rifugio',
        'Pranzo convenzionato presso la baita',
        'Après-ski presso Le Rocce Club',
        'Discesa con il Gatto delle Nevi!!!',
        'Gran Cenone di Capodanno',
        "A seguire, evento in piazza a Lizzano in Belvedere per festeggiare l'arrivo del nuovo anno",
      ],
      key: true,
    },
    {
      date: '01.01.2027',
      t: 'Capodanno',
      items: [
        'Prima colazione a buffet',
        'Partenza in direzione La Tana del Lupo – Le Polle',
        'Pranzo convenzionato presso la baita',
        'Après-ski presso La Tana del Lupo!!',
        "Trasferimento in pulmino verso l'hotel",
        'Cena a tema, completata dal dessert della casa',
        'DJ set e serata in hotel',
      ],
    },
    {
      date: '02.01.2027',
      t: 'Last day',
      items: [
        'Prima colazione a buffet',
        'Check-out dalle strutture dopo la colazione',
        'Partenza in direzione Palaghiaccio di Fanano',
        'Ingresso al Palaghiaccio di Fanano con DJ set a bordo pista!!',
        'Ripartenza dal Palaghiaccio direzione Casalecchio di Reno',
      ],
    },
  ],
}

export const QUOTA = {
  eyebrow: 'Quota di partecipazione',
  price: '350 €',
  per: 'a persona',
  includes: "La quota comprende tutti i servizi e le attività del programma per l'intera durata dell'esperienza, inclusi i trasporti privati.",
  excludesTitle: 'La quota non comprende',
  excludes: ['Servizi aggiuntivi come skipass giornaliero o skibus.'],
  note: 'I pranzi in baita saranno disponibili presso le strutture convenzionate a tariffe dedicate ai partecipanti.',
}

export const REGISTRATI = {
  eyebrow: 'Registrazione',
  title: ['Prenota il', 'tuo posto'],
  lead: 'Lascia i tuoi contatti e indica quanti siete. Per ogni accompagnatore ci bastano nome, cognome e, se vuole, il profilo Instagram.',
  privacy: "Acconsento al trattamento dei dati per la gestione dell'evento.",
  doneTitle: 'Sei dentro.',
  doneText: 'Registrazione ricevuta.',
}

export const FOOTER = {
  claim: ['Unconventional venues,', 'unstoppable beats.'],
}
