import { describe, expect, it } from 'vitest'
import { bulatkan, hitungEstimasi, rupiah, rupiahSingkat } from './estimasi'

describe('hitungEstimasi', () => {
  it('kosong kalau belum ada layanan', () => {
    expect(hitungEstimasi({ layanan: {}, tambahan: ['A2'], kilat: false })).toEqual({ jenis: 'kosong' })
  })

  it('satu layanan tanpa diskon', () => {
    const h = hitungEstimasi({ layanan: { L1: 1 }, tambahan: [], kilat: false })
    expect(h).toMatchObject({ jenis: 'kisaran', min: 1_500_000, max: 2_500_000, hariMin: 5, hariMax: 7, diskonMultiLayanan: false })
  })

  it('contoh di playbook: L1 + L2 + A2 → Rp2.500.000 – Rp4.950.000', () => {
    const h = hitungEstimasi({ layanan: { L1: 1, L2: 1 }, tambahan: ['A2'], kilat: false })
    expect(h).toMatchObject({ jenis: 'kisaran', min: 2_500_000, max: 4_950_000, diskonMultiLayanan: true, hariMin: 7, hariMax: 9 })
  })

  it('kilat menambah 25%', () => {
    const h = hitungEstimasi({ layanan: { L1: 1 }, tambahan: [], kilat: true })
    expect(h).toMatchObject({ min: 1_900_000, max: 3_150_000 }) // 1.875.000 → 1,9 jt; 3.125.000 → 3,15 jt
  })

  it('L3 dihitung per alur', () => {
    const h = hitungEstimasi({ layanan: { L3: 3 }, tambahan: [], kilat: false })
    expect(h).toMatchObject({ min: 1_500_000, max: 4_500_000, diskonMultiLayanan: false })
  })

  it('L6 menyembunyikan angka', () => {
    const h = hitungEstimasi({ layanan: { L1: 1, L6: 1 }, tambahan: [], kilat: false })
    expect(h).toEqual({ jenis: 'konsultasi', mulaiDari: 5_000_000 })
  })

  it('A5 diabaikan kalau tidak ada L5/L6', () => {
    const tanpa = hitungEstimasi({ layanan: { L1: 1 }, tambahan: ['A5'], kilat: false })
    expect(tanpa).toMatchObject({ min: 1_500_000, max: 2_500_000 })
    const dengan = hitungEstimasi({ layanan: { L5: 1 }, tambahan: ['A5'], kilat: false })
    expect(dengan).toMatchObject({ min: 1_750_000, max: 4_500_000 })
  })
})

describe('format', () => {
  it('bulatkan ke 50 rb', () => {
    expect(bulatkan(2_520_000)).toBe(2_500_000)
    expect(bulatkan(2_530_000)).toBe(2_550_000)
  })
  it('rupiah', () => {
    expect(rupiah(2_500_000)).toBe('Rp2.500.000')
    expect(rupiahSingkat(1_500_000)).toBe('1,5 jt')
    expect(rupiahSingkat(500_000)).toBe('500 rb')
  })
})

describe('solusi & biaya bulanan', () => {
  it('paket solusi dihitung dari kisarannya sendiri', () => {
    const h = hitungEstimasi({ solusi: ['booking'], layanan: {}, tambahan: [], kilat: false })
    expect(h).toMatchObject({ jenis: 'kisaran', min: 2_000_000, max: 3_500_000, hariMin: 5, hariMax: 9, diskonMultiLayanan: false })
  })

  it('solusi + layanan = 2 item → diskon 10%', () => {
    const h = hitungEstimasi({ solusi: ['booking'], layanan: { L5: 1 }, tambahan: [], kilat: false })
    expect(h).toMatchObject({ min: 2_700_000, max: 5_850_000, diskonMultiLayanan: true, hariMin: 7, hariMax: 12 })
  })

  it('A5 & A7 tersedia lewat dasar solusi (company profile = L5)', () => {
    const h = hitungEstimasi({ solusi: ['company-profile'], layanan: {}, tambahan: ['A5', 'A7'], kilat: false })
    expect(h).toMatchObject({ min: 2_000_000, max: 5_000_000 })
  })

  it('biaya bulanan tidak dobel untuk layanan dasar yang sama + perawatan', () => {
    const h = hitungEstimasi({ solusi: ['booking', 'absensi'], layanan: {}, tambahan: [], kilat: false, perawatan: 'Standar' })
    if (h.jenis !== 'kisaran') throw new Error('harus kisaran')
    // booking & absensi sama-sama L1 + L3 → masing-masing sekali, plus perawatan 500 rb
    expect(h.rincianBulanan.map((r) => r.nama)).toEqual(['Bot Telegram / WhatsApp', 'Otomasi alur kerja', 'Perawatan Standar'])
    expect(h.bulananMin).toBe(500_000)
    expect(h.bulananMax).toBe(150_000 + 350_000 + 500_000)
  })
})

describe('langganan', () => {
  it('booking 2–3,5 jt → setup 40% + cicilan 60% (+10%) /12 + perawatan Basic', async () => {
    const { hitungLangganan } = await import('./estimasi')
    const l = hitungLangganan(2_000_000, 3_500_000, null)
    expect(l).toMatchObject({ setupMin: 800_000, setupMax: 1_400_000, bulan: 12, paket: 'Basic' })
    // 2 jt × 0,6 × 1,1 / 12 = 110 rb + 300 rb = 410 rb ; 3,5 jt → 192,5 rb + 300 rb = 492,5 rb → 490 rb
    expect(l.bulananMin).toBe(410_000)
    expect(l.bulananMax).toBe(490_000)
    expect(l.totalMin).toBe(800_000 + 410_000 * 12)
  })
  it('paket perawatan yang dipilih menggantikan Basic', async () => {
    const { hitungLangganan } = await import('./estimasi')
    expect(hitungLangganan(2_000_000, 2_000_000, 'Pro')).toMatchObject({ paket: 'Pro', bulananMin: 1_110_000 })
  })
})
