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
| Harga, layanan, add-on, diskon, paket perawatan | `src/data/layanan.json` |
| Nomor WhatsApp, link sosial media, email | `src/config.ts` |
| Logika hitung estimasi | `src/lib/estimasi.ts` (+ tesnya di `estimasi.test.ts`) |
| Teks halaman (hero, FAQ, contoh karya) | `src/App.tsx` |

## Aturan kalkulator

- Kisaran = jumlah harga minimum dan maksimum dari layanan + tambahan yang dipilih.
- 2 layanan utama atau lebih: diskon 10%. Butuh cepat: +25%.
- Dibulatkan ke Rp50.000 terdekat.
- Durasi = layanan terlama + 2 hari per layanan lain.
- Web app custom: angka disembunyikan, diarahkan ke konsultasi.
- Domain + hosting hanya bisa dipilih bersama landing page / web app.

---

Dibuat oleh [Agni Miftah Fauzi](https://www.linkedin.com/in/agni-miftah-fauzi/).
