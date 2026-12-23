import type { ReactNode } from 'react'
import data from '../data/layanan.json'
import { KONTAK, linkWhatsApp, PESAN_UMUM } from '../config'
import { Muncul } from './Muncul'

const TAHUN = new Date().getFullYear()

/** id bagian di beranda, atau alamat halaman (diawali "/"). */
const NAV = [
  ['solusi', 'Solusi'],
  ['/cara-kerja/', 'Cara kerja'],
  ['kalkulator', 'Harga'],
  ['karya', 'Karya'],
  ['faq', 'FAQ'],
] as const

export function Judul({ label, judul, sub, tengah }: { label: string; judul: ReactNode; sub?: string; tengah?: boolean }) {
  return (
    <Muncul className={`mb-12 max-w-2xl ${tengah ? 'mx-auto text-center' : ''}`}>
      <p className='text-xs font-semibold tracking-[0.2em] text-lime-300 uppercase'>{label}</p>
      <h2 className='mt-3 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl'>{judul}</h2>
      {sub && <p className='mt-4 text-lg text-slate-400'>{sub}</p>}
    </Muncul>
  )
}

function Logo() {
  return (
    <a href='/' className='flex items-center' aria-label='atazi Labs, ke beranda'>
      <img src='/logo-atazi-labs.svg' alt='atazi Labs' width={163} height={32} className='h-8 w-auto' />
    </a>
  )
}

/**
 * Latar, header, dan footer yang dipakai semua halaman.
 * `beranda` = true → tautan menu menuju bagian di halaman yang sama (#id); selain itu ke "/#id".
 * `adaBrief` = false → halaman tidak punya form brief, jadi tombol "Isi brief" menuju brief di beranda.
 */
export function Kerangka({ beranda = false, adaBrief = true, children }: { beranda?: boolean; adaBrief?: boolean; children: ReactNode }) {
  const ke = (id: string) => (id.startsWith('/') ? id : beranda ? `#${id}` : `/#${id}`)
  const wa = linkWhatsApp(PESAN_UMUM)
  return (
    <div className='relative min-h-screen overflow-x-clip bg-dasar text-slate-300'>
      <div className='pointer-events-none absolute inset-x-0 top-0 h-[900px]' aria-hidden>
        <div className='latar-grid absolute inset-0' />
        <div className='absolute top-[-10%] left-[-10%] h-[520px] w-[520px] rounded-full bg-lime-500/20 blur-[120px]' />
        <div className='absolute top-[5%] right-[-10%] h-[480px] w-[480px] rounded-full bg-lime-950/20 blur-[120px]' />
      </div>

      <header className='sticky top-0 z-30 border-b border-white/5 bg-dasar/70 backdrop-blur-xl'>
        <nav className='mx-auto flex max-w-6xl items-center justify-between px-5 py-4' aria-label='Menu utama'>
          <Logo />
          <div className='hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex'>
            {NAV.map(([id, label]) => (
              <a key={id} href={ke(id)} className='transition hover:text-white'>
                {label}
              </a>
            ))}
          </div>
          <a href={adaBrief ? '#brief' : '/#brief'} className='rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-lime-100'>
            Isi brief
          </a>
        </nav>
      </header>

      <main className='relative'>{children}</main>

      <footer className='border-t border-white/5 py-12'>
        <div className='mx-auto grid max-w-6xl gap-10 px-5 text-sm text-slate-500 md:grid-cols-[1.2fr_2fr_1fr]'>
          <div>
            <Logo />
            <p className='mt-3 max-w-xs'>Studio otomasi & software untuk UMKM. Berbasis di Bandung, melayani seluruh Indonesia.</p>
            <a href='/cara-kerja/' className='mt-3 inline-block font-medium text-slate-300 transition hover:text-white'>
              Cara kerja, garansi & perawatan →
            </a>
            <a href='/cara-kerja/#domain-hosting' className='mt-2 block font-medium text-slate-300 transition hover:text-white'>
              Domain & hosting
            </a>
            <p className='mt-4'>© {TAHUN} AtaziLabs · Agni Miftah Fauzi</p>
            <a href='/privasi/' className='mt-1 inline-block transition hover:text-white'>
              Kebijakan privasi
            </a>
          </div>
          <nav aria-label='Semua solusi'>
            <p className='mb-3 font-semibold text-slate-300'>Solusi</p>
            <ul className='grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2'>
              {data.solusi.map((s) => (
                <li key={s.id}>
                  <a href={`/solusi/${s.id}/`} className='transition hover:text-white'>
                    {s.nama}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className='mb-3 font-semibold text-slate-300'>Kontak</p>
            <ul className='space-y-1.5'>
              {wa && <li><a href={wa} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>WhatsApp</a></li>}
              {KONTAK.email && <li><a href={`mailto:${KONTAK.email}`} className='transition hover:text-white'>{KONTAK.email}</a></li>}
              <li><a href={KONTAK.instagram} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>Instagram</a></li>
              <li><a href={KONTAK.tiktok} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>TikTok</a></li>
              <li><a href={KONTAK.linkedin} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>LinkedIn</a></li>
              <li><a href={KONTAK.portofolio} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>Portofolio</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}
