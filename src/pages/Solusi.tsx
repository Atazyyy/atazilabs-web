import { ArrowRight, ArrowUpRight, Calculator, Check, ChevronRight, ClipboardList, Clock, FileCheck2, Handshake, MessageCircle, Rocket, Wallet } from 'lucide-react'
import data from '../data/layanan.json'
import { BriefForm } from '../components/BriefForm'
import { Judul, Kerangka } from '../components/Kerangka'
import { Kalkulator } from '../components/Kalkulator'
import { Muncul } from '../components/Muncul'
import { TombolWA } from '../components/TombolWA'
import { rupiahSingkat } from '../lib/estimasi'
import { PilihanProvider } from '../lib/pilihan'
import { bulananSolusi, cariSolusi, faqSolusi, namaKategori, solusiTerkait } from '../lib/solusi'

const LANGKAH = [
  { ikon: ClipboardList, judul: 'Isi brief 5 menit', isi: 'Ceritakan usaha dan cara kerjamu sekarang.' },
  { ikon: Handshake, judul: 'Konsultasi & penawaran', isi: 'Ngobrol 30 menit gratis, lalu penawaran tertulis: lingkup, harga, durasi.' },
  { ikon: Rocket, judul: 'Versi uji', isi: 'Setelah DP 50%, kamu mencoba versi ujinya. Revisi 2 putaran termasuk.' },
  { ikon: FileCheck2, judul: 'Serah terima + panduan', isi: 'Akun atas nama kamu, panduan pemakaian, garansi perbaikan 14 hari.' },
]

export function HalamanSolusi({ id }: { id: string }) {
  const s = cariSolusi(id)!
  const bulanan = bulananSolusi(s)
  const faq = faqSolusi(s)
  const terkait = solusiTerkait(s)
  const nama = s.nama.toLowerCase()

  return (
    <PilihanProvider solusiAwal={[s.id]}>
      <Kerangka>
        {/* Hero */}
        <section className='mx-auto max-w-6xl px-5 pt-10 pb-20 lg:pt-14'>
          <nav aria-label='Breadcrumb' className='mb-8 flex flex-wrap items-center gap-1.5 text-sm text-slate-500'>
            <a href='/' className='hover:text-white'>Beranda</a>
            <ChevronRight className='size-3.5' />
            <a href='/#solusi' className='hover:text-white'>{namaKategori(s.kategori)}</a>
            <ChevronRight className='size-3.5' />
            <span className='text-slate-300'>{s.nama}</span>
          </nav>
          <Muncul>
            <p className='kaca inline-flex rounded-full px-3.5 py-1.5 text-sm font-medium text-lime-200'>{s.untuk}</p>
            <h1 className='mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-6xl'>{s.kata}</h1>
            <p className='mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl'>{s.intro}</p>
            <dl className='mt-8 flex flex-wrap gap-3 text-sm'>
              <div className='kaca flex items-center gap-2 rounded-full px-4 py-2'>
                <Wallet className='size-4 text-lime-300' />
                <dt className='sr-only'>Harga</dt>
                <dd className='text-white'>
                  {rupiahSingkat(s.min)} – {rupiahSingkat(s.max)}
                </dd>
              </div>
              <div className='kaca flex items-center gap-2 rounded-full px-4 py-2'>
                <Clock className='size-4 text-lime-300' />
                <dt className='sr-only'>Durasi</dt>
                <dd className='text-white'>
                  {s.hariMin}–{s.hariMax} hari kerja
                </dd>
              </div>
              <div className='kaca flex items-center gap-2 rounded-full px-4 py-2'>
                <dt className='text-slate-400'>Biaya bulanan</dt>
                <dd className='text-white'>{bulanan.max === 0 ? 'Rp0' : `${rupiahSingkat(bulanan.min)}–${rupiahSingkat(bulanan.max)}`}</dd>
              </div>
            </dl>
            <div className='mt-9 flex flex-wrap gap-3'>
              <a href='#kalkulator' className='inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-lime-500/25 transition hover:brightness-110'>
                <Calculator className='size-4' /> Hitung estimasi
              </a>
              <a
                href={s.demo[0].url}
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-lime-300/60 hover:bg-white/10'
              >
                Coba demo {s.demo[0].nama} <ArrowUpRight className='size-4' />
              </a>
            </div>
          </Muncul>
        </section>

        {/* Isi */}
        <section className='border-y border-white/5 bg-white/[0.015] py-20'>
          <div className='mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-2'>
            <Muncul>
              <h2 className='text-3xl font-bold tracking-tight text-white'>Yang kamu dapat</h2>
              <ul className='mt-6 space-y-3 text-lg text-slate-300'>
                {s.isi.map((x) => (
                  <li key={x} className='flex gap-3'>
                    <Check className='mt-1 size-5 shrink-0 text-lime-300' /> {x}
                  </li>
                ))}
                <li className='flex gap-3'>
                  <Check className='mt-1 size-5 shrink-0 text-lime-300' /> Panduan pemakaian & garansi perbaikan 14 hari
                </li>
              </ul>
              {'catatan' in s && s.catatan && <p className='mt-4 text-sm text-slate-500'>{s.catatan}</p>}
            </Muncul>
            <Muncul jeda={120}>
              <h2 className='text-3xl font-bold tracking-tight text-white'>Coba demonya</h2>
              <p className='mt-3 text-slate-400'>Nama usahanya fiktif, tapi sistemnya sungguhan dan bisa diklik.</p>
              <div className='mt-6 grid gap-3'>
                {s.demo.map((d) => (
                  <a
                    key={d.url}
                    href={d.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='kaca group flex items-center justify-between rounded-2xl px-5 py-4 transition hover:border-lime-300/40'
                  >
                    <span>
                      <span className='block font-semibold text-white'>{d.nama}</span>
                      <span className='text-sm text-slate-500'>{d.url.replace('https://', '').replace(/\/.*$/, '')}</span>
                    </span>
                    <ArrowUpRight className='size-5 text-lime-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
                  </a>
                ))}
              </div>
            </Muncul>
          </div>
        </section>

        {/* Cara kerja */}
        <section className='mx-auto max-w-6xl px-5 py-20'>
          <Judul label='Cara kerja' judul={`Dari obrolan sampai ${nama} jalan`} />
          <ol className='grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
            {LANGKAH.map((l, i) => (
              <Muncul key={l.judul} jeda={i * 100}>
                <li className='kaca h-full rounded-2xl p-6'>
                  <span className='grid size-11 place-items-center rounded-xl bg-lime-300 text-slate-950'>
                    <l.ikon className='size-5' />
                  </span>
                  <h3 className='mt-5 font-semibold text-white'>
                    {i + 1}. {l.judul}
                  </h3>
                  <p className='mt-2 text-sm text-slate-400'>{l.isi}</p>
                </li>
              </Muncul>
            ))}
          </ol>
          <a href='/cara-kerja/' className='mt-8 inline-flex items-center gap-1 text-sm font-semibold text-lime-300 hover:text-lime-200'>
            Lihat 7 langkah lengkap, garansi & perawatan <ArrowRight className='size-4' />
          </a>
        </section>

        {/* Kalkulator */}
        <section id='kalkulator' className='scroll-mt-16 border-y border-white/5 bg-white/[0.015] py-20'>
          <div className='mx-auto max-w-6xl px-5'>
            <Judul label='Kalkulator harga' judul={`Hitung biaya ${nama}`} sub='Solusi ini sudah terpilih. Tambahkan kebutuhan lain, pilih cara bayar, dan lihat biaya bulanannya.' />
            <Kalkulator />
          </div>
        </section>

        {/* FAQ */}
        <section className='mx-auto max-w-3xl px-5 py-20'>
          <Judul label='FAQ' judul='Pertanyaan yang sering muncul' tengah />
          <div className='space-y-3'>
            {faq.map((f, i) => (
              <details key={f.t} className='kaca group rounded-2xl open:border-lime-300/30' open={i === 0}>
                <summary className='flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold text-white'>
                  {f.t}
                  <ChevronRight className='size-5 shrink-0 text-lime-300 transition group-open:rotate-90' />
                </summary>
                <p className='px-6 pb-5 text-slate-400'>{f.j}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Brief */}
        <section id='brief' className='scroll-mt-16 border-t border-white/5 py-20'>
          <div className='mx-auto max-w-3xl px-5'>
            <Judul label='Brief proyek' judul='Ceritakan usahamu' sub='5 menit, 4 langkah. Solusi ini ikut terbawa. Kami balas lewat WhatsApp dalam 1×24 jam hari kerja.' tengah />
            <BriefForm />
            <div className='mt-6 text-center'>
              <TombolWA pesan={`Halo AtaziLabs, saya tertarik dengan ${s.nama}.\nUsaha saya: (isi di sini)`} varian='garis'>
                <MessageCircle className='size-4' /> Atau tanya langsung via WhatsApp
              </TombolWA>
            </div>
          </div>
        </section>

        {/* Solusi terkait */}
        <section className='border-t border-white/5 py-20'>
          <div className='mx-auto max-w-6xl px-5'>
            <h2 className='text-2xl font-bold tracking-tight text-white'>Solusi lain di {namaKategori(s.kategori).toLowerCase()}</h2>
            <div className='mt-6 grid gap-4 md:grid-cols-3'>
              {terkait.map((x) => (
                <a key={x.id} href={`/solusi/${x.id}/`} className='kaca group rounded-2xl p-6 transition hover:-translate-y-1 hover:border-lime-300/40'>
                  <p className='font-semibold text-white'>{x.nama}</p>
                  <p className='mt-1 text-sm text-slate-400'>{x.untuk}</p>
                  <p className='mt-4 inline-flex items-center gap-1 text-sm font-semibold text-lime-300'>
                    {rupiahSingkat(x.min)}+ <ArrowRight className='size-4 transition group-hover:translate-x-0.5' />
                  </p>
                </a>
              ))}
            </div>
            <a href='/#solusi' className='mt-8 inline-flex items-center gap-1 text-sm font-semibold text-slate-300 hover:text-white'>
              Lihat semua {data.solusi.length} solusi <ArrowRight className='size-4' />
            </a>
          </div>
        </section>
      </Kerangka>
    </PilihanProvider>
  )
}
