import { ArrowUpRight } from 'lucide-react'
import dalamMalam from '../assets/karya/rawitara-dalam-malam.webp'
import dalamSenja from '../assets/karya/rawitara-dalam-senja.webp'
import maketMalam from '../assets/karya/rawitara-maket-malam.webp'
import maketSenja from '../assets/karya/rawitara-maket-senja.webp'
import { Muncul } from './Muncul'

const ANGKA = ['46 kavling dengan harga dan status', 'Suasana jam 5 pagi sampai 10 malam', 'Rekap kavling yang paling diminati']

const TOMBOL = 'inline-flex min-h-11 grow items-center justify-center gap-1 rounded-full border px-4 whitespace-nowrap transition sm:grow-0'

/** Senja ditumpuk di atas malam, lalu memudar sekali saat kartunya muncul (.anim-senja di index.css). */
function Suasana({ senja, malam, alt, lebar, tinggi, posisi }: { senja: string; malam: string; alt: string; lebar: number; tinggi: number; posisi: string }) {
  const sama = { width: lebar, height: tinggi, loading: 'lazy', decoding: 'async' } as const
  const kelas = `absolute inset-0 size-full object-cover ${posisi}`
  return (
    <>
      <img {...sama} src={malam} alt={alt} className={kelas} />
      <img {...sama} src={senja} alt='' className={`anim-senja ${kelas}`} />
    </>
  )
}

/** Karya yang disorot di atas kartu lain. Gambarnya potongan poster situs Rawitara (public/poster di repo rawitara-web). */
export function KaryaUtama() {
  return (
    <Muncul className='mb-6'>
      <article className='kaca grid overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-lime-300/40 lg:grid-cols-[1.5fr_1fr]'>
        <div className='relative min-h-64 border-b border-white/5 sm:min-h-80 lg:min-h-96 lg:border-r lg:border-b-0'>
          <div className='absolute inset-y-0 left-0 w-[66%]'>
            <Suasana
              senja={maketSenja}
              malam={maketMalam}
              alt='Maket 3D perumahan Rawitara di lereng, malam hari, dengan jendela rumah yang menyala'
              lebar={870}
              tinggi={750}
              posisi='object-[70%_100%]'
            />
          </div>
          {/* Batas miringnya dari 66% di atas ke 44% di bawah, sama dengan garis di SVG. */}
          <div className='absolute inset-y-0 right-0 w-[56%] [clip-path:polygon(39.3%_0,100%_0,100%_100%,0_100%)]'>
            <Suasana senja={dalamSenja} malam={dalamMalam} alt='Ruang keluarga di dalam salah satu rumahnya' lebar={760} tinggi={760} posisi='object-[30%_50%]' />
          </div>
          <svg viewBox='0 0 100 100' preserveAspectRatio='none' className='absolute inset-0 size-full text-lime-300' aria-hidden>
            <path d='M66 0L44 100' stroke='currentColor' strokeWidth={3} vectorEffect='non-scaling-stroke' />
          </svg>
        </div>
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
  )
}
