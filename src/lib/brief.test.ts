import { describe, expect, it } from 'vitest'
import { linkWhatsApp, waTampil } from '../config'
import { pesanGagal } from './brief'

describe('kontak & cadangan brief', () => {
  it('nomor WA ditampilkan dalam format lokal yang mudah dibaca', () => {
    expect(waTampil('6285156893004')).toBe('0851-5689-3004')
    expect(waTampil('')).toBe('')
  })

  it('tautan WA aktif dan memuat pesan', () => {
    const l = linkWhatsApp('Halo')
    expect(l).toMatch(/^https:\/\/wa\.me\/62\d+\?text=Halo$/)
  })

  it('kalau brief gagal tersimpan, pesan hanya menyebut jalur yang aktif', () => {
    expect(pesanGagal('628123', '')).toContain('WhatsApp')
    const tanpaWa = pesanGagal('', 'halo@atazi.xyz')
    expect(tanpaWa).not.toContain('WhatsApp')
    expect(tanpaWa).toContain('halo@atazi.xyz')
    expect(pesanGagal('', '')).toContain('Instagram')
  })
})
