import data from '../data/layanan.json'

export type Layanan = (typeof data.layanan)[number]
export type Tambahan = (typeof data.tambahan)[number]

export interface Pilihan {
  /** kode layanan → jumlah (jumlah > 1 hanya untuk layanan per unit, mis. L3 per alur) */
  layanan: Record<string, number>
  tambahan: string[]
  kilat: boolean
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
    }

const { pengali } = data

export function bulatkan(nilai: number, ke = pengali.pembulatan): number {
  return Math.round(nilai / ke) * ke
}

/** Tambahan yang boleh dipilih untuk kombinasi layanan saat ini. */
export function tambahanTersedia(t: Tambahan, layananDipilih: string[]): boolean {
  if (!('hanyaUntuk' in t) || !t.hanyaUntuk) return true
  return t.hanyaUntuk.some((k) => layananDipilih.includes(k))
}

export function hitungEstimasi(p: Pilihan, sumber = data): HasilEstimasi {
  const dipilih = sumber.layanan.filter((l) => (p.layanan[l.kode] ?? 0) > 0)
  if (dipilih.length === 0) return { jenis: 'kosong' }

  const konsultasi = dipilih.find((l) => 'konsultasi' in l && l.konsultasi)
  if (konsultasi) return { jenis: 'konsultasi', mulaiDari: konsultasi.min }

  const kodeDipilih = dipilih.map((l) => l.kode)
  const tambahan = sumber.tambahan.filter(
    (t) => p.tambahan.includes(t.kode) && tambahanTersedia(t, kodeDipilih),
  )

  let min = 0
  let max = 0
  for (const l of dipilih) {
    const jumlah = p.layanan[l.kode]
    min += l.min * jumlah
    max += (l.max ?? l.min) * jumlah
  }
  for (const t of tambahan) {
    min += t.min
    max += t.max
  }

  const diskonMultiLayanan = dipilih.length >= sumber.pengali.minimalLayananUntukDiskon
  if (diskonMultiLayanan) {
    min *= sumber.pengali.diskonMultiLayanan
    max *= sumber.pengali.diskonMultiLayanan
  }
  if (p.kilat) {
    min *= sumber.pengali.kilat
    max *= sumber.pengali.kilat
  }

  // Durasi: layanan terlama + 2 hari untuk tiap layanan lain.
  const tambahHari = (dipilih.length - 1) * sumber.pengali.tambahHariPerLayanan
  const hariMin = Math.max(...dipilih.map((l) => l.hariMin ?? 0)) + tambahHari
  const hariMax = Math.max(...dipilih.map((l) => l.hariMax ?? 0)) + tambahHari

  return {
    jenis: 'kisaran',
    min: bulatkan(min, sumber.pengali.pembulatan),
    max: bulatkan(max, sumber.pengali.pembulatan),
    hariMin,
    hariMax,
    diskonMultiLayanan,
    kilat: p.kilat,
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
  return `${Math.round(n / 1000)} rb`
}
