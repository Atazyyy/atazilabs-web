import { useState } from 'react'
import { ArrowUpRight, Check, Clock, Plus } from 'lucide-react'
import data from '../data/layanan.json'
import { rupiahSingkat } from '../lib/estimasi'
import { gulirKe } from '../lib/gulir'
import { usePilihan } from '../lib/pilihan-konteks'
import { Muncul } from './Muncul'

/** Paket solusi per jenis usaha, masing-masing dengan demo yang bisa dicoba. */
export function Solusi() {
  const [kategori, setKategori] = useState(data.kategori[0].id)
  const { p, toggleSolusi } = usePilihan()
  const daftar = data.solusi.filter((s) => s.kategori === kategori)

  return (
    <div>
      <div role='tablist' aria-label='Kategori solusi' className='mb-8 flex gap-2 overflow-x-auto pb-1'>
        {data.kategori.map((k) => {
          const aktif = k.id === kategori
          const jumlah = data.solusi.filter((s) => s.kategori === k.id).length
          return (
            <button
              key={k.id}
              role='tab'
              aria-selected={aktif}
              onClick={() => setKategori(k.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                aktif ? 'bg-white text-slate-950' : 'border border-white/10 text-slate-400 hover:border-white/25 hover:text-white'
              }`}
            >
              {k.nama} <span className={aktif ? 'text-slate-500' : 'text-slate-600'}>{jumlah}</span>
            </button>
          )
        })}
      </div>

      <div className='grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
        {daftar.map((s, i) => {
          const dipilih = p.solusi?.includes(s.id)
          return (
            <Muncul key={s.id} jeda={(i % 3) * 80}>
              <article
                className={`group flex h-full flex-col rounded-2xl p-6 transition duration-300 ${dipilih ? 'bingkai-glow' : 'kaca hover:border-white/20'}`}
              >
                <h3 className='text-lg font-semibold text-white'>
                  <a href={`/solusi/${s.id}/`} className='transition hover:text-lime-200'>
                    {s.nama}
                  </a>
                </h3>
                <p className='mt-1 text-sm text-slate-400'>{s.untuk}</p>
                <ul className='mt-4 space-y-1.5 text-sm text-slate-300'>
                  {s.isi.map((x) => (
                    <li key={x} className='flex gap-2'>
                      <Check className='mt-0.5 size-4 shrink-0 text-lime-300' /> {x}
                    </li>
                  ))}
                </ul>
                {'catatan' in s && s.catatan && <p className='mt-3 text-xs text-slate-500'>{s.catatan}</p>}

                <div className='mt-auto pt-6'>
                  <div className='flex items-baseline justify-between gap-2'>
                    <p className='font-semibold text-lime-300'>
                      {rupiahSingkat(s.min)} – {rupiahSingkat(s.max)}
                    </p>
                    <p className='flex items-center gap-1 text-xs text-slate-500'>
                      <Clock className='size-3.5' /> {s.hariMin}–{s.hariMax} hari
                    </p>
                  </div>
                  <div className='mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/5 pt-4 text-sm'>
                    <a href={`/solusi/${s.id}/`} className='font-semibold text-white underline-offset-4 hover:underline'>
                      Detail
                    </a>
                    {s.demo.map((d) => (
                      <a
                        key={d.url}
                        href={d.url}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-flex items-center gap-1 text-slate-300 underline-offset-4 hover:text-white hover:underline'
                      >
                        Demo {d.nama} <ArrowUpRight className='size-3.5' />
                      </a>
                    ))}
                    <button
                      type='button'
                      onClick={() => {
                        if (!dipilih) toggleSolusi(s.id)
                        gulirKe('kalkulator')
                      }}
                      className='ml-auto inline-flex items-center gap-1 font-semibold text-lime-300 hover:text-lime-200'
                    >
                      {dipilih ? <Check className='size-4' /> : <Plus className='size-4' />} {dipilih ? 'Dipilih' : 'Hitung'}
                    </button>
                  </div>
                </div>
              </article>
            </Muncul>
          )
        })}
      </div>
    </div>
  )
}

/** Jenis aplikasi yang belum kami terima, tapi konsepnya sudah ada. */
export function SegeraHadir({ onDaftar }: { onDaftar: (nama: string) => void }) {
  return (
    <div className='flex flex-wrap gap-2.5'>
      {data.segera.map((s) => (
        <span key={s.nama} className='kaca inline-flex items-center gap-2 rounded-full py-1.5 pr-1.5 pl-4 text-sm text-slate-300'>
          {s.nama}
          {s.demo ? (
            <a
              href={s.demo}
              target='_blank'
              rel='noopener noreferrer'
              className='rounded-full bg-white/5 px-2.5 py-0.5 text-xs text-slate-400 transition hover:bg-white/10 hover:text-white'
            >
              konsep ↗
            </a>
          ) : (
            <span className='px-1.5 text-xs text-slate-600'>riset</span>
          )}
          <button
            type='button'
            onClick={() => onDaftar(s.nama)}
            className='rounded-full bg-lime-400/10 px-2.5 py-0.5 text-xs text-lime-300 transition hover:bg-lime-400/20'
          >
            kabari saya
          </button>
        </span>
      ))}
    </div>
  )
}
