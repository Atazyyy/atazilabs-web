import { useState } from 'react'
import {
  ArrowRight,
  Calculator,
  Check,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  Handshake,
  MessageCircle,
  MessageSquareOff,
  MoonStar,
  Rocket,
  Shuffle,
  Sparkles,
} from 'lucide-react'
import { KONTAK, PESAN_UMUM } from './config'
import data from './data/layanan.json'
import { ChatDemo } from './components/ChatDemo'
import { IKON_LAYANAN } from './components/ikon'
import { Kalkulator } from './components/Kalkulator'
import { MockAtaziSpace, MockCaku, MockPromptCraft } from './components/MockKarya'
import { Muncul } from './components/Muncul'
import { TombolWA } from './components/TombolWA'
import { rupiah, rupiahSingkat } from './lib/estimasi'

const TAHUN = new Date().getFullYear()

const TOOLS = ['n8n', 'Make', 'Notion', 'Telegram', 'WhatsApp API', 'Claude', 'Gemini', 'Python', 'React', 'Supabase', 'Google Sheets', 'Vercel']

const FAKTA = [
  { angka: 'Rp0', ket: 'Konsultasi awal' },
  { angka: '2–14', ket: 'Hari pengerjaan' },
  { angka: '2×', ket: 'Revisi termasuk' },
  { angka: '14 hari', ket: 'Garansi perbaikan' },
]

const MASALAH = [
  { ikon: MoonStar, judul: 'Rekap order manual tiap malam', isi: 'Salin dari chat ke buku atau Excel, satu per satu, sampai larut.' },
  { ikon: MessageSquareOff, judul: 'Chat pelanggan nggak kebalas', isi: 'Pertanyaan yang sama datang terus, dan calon pembeli keburu pergi.' },
  { ikon: Shuffle, judul: 'Data tercecer di banyak tempat', isi: 'Order di WA, stok di buku, uang di catatan HP. Susah lihat gambaran utuhnya.' },
]

const LANGKAH = [
  { ikon: Handshake, judul: 'Konsultasi gratis', isi: 'Ceritakan kerjaan yang paling makan waktu. Kami usulkan solusi dan harga yang jelas, tertulis.' },
  { ikon: Rocket, judul: 'Versi uji dalam beberapa hari', isi: 'Kamu coba langsung, kasih masukan, kami rapikan sampai pas.' },
  { ikon: FileCheck2, judul: 'Serah terima + SOP', isi: 'Sistem jalan, tim dapat panduan pemakaian, plus garansi perbaikan 14 hari.' },
]

const KARYA = [
  {
    nama: 'Caku Finance',
    jenis: 'Bot Telegram + AI',
    isi: 'Foto struk dikirim ke bot, AI membacanya, lalu pengeluaran tercatat otomatis. Tanpa ketik manual.',
    tag: ['n8n', 'Telegram', 'Gemini OCR', 'Docker'],
    link: null as string | null,
    Mock: MockCaku,
  },
  {
    nama: 'AtaziSpace OS',
    jenis: 'Workspace Notion + otomasi',
    isi: 'Sistem operasional jasa desain & bangun: lead masuk jadi proyek otomatis, tugas telat dilaporkan ke Telegram tiap pagi.',
    tag: ['Notion', 'Make', 'Telegram'],
    link: 'https://impartial-headline-1b1.notion.site/AtaziSpace-OS-4050a2f8973080858f2dff5c10f0f37c',
    Mock: MockAtaziSpace,
  },
  {
    nama: 'PromptCraft',
    jenis: 'Web app',
    isi: 'Platform belajar prompt engineering berbahasa Indonesia: 12 pelajaran, kuis, dan sistem XP.',
    tag: ['React', 'TypeScript', 'Tailwind'],
    link: 'https://github.com/Atazyyy/PromptCraft',
    Mock: MockPromptCraft,
  },
]

const FAQ = [
  { t: 'Berapa lama pengerjaan?', j: 'Umumnya 2–14 hari, tergantung layanan. Perkiraannya muncul di kalkulator.' },
  { t: 'Saya nggak paham teknis, bisa?', j: 'Bisa. Kami jelaskan dengan bahasa sederhana, lalu kasih SOP dan pelatihan supaya tim kamu langsung bisa pakai.' },
  { t: 'Ada biaya bulanan dari pihak lain?', j: 'Kadang ada, misalnya langganan tools atau API. Kami sebutkan jelas sebelum mulai, dan dibayar langsung oleh klien.' },
  { t: 'Kalau ada error setelah selesai?', j: 'Ada garansi perbaikan 14 hari. Setelah itu bisa pilih paket perawatan bulanan.' },
  { t: 'Pembayarannya bagaimana?', j: '50% di awal, 50% setelah serah terima. Pekerjaan dimulai setelah DP diterima.' },
]

function Judul({ label, judul, sub, tengah }: { label: string; judul: string; sub?: string; tengah?: boolean }) {
  return (
    <Muncul className={`mb-12 max-w-2xl ${tengah ? 'mx-auto text-center' : ''}`}>
      <p className='text-xs font-semibold tracking-[0.2em] text-teal-300 uppercase'>{label}</p>
      <h2 className='mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl'>{judul}</h2>
      {sub && <p className='mt-4 text-lg text-slate-400'>{sub}</p>}
    </Muncul>
  )
}

function Logo() {
  return (
    <a href='#' className='flex items-center gap-2.5 text-lg font-bold text-white'>
      <img src='/favicon.svg' alt='' className='size-8' />
      AtaziLabs
    </a>
  )
}

export default function App() {
  const [faqBuka, setFaqBuka] = useState<number | null>(0)

  return (
    <div className='relative min-h-screen overflow-x-clip bg-dasar text-slate-300'>
      {/* Cahaya latar */}
      <div className='pointer-events-none absolute inset-x-0 top-0 h-[900px]' aria-hidden>
        <div className='latar-grid absolute inset-0' />
        <div className='absolute top-[-10%] left-[-10%] h-[520px] w-[520px] rounded-full bg-teal-500/20 blur-[120px]' />
        <div className='absolute top-[5%] right-[-10%] h-[480px] w-[480px] rounded-full bg-violet-600/20 blur-[120px]' />
      </div>

      <header className='sticky top-0 z-30 border-b border-white/5 bg-dasar/70 backdrop-blur-xl'>
        <nav className='mx-auto flex max-w-6xl items-center justify-between px-5 py-4'>
          <Logo />
          <div className='hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex'>
            <a href='#layanan' className='transition hover:text-white'>Layanan</a>
            <a href='#kalkulator' className='transition hover:text-white'>Hitung harga</a>
            <a href='#karya' className='transition hover:text-white'>Karya</a>
            <a href='#faq' className='transition hover:text-white'>FAQ</a>
          </div>
          <a
            href='#kalkulator'
            className='rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-teal-300/60 hover:bg-white/10'
          >
            Hitung estimasi
          </a>
        </nav>
      </header>

      <main className='relative'>
        {/* 1 · Hero */}
        <section className='mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-20 lg:grid-cols-[1.15fr_1fr] lg:pt-24'>
          <Muncul>
            <p className='kaca inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-teal-200'>
              <Sparkles className='size-4' /> Otomasi & AI untuk UMKM
            </p>
            <h1 className='mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-6xl'>
              Kerjaan berulang?
              <br />
              <span className='teks-gradasi'>Biar bot yang kerjakan.</span>
            </h1>
            <p className='mt-6 max-w-xl text-lg text-slate-400 sm:text-xl'>
              AtaziLabs membangun otomasi, chatbot AI, dan aplikasi kecil untuk UMKM: rapi, terdokumentasi, dan bisa langsung dipakai tim kamu.
            </p>
            <div className='mt-9 flex flex-wrap gap-3'>
              <a
                href='#kalkulator'
                className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-teal-500/25 transition hover:shadow-teal-400/40 hover:brightness-110'
              >
                <Calculator className='size-4' /> Hitung estimasi harga
              </a>
              <TombolWA pesan={PESAN_UMUM} varian='garis'>
                <MessageCircle className='size-4' /> Konsultasi gratis
              </TombolWA>
            </div>
            <dl className='mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4'>
              {FAKTA.map((f) => (
                <div key={f.ket}>
                  <dt className='text-2xl font-bold text-white'>{f.angka}</dt>
                  <dd className='text-xs text-slate-500'>{f.ket}</dd>
                </div>
              ))}
            </dl>
          </Muncul>
          <Muncul jeda={150}>
            <ChatDemo />
          </Muncul>
        </section>

        {/* Strip tools */}
        <section className='border-y border-white/5 bg-white/[0.015] py-6' aria-label='Tools yang dipakai'>
          <div className='overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]'>
            <div className='anim-geser flex w-max gap-10'>
              {[...TOOLS, ...TOOLS].map((t, i) => (
                <span key={i} className='flex items-center gap-2 text-sm font-medium whitespace-nowrap text-slate-500' aria-hidden={i >= TOOLS.length}>
                  <span className='size-1.5 rounded-full bg-teal-400/70' /> {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2 · Masalah */}
        <section className='mx-auto max-w-6xl px-5 py-24'>
          <Judul label='Kenal situasi ini?' judul='Waktu habis untuk kerjaan yang sebenarnya bisa jalan sendiri' />
          <div className='grid gap-5 md:grid-cols-3'>
            {MASALAH.map((m, i) => (
              <Muncul key={m.judul} jeda={i * 100}>
                <div className='kaca group h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-rose-300/30'>
                  <span className='grid size-11 place-items-center rounded-xl bg-rose-500/10 text-rose-300'>
                    <m.ikon className='size-5' />
                  </span>
                  <h3 className='mt-5 text-lg font-semibold text-white'>{m.judul}</h3>
                  <p className='mt-2 text-slate-400'>{m.isi}</p>
                </div>
              </Muncul>
            ))}
          </div>
        </section>

        {/* 3 · Layanan */}
        <section id='layanan' className='relative scroll-mt-20 py-24'>
          <div className='pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-teal-500/10 blur-[120px]' aria-hidden />
          <div className='relative mx-auto max-w-6xl px-5'>
            <Judul label='Layanan' judul='Pilih yang paling bikin repot dulu' sub='Harga di bawah adalah kisaran. Pakai kalkulator untuk menghitung kombinasi kamu.' />
            <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {data.layanan.map((l, i) => {
                const Ikon = IKON_LAYANAN[l.kode]
                return (
                  <Muncul key={l.kode} jeda={(i % 3) * 100}>
                    <div className='kaca group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-300/40'>
                      <div className='absolute -top-16 -right-16 size-40 rounded-full bg-teal-400/0 blur-2xl transition duration-500 group-hover:bg-teal-400/15' aria-hidden />
                      <span className='grid size-12 place-items-center rounded-xl bg-gradient-to-br from-teal-400/20 to-cyan-400/10 text-teal-300 ring-1 ring-teal-300/20'>
                        {Ikon && <Ikon className='size-6' />}
                      </span>
                      <h3 className='mt-5 text-lg font-semibold text-white'>{l.nama}</h3>
                      <p className='mt-2 flex-1 text-slate-400'>{l.manfaat}</p>
                      <p className='mt-6 font-semibold text-teal-300'>
                        {l.max ? `${rupiahSingkat(l.min)} – ${rupiahSingkat(l.max)}${'perUnit' in l ? ` / ${l.perUnit}` : ''}` : `Mulai ${rupiahSingkat(l.min)}`}
                      </p>
                    </div>
                  </Muncul>
                )
              })}
            </div>
          </div>
        </section>

        {/* 4 · Kalkulator */}
        <section id='kalkulator' className='scroll-mt-16 border-y border-white/5 bg-white/[0.015] py-24'>
          <div className='mx-auto max-w-6xl px-5'>
            <Judul label='Kalkulator' judul='Hitung estimasi dalam 1 menit' sub='Centang yang kamu butuhkan. Hasilnya bisa langsung dikirim ke WhatsApp untuk konsultasi gratis.' />
            <Kalkulator />
          </div>
        </section>

        {/* 5 · Cara kerja */}
        <section className='mx-auto max-w-6xl px-5 py-24'>
          <Judul label='Cara kerja' judul='Tiga langkah, tanpa ribet' tengah />
          <ol className='relative grid gap-5 md:grid-cols-3'>
            <div className='absolute top-10 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-teal-400/0 via-teal-400/40 to-teal-400/0 md:block' aria-hidden />
            {LANGKAH.map((s, i) => (
              <Muncul key={s.judul} jeda={i * 120}>
                <li className='kaca relative h-full rounded-2xl p-6 text-center'>
                  <span className='relative mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500 text-slate-950 shadow-lg shadow-teal-500/30'>
                    <s.ikon className='size-6' />
                    <span className='absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-dasar text-xs font-bold text-teal-300 ring-1 ring-teal-300/40'>
                      {i + 1}
                    </span>
                  </span>
                  <h3 className='mt-5 text-lg font-semibold text-white'>{s.judul}</h3>
                  <p className='mt-2 text-slate-400'>{s.isi}</p>
                </li>
              </Muncul>
            ))}
          </ol>
        </section>

        {/* 6 · Contoh karya */}
        <section id='karya' className='scroll-mt-16 py-24'>
          <div className='mx-auto max-w-6xl px-5'>
            <Judul label='Contoh karya' judul='Sudah dibangun, sudah jalan' />
            <div className='grid gap-6 md:grid-cols-3'>
              {KARYA.map((k, i) => (
                <Muncul key={k.nama} jeda={i * 120}>
                  <article className='kaca group flex h-full flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-teal-300/40'>
                    <div className='relative aspect-[16/10] border-b border-white/5 bg-gradient-to-br from-teal-500/15 via-slate-900 to-violet-600/15'>
                      <k.Mock />
                    </div>
                    <div className='flex flex-1 flex-col p-6'>
                      <p className='text-xs font-semibold tracking-wide text-teal-300 uppercase'>{k.jenis}</p>
                      <h3 className='mt-1 text-lg font-semibold text-white'>{k.nama}</h3>
                      <p className='mt-2 flex-1 text-slate-400'>{k.isi}</p>
                      <div className='mt-4 flex flex-wrap gap-2'>
                        {k.tag.map((t) => (
                          <span key={t} className='rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400'>
                            {t}
                          </span>
                        ))}
                      </div>
                      {k.link ? (
                        <a href={k.link} target='_blank' rel='noopener noreferrer' className='mt-5 inline-flex items-center gap-1.5 font-semibold text-teal-300 hover:text-teal-200'>
                          Lihat <ExternalLink className='size-4' />
                        </a>
                      ) : (
                        <span className='mt-5 text-sm text-slate-500'>Video demo segera</span>
                      )}
                    </div>
                  </article>
                </Muncul>
              ))}
            </div>
          </div>
        </section>

        {/* 7 · Perawatan */}
        <section className='border-y border-white/5 bg-white/[0.015] py-24'>
          <div className='mx-auto max-w-6xl px-5'>
            <Judul label='Perawatan bulanan' judul='Sistem tetap jalan, kamu tetap tenang' sub='Opsional, setelah garansi 14 hari selesai.' />
            <div className='grid gap-6 md:grid-cols-3'>
              {data.perawatan.map((p, i) => {
                const unggulan = i === 1
                return (
                  <Muncul key={p.nama} jeda={i * 100}>
                    <div className={`relative h-full rounded-2xl p-7 ${unggulan ? 'bingkai-glow shadow-xl shadow-teal-500/10' : 'kaca'}`}>
                      {unggulan && (
                        <span className='absolute -top-3 left-7 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 px-3 py-0.5 text-xs font-bold text-slate-950'>
                          Paling pas
                        </span>
                      )}
                      <h3 className='text-lg font-semibold text-white'>{p.nama}</h3>
                      <p className='mt-3 text-4xl font-extrabold text-white'>
                        {rupiah(p.harga)}
                        <span className='text-base font-medium text-slate-500'> /bulan</span>
                      </p>
                      <ul className='mt-6 space-y-2.5'>
                        {p.isi.map((x) => (
                          <li key={x} className='flex items-start gap-2 text-slate-300'>
                            <Check className='mt-0.5 size-4 shrink-0 text-teal-300' /> {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Muncul>
                )
              })}
            </div>
          </div>
        </section>

        {/* 8 · FAQ */}
        <section id='faq' className='scroll-mt-16 py-24'>
          <div className='mx-auto max-w-3xl px-5'>
            <Judul label='FAQ' judul='Yang sering ditanyakan' tengah />
            <div className='space-y-3'>
              {FAQ.map((f, i) => {
                const buka = faqBuka === i
                return (
                  <div key={f.t} className={`kaca rounded-2xl transition ${buka ? 'border-teal-300/30' : ''}`}>
                    <button
                      type='button'
                      onClick={() => setFaqBuka(buka ? null : i)}
                      aria-expanded={buka}
                      className='flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-white'
                    >
                      {f.t}
                      <ChevronDown className={`size-5 shrink-0 text-teal-300 transition duration-300 ${buka ? 'rotate-180' : ''}`} />
                    </button>
                    {buka && <p className='px-6 pb-5 text-slate-400'>{f.j}</p>}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 9 · Penutup */}
        <section className='mx-auto max-w-6xl px-5 pb-24'>
          <Muncul>
            <div className='relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-12'>
              <div className='absolute inset-0 bg-gradient-to-br from-teal-500/25 via-cyan-500/10 to-violet-600/25' aria-hidden />
              <div className='latar-grid absolute inset-0 opacity-60' aria-hidden />
              <div className='relative'>
                <h2 className='mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl'>
                  Ceritakan kerjaan yang <span className='teks-gradasi'>paling makan waktu.</span>
                </h2>
                <p className='mx-auto mt-5 max-w-xl text-lg text-slate-300'>Kami carikan cara otomasinya. Konsultasi gratis, tanpa kewajiban.</p>
                <div className='mt-9 flex flex-wrap justify-center gap-3'>
                  <TombolWA pesan={PESAN_UMUM} varian='terang'>
                    <MessageCircle className='size-4' /> Chat via WhatsApp
                  </TombolWA>
                  <a href='#kalkulator' className='inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10'>
                    Hitung dulu <ArrowRight className='size-4' />
                  </a>
                </div>
              </div>
            </div>
          </Muncul>
        </section>
      </main>

      <footer className='border-t border-white/5 py-10'>
        <div className='mx-auto flex max-w-6xl flex-col gap-5 px-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between'>
          <Logo />
          <div className='flex flex-wrap gap-6'>
            <a href={KONTAK.instagram} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>Instagram</a>
            <a href={KONTAK.tiktok} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>TikTok</a>
            <a href={KONTAK.linkedin} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>LinkedIn</a>
            {KONTAK.email && <a href={`mailto:${KONTAK.email}`} className='transition hover:text-white'>Email</a>}
          </div>
          <p>Dibuat oleh Agni Miftah Fauzi · © {TAHUN}</p>
        </div>
      </footer>
    </div>
  )
}
