import { ArrowUpRight, Play } from 'lucide-react'
import sampul from '../assets/karya/rawitara-film-lebar.webp'
import sampulTegak from '../assets/karya/rawitara-film-tegak.webp'
import { useFilm } from '../lib/useFilm'
import { FilmLayar } from './FilmLayar'
import { Muncul } from './Muncul'

const ANGKA = ['46 kavling dengan harga dan status', 'Suasana jam 5 pagi sampai 10 malam', 'Rekap kavling yang paling diminati']

const TOMBOL = 'inline-flex min-h-11 grow items-center justify-center gap-1 rounded-full border px-4 whitespace-nowrap transition sm:grow-0'

/** Dibuat oleh scripts/video.sh. HP yang berdiri mendapat versi tegak. */
const FILM = {
  nama: 'Film demo Rawitara',
  lebar: { src: '/video/rawitara-1/lebar/film.m3u8', sampul },
  tegak: { src: '/video/rawitara-1/tegak/film.m3u8', sampul: sampulTegak },
}

/** Karya yang disorot di atas kartu lain: film demo Rawitara dan tautan ke situsnya. */
export function KaryaUtama() {
  const film = useFilm(FILM)
  return (
    <>
      <Muncul className='mb-6'>
        <article className='kaca grid overflow-hidden rounded-2xl transition duration-300 hover:border-lime-300/40 lg:grid-cols-[1.5fr_1fr]'>
          <button
            type='button'
            onClick={film.putar}
            className='group relative aspect-video cursor-pointer overflow-hidden border-b border-white/5 text-left -outline-offset-4 lg:aspect-auto lg:min-h-96 lg:border-r lg:border-b-0'
          >
            <img
              src={sampul}
              alt=''
              width={1600}
              height={900}
              loading='lazy'
              decoding='async'
              className='absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-[1.03] motion-reduce:transition-none'
            />
            <span className='absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent' aria-hidden />
            <span className='absolute bottom-3 left-3 flex items-center gap-3 sm:bottom-5 sm:left-5'>
              <span className='grid size-12 shrink-0 place-items-center rounded-full bg-lime-300 text-slate-950 transition group-hover:brightness-110 sm:size-14'>
                <Play className='size-5 translate-x-px fill-current sm:size-6' aria-hidden />
              </span>
              <span className='font-semibold text-white'>
                Tonton filmnya <span className='font-normal text-slate-300'>40 detik, bersuara</span>
              </span>
            </span>
          </button>
          <div className='flex flex-col p-6 sm:p-8'>
            <p className='text-xs font-semibold tracking-wide text-lime-300 uppercase'>Website properti 3D</p>
            <h3 className='mt-1 text-2xl font-semibold text-white'>Rawitara</h3>
            <p className='mt-3 text-slate-400'>
              Perumahan di lereng Bandung (simulasi) dalam bentuk maket 3D di browser. Pilih kavling, hitung cicilan, lalu masuk dan berjalan di dalam salah satu rumahnya.
            </p>
            <ul className='mt-5 flex-1 space-y-1.5 text-slate-300'>
              {ANGKA.map((a) => (
                <li key={a} className='flex items-center gap-2'>
                  <span className='size-1.5 shrink-0 rounded-full bg-lime-300' /> {a}
                </li>
              ))}
            </ul>
            <div className='mt-6 flex flex-wrap gap-2.5 text-sm font-semibold'>
              <a href='https://rawitara.atazi.xyz' target='_blank' rel='noopener noreferrer' className={`${TOMBOL} border-transparent bg-lime-300 text-slate-950 hover:brightness-110`}>
                Buka maket <ArrowUpRight className='size-4' />
              </a>
              <a
                href='https://rawitara.atazi.xyz/senja/'
                target='_blank'
                rel='noopener noreferrer'
                className={`${TOMBOL} border-white/15 bg-white/5 text-white hover:border-lime-300/60 hover:bg-white/10`}
              >
                Masuk rumah <ArrowUpRight className='size-4' />
              </a>
            </div>
          </div>
        </article>
      </Muncul>
      <FilmLayar film={film} />
    </>
  )
}
