import data from '../data/layanan.json'

export type Layanan = (typeof data.layanan)[number]
export type Tambahan = (typeof data.tambahan)[number]
export type Solusi = (typeof data.solusi)[number]

export interface Pilihan {
  /** id paket solusi (mis. "booking") yang dipilih */
  solusi?: string[]
  /** kode layanan → jumlah (jumlah > 1 hanya untuk layanan per unit, mis. L3 per alur) */
  layanan: Record<string, number>
  tambahan: string[]
  kilat: boolean
  /** nama paket perawatan bulanan, opsional */
  perawatan?: string | null
  /** cara bayar: sekali bayar (default) atau langganan 12 bulan */
  bayar?: 'sekali' | 'langganan'
}

/** Aturan langganan: setup di depan, sisa dicicil + biaya pembiayaan, perawatan minimal Basic sudah termasuk. */
export const LANGGANAN = { porsiSetup: 0.4, biayaCicil: 0.1, bulan: 12, paketMinimal: 'Basic', pembulatanBulanan: 10000 }

export interface HasilLangganan {
  setupMin: number
  setupMax: number
  bulananMin: number
  bulananMax: number
  bulan: number
  paket: string
  totalMin: number
  totalMax: number
}

/** Ubah estimasi sekali bayar menjadi skema langganan. */
export function hitungLangganan(min: number, max: number, perawatan: string | null | undefined, sumber = data): HasilLangganan {
  const L = LANGGANAN
  const paket = sumber.perawatan.find((x) => x.nama === perawatan) ?? sumber.perawatan.find((x) => x.nama === L.paketMinimal)!
  const cicil = (n: number) => (n * (1 - L.porsiSetup) * (1 + L.biayaCicil)) / L.bulan
  const setupMin = bulatkan(min * L.porsiSetup)
  const setupMax = bulatkan(max * L.porsiSetup)
  const bulananMin = bulatkan(cicil(min) + paket.harga, L.pembulatanBulanan)
  const bulananMax = bulatkan(cicil(max) + paket.harga, L.pembulatanBulanan)
  return {
    setupMin,
    setupMax,
    bulananMin,
    bulananMax,
    bulan: L.bulan,
    paket: paket.nama,
    totalMin: setupMin + bulananMin * L.bulan,
    totalMax: setupMax + bulananMax * L.bulan,
  }
}

export interface BarisBulanan {
  nama: string
  min: number
  max: number
  ket: string
}

export type HasilEstimasi =
  | { jenis: 'kosong' }
  | { jenis: 'konsultasi'; mulaiDari: number }
  | {
      jenis: 'kisaran'
      min: number
      max: number
      hariMin: number
      hariMax: number
      diskonMultiLayanan: boolean
      kilat: boolean
      /** biaya berjalan per bulan: pihak ketiga + perawatan */
      bulananMin: number
      bulananMax: number
      rincianBulanan: BarisBulanan[]
    }

const { pengali } = data

export function bulatkan(nilai: number, ke = pengali.pembulatan): number {
  return Math.round(nilai / ke) * ke
}

/** Kode layanan dasar dari semua pilihan (layanan langsung + dasar tiap solusi). */
export function kodeDasar(p: Pilihan, sumber = data): string[] {
  const dariLayanan = Object.keys(p.layanan).filter((k) => p.layanan[k] > 0)
  const dariSolusi = sumber.solusi.filter((s) => p.solusi?.includes(s.id)).flatMap((s) => s.dasar)
  return [...new Set([...dariLayanan, ...dariSolusi])]
}

/** Tambahan yang boleh dipilih untuk kombinasi layanan saat ini. */
export function tambahanTersedia(t: Tambahan, layananDipilih: string[]): boolean {
  if (!('hanyaUntuk' in t) || !t.hanyaUntuk) return true
  return t.hanyaUntuk.some((k) => layananDipilih.includes(k))
}

export function hitungEstimasi(p: Pilihan, sumber = data): HasilEstimasi {
  const layananDipilih = sumber.layanan.filter((l) => (p.layanan[l.kode] ?? 0) > 0)
  const solusiDipilih = sumber.solusi.filter((s) => p.solusi?.includes(s.id))
  if (layananDipilih.length === 0 && solusiDipilih.length === 0) return { jenis: 'kosong' }

  const konsultasi = layananDipilih.find((l) => 'konsultasi' in l && l.konsultasi)
  if (konsultasi) return { jenis: 'konsultasi', mulaiDari: konsultasi.min }

  const dasar = kodeDasar(p, sumber)
  const tambahan = sumber.tambahan.filter((t) => p.tambahan.includes(t.kode) && tambahanTersedia(t, dasar))

  // Semua "item utama" (layanan atau solusi) diperlakukan sama untuk harga & durasi.
  const item = [
    ...layananDipilih.map((l) => ({
      min: l.min * p.layanan[l.kode],
      max: (l.max ?? l.min) * p.layanan[l.kode],
      hariMin: l.hariMin ?? 0,
      hariMax: l.hariMax ?? 0,
    })),
    ...solusiDipilih.map((s) => ({ min: s.min, max: s.max, hariMin: s.hariMin, hariMax: s.hariMax })),
  ]

  let min = item.reduce((a, x) => a + x.min, 0) + tambahan.reduce((a, t) => a + t.min, 0)
  let max = item.reduce((a, x) => a + x.max, 0) + tambahan.reduce((a, t) => a + t.max, 0)

  const diskonMultiLayanan = item.length >= sumber.pengali.minimalLayananUntukDiskon
  if (diskonMultiLayanan) {
    min *= sumber.pengali.diskonMultiLayanan
    max *= sumber.pengali.diskonMultiLayanan
  }
  if (p.kilat) {
    min *= sumber.pengali.kilat
    max *= sumber.pengali.kilat
  }

  // Durasi: item terlama + 2 hari untuk tiap item lain.
  const tambahHari = (item.length - 1) * sumber.pengali.tambahHariPerLayanan
  const hariMin = Math.max(...item.map((x) => x.hariMin)) + tambahHari
  const hariMax = Math.max(...item.map((x) => x.hariMax)) + tambahHari

  // Biaya bulanan: pihak ketiga per layanan dasar (tidak dobel) + perawatan.
  const rincianBulanan: BarisBulanan[] = sumber.layanan
    .filter((l) => dasar.includes(l.kode) && l.bulanan.max > 0)
    .map((l) => ({ nama: l.nama, min: l.bulanan.min, max: l.bulanan.max, ket: l.bulanan.ket }))
  const paket = sumber.perawatan.find((x) => x.nama === p.perawatan)
  if (paket) rincianBulanan.push({ nama: `Perawatan ${paket.nama}`, min: paket.harga, max: paket.harga, ket: 'Dibayar ke AtaziLabs' })

  return {
    jenis: 'kisaran',
    min: bulatkan(min, sumber.pengali.pembulatan),
    max: bulatkan(max, sumber.pengali.pembulatan),
    hariMin,
    hariMax,
    diskonMultiLayanan,
    kilat: p.kilat,
    bulananMin: rincianBulanan.reduce((a, x) => a + x.min, 0),
    bulananMax: rincianBulanan.reduce((a, x) => a + x.max, 0),
    rincianBulanan,
  }
}

export function rupiah(n: number): string {
  return 'Rp' + n.toLocaleString('id-ID')
}

/** Singkat: 1500000 → "1,5 jt", 500000 → "500 rb" */
export function rupiahSingkat(n: number): string {
  if (n >= 1_000_000) {
    const jt = n / 1_000_000
    return `${jt.toLocaleString('id-ID', { maximumFractionDigits: 1 })} jt`
  }
  if (n === 0) return 'Rp0'
  return `${Math.round(n / 1000)} rb`
}
