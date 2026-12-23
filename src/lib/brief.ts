import { KONTAK, SUPABASE, WHATSAPP } from '../config'

/** Pesan saat brief gagal tersimpan: arahkan ke jalur yang benar-benar aktif (WA, email, atau Instagram). */
export function pesanGagal(wa: string = WHATSAPP, email: string = KONTAK.email): string {
  if (wa) return 'Brief belum tersimpan di server, tapi kamu tetap bisa mengirimnya lewat WhatsApp di bawah.'
  return `Brief belum tersimpan di server. Klik "Simpan salinan", lalu kirim filenya ${email ? `ke ${email} atau ` : 'lewat '}DM Instagram @atazilabs.`
}

export interface Brief {
  nama: string
  usaha: string
  jenis_usaha: string
  kota: string
  wa: string
  solusi: string[]
  masalah: string
  pengguna: string
  bahan: string[]
  referensi: string
  tenggat: string
  anggaran: string
  catatan: string
  estimasi: string
}

export const BRIEF_KOSONG: Brief = {
  nama: '',
  usaha: '',
  jenis_usaha: '',
  kota: 'Bandung',
  wa: '',
  solusi: [],
  masalah: '',
  pengguna: '',
  bahan: [],
  referensi: '',
  tenggat: '',
  anggaran: '',
  catatan: '',
  estimasi: '',
}

/** Validasi per langkah. Mengembalikan pesan error per kolom. */
export function cekLangkah(b: Brief, langkah: number): Partial<Record<keyof Brief, string>> {
  const e: Partial<Record<keyof Brief, string>> = {}
  if (langkah === 0) {
    if (b.nama.trim().length < 2) e.nama = 'Isi nama kamu'
    if (b.usaha.trim().length < 2) e.usaha = 'Isi nama usaha'
    if (!/^(\+?62|0)8\d{7,12}$/.test(b.wa.replace(/[\s-]/g, ''))) e.wa = 'Nomor WA belum valid (contoh 0812xxxxxxx)'
  }
  if (langkah === 1) {
    if (b.solusi.length === 0 && b.masalah.trim().length < 10) e.masalah = 'Pilih solusi atau ceritakan masalahnya (min. 10 huruf)'
  }
  if (langkah === 3) {
    if (!b.anggaran) e.anggaran = 'Pilih kisaran anggaran'
  }
  return e
}

/** Brief dalam format teks rapi (untuk WA & unduhan). */
export function briefKeTeks(b: Brief): string {
  return [
    `BRIEF PROYEK · ${b.usaha}`,
    '',
    `Nama: ${b.nama}`,
    `Usaha: ${b.usaha}${b.jenis_usaha ? ` (${b.jenis_usaha})` : ''}`,
    `Kota: ${b.kota}`,
    `WhatsApp: ${b.wa}`,
    '',
    `Solusi yang diminati: ${b.solusi.join(', ') || '-'}`,
    `Masalah utama: ${b.masalah || '-'}`,
    `Pengguna sistem: ${b.pengguna || '-'}`,
    '',
    `Bahan yang sudah ada: ${b.bahan.join(', ') || '-'}`,
    `Referensi: ${b.referensi || '-'}`,
    '',
    `Tenggat: ${b.tenggat || '-'}`,
    `Anggaran: ${b.anggaran}`,
    `Estimasi kalkulator: ${b.estimasi || '-'}`,
    `Catatan: ${b.catatan || '-'}`,
  ].join('\n')
}

export const supabaseAktif = () => Boolean(SUPABASE.url && SUPABASE.anonKey)

/** Simpan ke tabel `brief` lewat REST Supabase (tanpa pustaka tambahan). */
export async function kirimBrief(b: Brief): Promise<void> {
  const headers: Record<string, string> = {
    apikey: SUPABASE.anonKey,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  }
  // Kunci lama (anon) berbentuk JWT "eyJ…" dan juga dikirim sebagai Bearer.
  // Kunci baru (sb_publishable_…) bukan JWT, cukup lewat header apikey.
  if (SUPABASE.anonKey.startsWith('eyJ')) headers.Authorization = `Bearer ${SUPABASE.anonKey}`
  const res = await fetch(`${SUPABASE.url.replace(/\/$/, '')}/rest/v1/brief`, { method: 'POST', headers, body: JSON.stringify(b) })
  if (!res.ok) throw new Error(`Gagal mengirim (${res.status})`)
}
