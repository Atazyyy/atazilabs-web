import { describe, expect, it } from 'vitest'
import data from '../data/layanan.json'
import { metaUntuk, semuaRute, SITUS } from './seo'
import { faqSolusi } from './solusi'

describe('SEO', () => {
  it('ada beranda, halaman cara kerja, kebijakan privasi, dan 1 halaman per solusi', () => {
    const r = semuaRute()
    expect(r).toHaveLength(data.solusi.length + 3)
    expect(r[0]).toBe('/')
    expect(r).toContain('/cara-kerja/')
    expect(r).toContain('/privasi/')
    expect(r).toContain('/solusi/booking/')
  })

  it('halaman kebijakan privasi punya meta sendiri', () => {
    const m = metaUntuk('/privasi/')
    expect(m.path).toBe('/privasi/')
    expect(m.title).toContain('Kebijakan Privasi')
    expect(m.description.length).toBeLessThanOrEqual(160)
    expect(m.jsonLd).toHaveLength(2)
  })

  it('halaman cara kerja punya meta sendiri dengan 7 langkah', () => {
    const m = metaUntuk('/cara-kerja/')
    expect(m.path).toBe('/cara-kerja/')
    expect(m.description.length).toBeLessThanOrEqual(160)
    expect(m.description).toContain('Bandung')
    expect(m.og).toBe(`${SITUS}/og/cara-kerja.png`)
    const howTo = m.jsonLd[0] as { step: unknown[] }
    expect(howTo.step).toHaveLength(7)
  })

  it('tiap halaman solusi punya judul berkata kunci, deskripsi ≤ 160 karakter, gambar, dan 3 JSON-LD', () => {
    for (const s of data.solusi) {
      const m = metaUntuk(`/solusi/${s.id}/`)
      expect(m.title).toContain(s.kata)
      expect(m.description.length).toBeLessThanOrEqual(160)
      expect(m.description).toContain('Bandung')
      expect(m.og).toBe(`${SITUS}/og/${s.id}.png`)
      expect(m.jsonLd).toHaveLength(3)
    }
  })

  it('rute tak dikenal jatuh ke beranda', () => {
    expect(metaUntuk('/tidak-ada').path).toBe('/')
  })

  it('FAQ solusi memakai harga & durasi yang sama dengan data', () => {
    const s = data.solusi.find((x) => x.id === 'booking')!
    const faq = faqSolusi(s)
    expect(faq[0].j).toContain('Rp2.000.000 – Rp3.500.000')
    expect(faq[1].j).toContain('5–9 hari kerja')
  })
})
