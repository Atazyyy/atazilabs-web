// Sebelum deploy: semua potongan film yang disebut daftar putarnya harus ada dan di bawah batas 25 MiB Cloudflare Pages.
import fs from 'node:fs'
import path from 'node:path'

const akar = path.resolve(import.meta.dirname, '../public/video/rawitara-1')
let jumlah = 0
const cek = (file) => {
  if (!fs.existsSync(file)) throw new Error(`${file} belum ada. Buat dulu: sh scripts/video.sh lebar && sh scripts/video.sh tegak`)
  jumlah++
  if (fs.statSync(file).size > 25 * 1024 * 1024) throw new Error(`${file} lebih dari 25 MiB`)
  if (!file.endsWith('.m3u8')) return
  const isi = fs.readFileSync(file, 'utf8')
  for (const [, uri, baris] of isi.matchAll(/URI="([^"]+)"|^([^#\s].*)$/gm)) cek(path.join(path.dirname(file), (uri ?? baris).trim()))
}
for (const v of ['lebar', 'tegak']) cek(path.join(akar, v, 'film.m3u8'))
console.log(`Film lengkap: ${jumlah} file`)
