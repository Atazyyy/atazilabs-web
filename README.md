# AtaziLabs Web

Website jasa AtaziLabs: otomasi, chatbot AI, workspace Notion, dan aplikasi kecil untuk UMKM. Satu halaman dengan **kalkulator estimasi harga** yang hasilnya langsung dikirim ke WhatsApp.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS 4 · Vitest

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # tes logika kalkulator
npm run build
```

## Mengubah isi

| Mau ubah | File |
|---|---|
| Harga, layanan, 17 paket solusi + demo, add-on, "segera hadir", biaya bulanan, perawatan | `src/data/layanan.json` |
| Nomor WhatsApp, link sosial media, email | `src/config.ts` |
| Logika hitung estimasi | `src/lib/estimasi.ts` (+ tesnya di `estimasi.test.ts`) |
| Teks halaman (hero, FAQ, contoh karya) | `src/App.tsx` |
| Karya yang disorot (Rawitara + filmnya) | `src/components/KaryaUtama.tsx`, sampulnya di `src/assets/karya/` |

## Film Rawitara

Kartu teratas di bagian Karya membuka film demo 40 detik: versi lebar untuk laptop (sampai 4K), versi tegak untuk HP yang berdiri (sampai 1440×2560). Ketajamannya menyesuaikan layar dan internet penonton, dan videonya baru diunduh setelah tombolnya ditekan.

```bash
sh scripts/video.sh lebar    # sumbernya ../atazilabs-video/demo-rawitara (render/ dan audio/jadi/)
sh scripts/video.sh tegak
```

- Hasilnya di `public/video/` (ratusan MB, tidak masuk git). `npm run deploy` berhenti kalau foldernya belum ada atau tidak lengkap.
- Kenapa dipecah jadi potongan 4 detik (HLS), bukan satu MP4: Cloudflare Pages tidak melayani permintaan Range yang dibutuhkan iPhone, dan membatasi 25 MiB per file.
- Film diganti? Naikkan nomor folder `rawitara-1` di `scripts/video.sh`, `scripts/cek-film.mjs`, dan `KaryaUtama.tsx`.

## Halaman & SEO

- Beranda + **17 halaman solusi** (`/solusi/<id>/`), isi dari `src/data/layanan.json` (`kata` = kata kunci/H1, `intro` = paragraf pembuka).
- `npm run build` mencetak semua halaman jadi HTML statis (prerender) lengkap dengan judul, deskripsi, canonical, Open Graph, dan JSON-LD (ProfessionalService, Service, FAQPage, Breadcrumb), plus `sitemap.xml` & `robots.txt`.
- Alamat situs untuk canonical/sitemap ada di `SITUS` (`src/lib/seo.ts`), sekarang `https://labs.atazi.xyz`. Kalau pindah domain, ganti di sini dan di `scripts/og.mjs`, lalu `npm run og`.
- Gambar pratinjau WhatsApp/sosmed: `npm run og` (butuh Google Chrome) → `public/og/*.png`. Jalankan ulang kalau judul/harga berubah.

## Deploy ke Cloudflare Pages (labs.atazi.xyz)

Proyek Pages `atazilabs-web` (Direct Upload, akun Cloudflare Agni). Build jalan di laptop memakai `.env.local`, jadi tidak perlu isi environment variables di Cloudflare.

```bash
npx wrangler@4 login   # sekali saja per laptop
npm run deploy         # build + unggah ke produksi
```

- Alamat cadangan: `https://atazilabs-web.pages.dev`. Domain `labs.atazi.xyz` = CNAME ke alamat itu (DNS atazi.xyz di Rumahweb).
- Jangan jalankan `wrangler pages project create` / `wrangler deploy`: Wrangler 4 akan mengubah vite.config & package.json untuk Workers. Proyek sudah ada, cukup `npm run deploy`.
- `/solusi/x` otomatis dialihkan ke `/solusi/x/`. Alamat yang tidak ada memakai `public/404.html`. Header keamanan & cache di `public/_headers`.

## Brief online

Form 4 langkah di bagian `#brief`. Draf tersimpan di browser, ada jebakan bot (honeypot). Kalau `VITE_SUPABASE_URL` & `VITE_SUPABASE_ANON_KEY` diisi (lihat `.env.example`), brief tersimpan ke tabel `brief` di Supabase dan muncul di dashboard AtaziLabs Studio → *Brief masuk*. Tanpa itu, brief tetap bisa dikirim lewat WhatsApp atau diunduh.

## Aturan kalkulator

- Kisaran = jumlah harga minimum dan maksimum dari layanan + tambahan yang dipilih.
- 2 layanan utama atau lebih: diskon 10%. Butuh cepat: +25%.
- Dibulatkan ke Rp50.000 terdekat.
- Durasi = layanan terlama + 2 hari per layanan lain.
- Web app custom: angka disembunyikan, diarahkan ke konsultasi.
- Domain + hosting dan copywriting hanya bisa dipilih bersama landing page / web app (termasuk lewat paket solusi).
- Paket solusi dihitung seperti satu layanan (ikut diskon 2+ kebutuhan).
- Biaya bulanan = biaya pihak ketiga per layanan dasar (tidak dihitung dobel) + paket perawatan.

---

Dibuat oleh [Agni Miftah Fauzi](https://www.linkedin.com/in/agni-miftah-fauzi/).
