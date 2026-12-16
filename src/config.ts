// Semua kontak di satu tempat. Ganti di sini, bukan di komponen.

/** Nomor WhatsApp format internasional tanpa + atau spasi, mis. 6281234567890. Kosong = tombol WA nonaktif. */
export const WHATSAPP = ''

export const KONTAK = {
  instagram: 'https://www.instagram.com/atazilabs',
  tiktok: 'https://www.tiktok.com/@atazilabs',
  linkedin: 'https://www.linkedin.com/in/agni-miftah-fauzi/',
  portofolio: 'https://atazi.xyz',
  github: 'https://github.com/Atazyyy',
  /** Kosong = tidak ditampilkan di footer. */
  email: '',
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

export const PESAN_UMUM = 'Halo AtaziLabs, saya mau konsultasi.\nUsaha saya: (isi di sini)'
