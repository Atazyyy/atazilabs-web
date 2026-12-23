// Semua kontak di satu tempat. Ganti di sini, bukan di komponen.

/** Nomor WhatsApp format internasional tanpa + atau spasi, mis. 6281234567890. Kosong = tombol WA nonaktif. */
export const WHATSAPP = '6285156893004'

export const KONTAK = {
  instagram: 'https://www.instagram.com/atazilabs',
  tiktok: 'https://www.tiktok.com/@atazilabs',
  linkedin: 'https://www.linkedin.com/in/agni-miftah-fauzi/',
  portofolio: 'https://atazi.xyz',
  github: 'https://github.com/Atazyyy',
  /** Kosong = tidak ditampilkan di footer. Diteruskan ke Gmail lewat Cloudflare Email Routing. */
  email: 'halo@atazi.xyz',
}

/** Supabase (opsional). Kalau diisi, brief dari website tersimpan ke tabel `brief` dan muncul di dashboard Studio. */
export const SUPABASE = {
  url: (import.meta.env.VITE_SUPABASE_URL as string | undefined) ?? '',
  anonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ?? '',
}

export function linkWhatsApp(pesan: string): string | null {
  if (!WHATSAPP) return null
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(pesan)}`
}

/** Nomor WA untuk dibaca orang, mis. 6285156893004 → 0851-5689-3004. Kosong kalau nomor belum diisi. */
export function waTampil(nomor: string = WHATSAPP): string {
  if (!nomor) return ''
  const lokal = nomor.replace(/^62/, '0')
  return [lokal.slice(0, 4), lokal.slice(4, 8), lokal.slice(8)].filter(Boolean).join('-')
}

export const PESAN_UMUM ='Halo AtaziLabs, saya mau konsultasi.\nUsaha saya: (isi di sini)'
