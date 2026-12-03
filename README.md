# DAY OFF · Capodanno 2027 — sito vetrina + registrazione

React + Vite, mobile-first. Stile dal sito ufficiale DAY OFF (nero, rosso stella, crema, titoli condensed),
costruito con le regole di [taste-skill](https://github.com/Leonxlnx/taste-skill): una sezione per schermo,
entrata dell'hero, un "momento" (le camere che si scoprono scorrendo), hover e press su tutto, niente fade on scroll.

## Avvio

```powershell
npm install
npm run dev
```

Apri l'indirizzo che stampa (anche il link "Network" dal telefono, sulla stessa Wi-Fi).
Build per la pubblicazione: `npm run build` → cartella `dist/` (statica, va su Netlify, Vercel, GitHub Pages…).

## Dove modificare

| Cosa | Dove |
|---|---|
| Tutti i testi, orari, FAQ, camere | `src/content.js` |
| Foto | `public/img/` (ogni foto ha la versione `-800.jpg` per il telefono) |
| Video dell'hero | `public/video/hero.mp4` (desktop) e `hero-mobile.mp4` (verticale, < 4 MB) |
| Loghi DAYOFF × Random Chic | `public/img/brand/` (generati da `_originali/loghi/` con `node scripts/process-logos.mjs`) |
| Colori e font | `src/styles.css`, blocco `:root` |
| Originali delle foto | `_originali/` |

## Google Sheets

1. Crea un Google Spreadsheet nuovo.
2. Menu **Estensioni → Apps Script**, cancella il codice e incolla `google-apps-script/Code.gs`. Salva.
3. **Esegui il deployment → Nuovo deployment → Tipo: App web**
   - Esegui come: **Me**
   - Chi può accedere: **Chiunque**
4. Autorizza, copia l'URL che finisce con `/exec`.
5. Nel progetto crea `.env.local` con: `VITE_SHEETS_URL=https://script.google.com/macros/s/…/exec`
6. Riavvia `npm run dev` (o rifai la build).

Al primo invio si creano due fogli: **Registrazioni** (una riga per modulo) e **Partecipanti** (una riga per persona).
Senza URL il sito resta in **modalità mockup**: simula l'invio e salva nel `localStorage` del browser.

Se modifichi `Code.gs` dopo il primo deploy: *Gestisci deployment → modifica → Nuova versione*, l'URL resta lo stesso.
