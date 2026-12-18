// Buat gambar pratinjau (Open Graph) 1200x630 untuk tiap halaman → public/og/*.png
// Jalankan manual setelah judul/harga berubah: npm run og   (butuh Google Chrome terpasang)
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const data = JSON.parse(fs.readFileSync(path.join(akar, 'src/data/layanan.json'), 'utf8'))
const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const keluar = path.join(akar, 'public/og')
fs.mkdirSync(keluar, { recursive: true })

const rb = (n) => (n >= 1e6 ? `${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt` : `${Math.round(n / 1000)} rb`)
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const halaman = (judul, label, chips) => `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&family=Sora:wght@700;800&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;background:#070a06;color:#fff;position:relative}
.glow{position:absolute;width:760px;height:760px;border-radius:50%;background:radial-gradient(circle,rgba(198,244,50,.32),transparent 62%);right:-260px;top:-300px}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse 80% 70% at 70% 20%,#000 20%,transparent 75%)}
.isi{position:absolute;inset:64px 72px;display:flex;flex-direction:column}
.merek{display:flex;align-items:center;gap:14px;font-family:'Sora',sans-serif;font-weight:700;font-size:30px;letter-spacing:-.02em}.merek i{font-style:normal;color:#c6f432}
.label{margin-top:46px;color:#c6f432;font-weight:700;font-size:22px;letter-spacing:.14em;text-transform:uppercase}
h1{margin-top:14px;font-family:'Sora',sans-serif;font-size:62px;line-height:1.08;font-weight:700;letter-spacing:-.035em;max-width:1000px}
.chips{margin-top:auto;display:flex;gap:14px}
.chip{border:1.5px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);border-radius:999px;padding:12px 24px;font-size:24px;font-weight:700}
.chip.lime{background:#c6f432;color:#0b1406;border-color:#c6f432}
.url{position:absolute;right:72px;bottom:72px;font-size:22px;color:#9aa8a0;font-weight:500}</style></head><body>
<div class="glow"></div><div class="grid"></div><div class="isi">
<div class="merek"><svg width="52" height="52" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#C6F432"/><g transform="translate(6.2 5.4) scale(.098)" fill="#0B1406"><path d="M127 4h39a3 3 0 0 1 2.2 5L50 120.5a5 5 0 0 1-3.6 1.5H7a3 3 0 0 1-2.2-5L123.4 5.5A5 5 0 0 1 127 4z"/><path d="M89 88h106a2.5 2.5 0 0 1 1.5 4.5L27 210c-3 2-6.5-1.2-4.6-4.3L84.6 90.6A5 5 0 0 1 89 88z"/></g></svg><span>Atazi<i>Labs</i></span></div>
<div class="label">${esc(label)}</div><h1>${esc(judul)}</h1>
<div class="chips">${chips.map((c, i) => `<span class="chip ${i === 0 ? 'lime' : ''}">${esc(c)}</span>`).join('')}</div></div>
<div class="url">labs.atazi.xyz</div></body></html>`

const daftar = [
  ['beranda', halaman('Kerjaan berulang? Biar sistem yang kerjakan.', 'Studio otomasi & software · Bandung', ['31 demo bisa dicoba', 'Hitung estimasi', 'Garansi 14 hari'])],
  ...data.solusi.map((s) => [
    s.id,
    halaman(s.kata, data.kategori.find((k) => k.id === s.kategori)?.nama ?? 'Solusi', [`Mulai Rp${rb(s.min)}`, `${s.hariMin}–${s.hariMax} hari kerja`, 'Bandung & online']),
  ]),
]

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-'))
for (const [nama, html] of daftar) {
  const f = path.join(tmp, `${nama}.html`)
  fs.writeFileSync(f, html)
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=6000', `--screenshot=${path.join(keluar, `${nama}.png`)}`, `file:///${f.replace(/\\/g, '/')}`], { stdio: 'ignore' })
  process.stdout.write(`✓ ${nama}  `)
}
fs.rmSync(tmp, { recursive: true, force: true })
console.log(`\n${daftar.length} gambar di public/og/`)
