// Prepara i loghi: converte l'AVIF DAY OFF in PNG/WebP e scontorna il logo Random (toglie lo sfondo rosso).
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

// --- Random: flood fill dai bordi sul rosso di sfondo ---
const { data, info } = await sharp(`${SRC}/random.png`).extract({ left: 4, top: 4, width: 331, height: 333 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const px = (x, y) => (y * W + x) * 4
const bg = [data[0], data[1], data[2]]
const dist = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2])
const HARD = 60, SOFT = 120 // sotto HARD: trasparente; tra HARD e SOFT: bordo sfumato
const seen = new Uint8Array(W * H)
const stack = []
for (let x = 0; x < W; x++) stack.push([x, 0], [x, H - 1])
for (let y = 0; y < H; y++) stack.push([0, y], [W - 1, y])
while (stack.length) {
  const [x, y] = stack.pop()
  if (x < 0 || y < 0 || x >= W || y >= H) continue
  const k = y * W + x
  if (seen[k]) continue
  seen[k] = 1
  const i = k * 4
  const d = dist(i)
  if (d < HARD) {
    data[i + 3] = 0
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
  } else if (d < SOFT) {
    // pixel di bordo: alpha proporzionale e via il rosso "mescolato"
    const a = (d - HARD) / (SOFT - HARD)
    data[i + 3] = Math.round(255 * a)
    for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, Math.max(0, Math.round((data[i + c] - bg[c] * (1 - a)) / Math.max(a, 0.01))))
  }
}
const random = sharp(data, { raw: { width: W, height: H, channels: 4 } }).trim()
await random.clone().png().toFile(`${OUT}/random.png`)
await random.clone().webp({ quality: 92 }).toFile(`${OUT}/random.webp`)

for (const f of ['dayoff.png', 'random.png']) {
  const m = await sharp(`${OUT}/${f}`).metadata()
  console.log(f, m.width + 'x' + m.height, 'bg random:', bg.join(','))
}
