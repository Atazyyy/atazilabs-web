// Data turunan untuk halaman per solusi. Dipakai halaman (tampilan) dan SEO (meta, JSON-LD) supaya isinya selalu sama.
import data from '../data/layanan.json'
import { hitungEstimasi, rupiah, rupiahSingkat, type Solusi } from './estimasi'

export const cariSolusi = (id: string) => data.solusi.find((s) => s.id === id)

/** Biaya pihak ketiga per bulan untuk satu solusi (tanpa perawatan). */
export function bulananSolusi(s: Solusi) {
  const h = hitungEstimasi({ solusi: [s.id], layanan: {}, tambahan: [], kilat: false })
  if (h.jenis !== 'kisaran') return { min: 0, max: 0, rincian: [] as { nama: string; ket: string }[] }
  return { min: h.bulananMin, max: h.bulananMax, rincian: h.rincianBulanan.map((r) => ({ nama: r.nama, ket: r.ket })) }
}

export function teksBulanan(s: Solusi) {
  const b = bulananSolusi(s)
  if (b.max === 0) return 'Tidak ada biaya langganan wajib.'
  return `Sekitar ${b.min === 0 ? 'Rp0' : rupiahSingkat(b.min)} – ${rupiahSingkat(b.max)} per bulan untuk tools pihak ketiga (${b.rincian.map((r) => r.ket.toLowerCase()).join('; ')}), dibayar langsung ke penyedianya.`
}

export function faqSolusi(s: Solusi): { t: string; j: string }[] {
  const demo = s.demo.map((d) => d.nama).join(' dan ')
  return [
    {
      t: `Berapa biaya ${s.nama.toLowerCase()}?`,
      j: `Kisarannya ${rupiah(s.min)} – ${rupiah(s.max)} sekali bayar, tergantung jumlah fitur dan integrasinya. Bisa juga langganan 12 bulan: setup 40% di awal, sisanya dicicil per bulan dan sudah termasuk perawatan. Harga pasti ada di penawaran tertulis setelah konsultasi gratis.`,
    },
    { t: 'Berapa lama pengerjaannya?', j: `Umumnya ${s.hariMin}–${s.hariMax} hari kerja setelah DP diterima, termasuk versi uji yang bisa kamu coba sebelum serah terima.` },
    { t: 'Ada biaya bulanan?', j: teksBulanan(s) },
    {
      t: 'Bisa lihat contohnya dulu?',
      j: `Bisa. Buka demo ${demo} di halaman ini. Nama usahanya fiktif, tapi sistemnya sungguhan dan bisa kamu klik.`,
    },
    {
      t: 'Saya di luar Bandung, bisa?',
      j: 'Bisa. Konsultasi, versi uji, dan serah terima dilakukan online, jadi lokasi tidak jadi masalah. Untuk klien di Bandung, pertemuan langsung juga bisa diatur.',
    },
  ]
}

/** Solusi lain di kategori yang sama (untuk tautan internal). */
export const solusiTerkait = (s: Solusi) => data.solusi.filter((x) => x.kategori === s.kategori && x.id !== s.id)

export const namaKategori = (id: string) => data.kategori.find((k) => k.id === id)?.nama ?? ''
