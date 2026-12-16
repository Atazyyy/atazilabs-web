// Semua kontak di satu tempat. Ganti di sini, bukan di komponen.

/** Nomor WhatsApp format internasional tanpa + atau spasi, mis. 6281234567890. Kosong = tombol WA nonaktif. */
export const WHATSAPP = ''

export const KONTAK = {
  instagram: 'https://www.instagram.com/atazilabs',
  tiktok: 'https://www.tiktok.com/@atazilabs',
  linkedin: 'https://www.linkedin.com/in/agni-miftah-fauzi/',
  /** Kosong = tidak ditampilkan di footer. */
  email: '',
}

export function linkWhatsApp(pesan: string): string | null {
  if (!WHATSAPP) return null
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(pesan)}`
}

export const PESAN_UMUM = 'Halo AtaziLabs, saya mau konsultasi.\nUsaha saya: (isi di sini)'
