// Prepara i loghi per il sito: converte l'AVIF DAY OFF e ritaglia il logo Random Chic (bianco su trasparente).
// Uso: node scripts/process-logos.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = '_originali/loghi'
const OUT = 'public/img/brand'
mkdirSync(OUT, { recursive: true })

// --- DAY OFF (bianco) ---
const dayoff = sharp(`${SRC}/dayoff-bianco.avif`).trim()
await dayoff.clone().png().toFile(`${OUT}/dayoff.png`)
await dayoff.clone().webp({ quality: 90 }).toFile(`${OUT}/dayoff.webp`)

// --- Random Chic (bianco, già trasparente): toglie il vuoto attorno e lo porta a 240px di altezza ---
const trimmed = await sharp(`${SRC}/random-chic.png`).trim({ threshold: 1 }).png().toBuffer()
const random = sharp(trimmed).resize({ height: 240, withoutEnlargement: true })
await random.clone().png({ compressionLevel: 9 }).toFile(`${OUT}/random.png`)
await random.clone().webp({ quality: 92, alphaQuality: 100 }).toFile(`${OUT}/random.webp`)

for (const f of ['dayoff.png', 'random.png']) {
  const m = await sharp(`${OUT}/${f}`).metadata()
  console.log(f, m.width + 'x' + m.height)
}
