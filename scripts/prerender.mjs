// Prerender: cetak setiap halaman jadi HTML statis lengkap dengan <head> SEO-nya,
// lalu buat sitemap.xml & robots.txt. Dijalankan otomatis oleh `npm run build`.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const akar = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(akar, 'dist')
const ssr = path.join(akar, 'dist-ssr')
const { render, semuaRute, metaUntuk, SITUS } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo:start-->')) throw new Error('Penanda <!--seo:start--> tidak ditemukan di index.html')

const rute = semuaRute()
for (const r of rute) {
  const m = metaUntuk(r)
  const url = `${SITUS}${m.path}`
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="id_ID" />`,
    `<meta property="og:site_name" content="AtaziLabs" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${m.og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...m.jsonLd.map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ].join('\n    ')
  const html = template
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, head)
    .replace('<div id="root"></div>', `<div id="root">${render(r)}</div>`)
  const keluar = r === '/' ? path.join(dist, 'index.html') : path.join(dist, r, 'index.html')
  fs.mkdirSync(path.dirname(keluar), { recursive: true })
  fs.writeFileSync(keluar, html)
}

const hariIni = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rute
    .map((r) => `  <url><loc>${SITUS}${r}</loc><lastmod>${hariIni}</lastmod><priority>${r === '/' ? '1.0' : r === '/privasi/' ? '0.3' : '0.8'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
)
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITUS}/sitemap.xml\n`)
fs.rmSync(ssr, { recursive: true, force: true })
console.log(`Prerender selesai: ${rute.length} halaman + sitemap.xml + robots.txt`)
