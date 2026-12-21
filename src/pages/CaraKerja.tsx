import {
  ArrowRight,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Hammer,
  Handshake,
  LifeBuoy,
  MessageCircle,
  MessagesSquare,
  MousePointerClick,
  PencilRuler,
  ShieldCheck,
} from 'lucide-react'
import data from '../data/layanan.json'
import { PESAN_UMUM } from '../config'
import { BriefForm } from '../components/BriefForm'
import { Judul, Kerangka } from '../components/Kerangka'
import { Muncul } from '../components/Muncul'
import { TombolWA } from '../components/TombolWA'
import { HARGA_DOMAIN, PAKET_HOSTING } from '../lib/domain-hosting'
import { FAQ_CARA_KERJA, JANJI, LANGKAH_LENGKAP, RESPONS_PERAWATAN } from '../lib/cara-kerja'
import { rupiahSingkat } from '../lib/estimasi'
import { PilihanProvider } from '../lib/pilihan'

const IKON = [MousePointerClick, MessagesSquare, PencilRuler, Handshake, Hammer, ClipboardCheck, LifeBuoy]

function Kolom({ judul, isi }: { judul: string; isi: string[] }) {
  return (
    <div>
      <p className='text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase'>{judul}</p>
      <ul className='mt-2 space-y-1.5 text-sm text-slate-300'>
        {isi.map((x) => (
          <li key={x} className='flex gap-2'>
            <span className='mt-2 size-1.5 shrink-0 rounded-full bg-lime-300/70' aria-hidden />
            {x}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function HalamanCaraKerja() {
  return (
    <PilihanProvider>
      <Kerangka>
        {/* Hero */}
        <section className='mx-auto max-w-6xl px-5 pt-10 pb-16 lg:pt-14'>
          <nav aria-label='Breadcrumb' className='mb-8 flex flex-wrap items-center gap-1.5 text-sm text-slate-500'>
            <a href='/' className='hover:text-white'>Beranda</a>
            <ChevronRight className='size-3.5' />
            <span className='text-slate-300'>Cara kerja</span>
          </nav>
          <Muncul>
            <p className='kaca inline-flex rounded-full px-3.5 py-1.5 text-sm font-medium text-lime-200'>Untuk yang baru pertama kali pesan sistem</p>
            <h1 className='mt-6 max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-6xl'>
              Dari obrolan pertama sampai sistemmu jalan, <span className='teks-gradasi'>7 langkah</span> yang semuanya tertulis
            </h1>
            <p className='mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl'>
              Kamu selalu tahu sedang di langkah mana, apa yang perlu disiapkan, dan apa yang kamu pegang di setiap langkah. Tidak ada tagihan kejutan.
            </p>
            <div className='mt-9 flex flex-wrap gap-3'>
              <a href='#brief' className='inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-lime-500/25 transition hover:brightness-110'>
                Mulai dari brief <ArrowRight className='size-4' />
              </a>
              <a href='/#solusi' className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-lime-300/60 hover:bg-white/10'>
                Lihat {data.solusi.length} solusi
              </a>
            </div>
          </Muncul>

          {/* Peta langkah */}
          <Muncul jeda={120}>
            <ol className='mt-14 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7'>
              {LANGKAH_LENGKAP.map((l, i) => (
                <li key={l.judul}>
                  <a href={`#langkah-${i + 1}`} className='kaca flex h-full flex-col rounded-xl px-3 py-3 text-sm transition hover:border-lime-300/40'>
                    <span className='font-bold text-lime-300'>{i + 1}</span>
                    <span className='mt-1 leading-snug text-slate-200'>{l.judul}</span>
                  </a>
                </li>
              ))}
            </ol>
          </Muncul>
        </section>

        {/* Langkah lengkap */}
        <section className='border-y border-white/5 bg-white/[0.015] py-20'>
          <div className='mx-auto max-w-5xl px-5'>
            <ol className='relative space-y-6 before:absolute before:top-6 before:bottom-6 before:left-[1.65rem] before:w-px before:bg-gradient-to-b before:from-lime-300/50 before:via-white/10 before:to-transparent sm:before:left-[1.9rem]'>
              {LANGKAH_LENGKAP.map((l, i) => {
                const Ikon = IKON[i]
                return (
                  <li key={l.judul} id={`langkah-${i + 1}`} className='relative scroll-mt-24'>
                    <Muncul>
                      <div className='flex gap-4 sm:gap-6'>
                        <span className='relative z-10 grid size-[3.3rem] shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-lime-400 to-lime-300 text-slate-950 shadow-lg shadow-lime-500/25 sm:size-[3.8rem]'>
                          <Ikon className='size-5 sm:size-6' />
                          <span className='absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-dasar text-xs font-bold text-lime-300 ring-1 ring-lime-300/40'>
                            {i + 1}
                          </span>
                        </span>
                        <article className='kaca min-w-0 flex-1 rounded-2xl p-6'>
                          <h2 className='text-xl font-bold tracking-tight text-white sm:text-2xl'>{l.judul}</h2>
                          <p className='mt-1.5 text-slate-400'>{l.ringkas}</p>
                          <div className='mt-5 grid gap-5 md:grid-cols-2'>
                            <Kolom judul='Yang kamu lakukan' isi={l.kamu} />
                            <Kolom judul='Yang kami lakukan' isi={l.kami} />
                          </div>
                          <div className='mt-5 flex gap-3 rounded-xl border border-lime-300/20 bg-lime-300/[0.06] px-4 py-3 text-sm'>
                            <FileText className='mt-0.5 size-4 shrink-0 text-lime-300' />
                            <p>
                              <span className='font-semibold text-lime-200'>Yang kamu pegang: </span>
                              <span className='text-slate-300'>{l.pegang}</span>
                            </p>
                          </div>
                        </article>
                      </div>
                    </Muncul>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        {/* Janji */}
        <section className='mx-auto max-w-6xl px-5 py-20'>
          <Judul label='Pegangan kami' judul='Enam hal yang selalu kami jaga' />
          <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            {JANJI.map((j, i) => (
              <Muncul key={j.judul} jeda={(i % 3) * 100}>
                <div className='kaca h-full rounded-2xl p-6'>
                  <ShieldCheck className='size-5 text-lime-300' />
                  <h3 className='mt-4 font-semibold text-white'>{j.judul}</h3>
                  <p className='mt-2 text-sm text-slate-400'>{j.isi}</p>
                </div>
              </Muncul>
            ))}
          </div>
        </section>

        {/* Perawatan */}
        <section className='border-y border-white/5 bg-white/[0.015] py-20'>
          <div className='mx-auto max-w-6xl px-5'>
            <Judul
              label='Setelah garansi'
              judul='Perawatan bulanan, kalau kamu butuh'
              sub='Opsional untuk bayar sekali. Pada Langganan 12 bulan, paket Basic sudah termasuk. Waktu respons dihitung sampai kami mulai menangani, pada hari kerja 09.00–17.00 WIB.'
            />
            <div className='grid gap-4 md:grid-cols-3'>
              {data.perawatan.map((p, i) => (
                <Muncul key={p.nama} jeda={i * 100}>
                  <div className={`kaca h-full rounded-2xl p-6 ${i === 1 ? 'border-lime-300/40' : ''}`}>
                    <p className='font-semibold text-white'>{p.nama}</p>
                    <p className='mt-2 text-3xl font-extrabold text-white'>
                      Rp{rupiahSingkat(p.harga)}
                      <span className='text-base font-medium text-slate-500'> /bulan</span>
                    </p>
                    <ul className='mt-5 space-y-1.5 text-sm text-slate-300'>
                      {p.isi.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    <dl className='mt-5 space-y-2 border-t border-white/10 pt-4 text-sm'>
                      <div>
                        <dt className='text-slate-500'>Respons pertama</dt>
                        <dd className='text-white'>{RESPONS_PERAWATAN[i].respons}</dd>
                      </div>
                      <div>
                        <dt className='text-slate-500'>Kalau sistem mati total</dt>
                        <dd className='text-white'>{RESPONS_PERAWATAN[i].mati}</dd>
                      </div>
                    </dl>
                  </div>
                </Muncul>
              ))}
            </div>
          </div>
        </section>

        {/* Domain & hosting */}
        <section id='domain-hosting' className='mx-auto max-w-6xl scroll-mt-16 px-5 pt-20'>
          <Judul
            label='Domain & hosting'
            judul='Mau urus sendiri, atau kami yang urus'
            sub='Kamu boleh membayar langsung ke penyedianya. Kalau ingin terima beres, ini biayanya. Harga tahunan berlaku mulai tahun kedua; biaya tahun pertama tertulis di penawaran.'
          />
          <div className='grid gap-4 md:grid-cols-3'>
            {PAKET_HOSTING.map((p, i) => (
              <Muncul key={p.nama} jeda={i * 100}>
                <div className='kaca h-full rounded-2xl p-6'>
                  <h3 className='font-semibold text-white'>{p.nama}</h3>
                  <p className='mt-2 text-3xl font-extrabold text-white'>
                    {p.harga}
                    <span className='text-base font-medium text-slate-500'>{p.satuan}</span>
                  </p>
                  <p className='mt-2 text-sm text-slate-400'>{p.untuk}</p>
                  <ul className='mt-5 space-y-1.5 border-t border-white/10 pt-4 text-sm text-slate-300'>
                    {p.isi.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </Muncul>
            ))}
          </div>
          <Muncul>
            <div className='kaca mt-4 rounded-2xl p-6'>
              <p className='font-semibold text-white'>Paket Hemat menurut domainnya, per tahun</p>
              <dl className='mt-4 grid gap-3 text-sm sm:grid-cols-3'>
                {HARGA_DOMAIN.map((d) => (
                  <div key={d.akhiran} className='flex items-baseline justify-between gap-3 rounded-xl border border-white/10 px-4 py-3'>
                    <dt className='text-slate-400'>{d.akhiran}</dt>
                    <dd className='font-semibold text-white'>{d.harga}</dd>
                  </div>
                ))}
              </dl>
              <p className='mt-4 text-sm text-slate-400'>
                Domain terdaftar atas nama kamu dan bisa dipindahkan kapan saja. Domain .co.id khusus badan usaha. Perubahan isi website termasuk paket perawatan, bukan paket ini.
              </p>
            </div>
          </Muncul>
        </section>

        {/* FAQ */}
        <section className='mx-auto max-w-3xl px-5 py-20'>
          <Judul label='FAQ' judul='Pertanyaan soal prosesnya' tengah />
          <div className='space-y-3'>
            {FAQ_CARA_KERJA.map((f, i) => (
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
            <Judul label='Langkah 1' judul='Mulai dari brief 5 menit' sub='Ceritakan usahamu. Kami balas lewat WhatsApp dalam 1×24 jam hari kerja, lalu kita lanjut ke konsultasi gratis.' tengah />
            <BriefForm />
            <div className='mt-6 text-center'>
              <TombolWA pesan={PESAN_UMUM} varian='garis'>
                <MessageCircle className='size-4' /> Atau tanya langsung via WhatsApp
              </TombolWA>
            </div>
          </div>
        </section>
      </Kerangka>
    </PilihanProvider>
  )
}
