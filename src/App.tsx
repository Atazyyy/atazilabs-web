import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  ClipboardList,
  FileCheck2,
  Handshake,
  LayoutGrid,
  MessageCircle,
  MessageSquareOff,
  MoonStar,
  Rocket,
  Shuffle,
  Sparkles,
} from 'lucide-react'
import { KONTAK, linkWhatsApp, PESAN_UMUM } from './config'
import { BriefForm } from './components/BriefForm'
import { ChatDemo } from './components/ChatDemo'
import { Kalkulator } from './components/Kalkulator'
import { MockAtaziSpace, MockCaku, MockPromptCraft, MockTanamanies } from './components/MockKarya'
import { Muncul } from './components/Muncul'
import { SegeraHadir, Solusi } from './components/Solusi'
import { TombolWA } from './components/TombolWA'
import { gulirKe } from './lib/gulir'
import { PilihanProvider } from './lib/pilihan'

const TAHUN = new Date().getFullYear()

const TOOLS = ['n8n', 'Make', 'Notion', 'Telegram', 'WhatsApp Cloud API', 'Claude', 'Gemini', 'Python', 'React', 'Supabase', 'Google Sheets', 'DuckDB', 'Vercel']

const BUKTI = [
  { angka: '31', ket: 'demo web yang bisa dicoba' },
  { angka: '139 rb', ket: 'baris data kasir diolah' },
  { angka: 'Rp0', ket: 'konsultasi awal' },
  { angka: '14 hari', ket: 'garansi perbaikan' },
]

const MASALAH = [
  { ikon: MoonStar, judul: 'Rekap order jam 11 malam', isi: 'Pesanan dari WA disalin satu per satu ke buku atau Excel. Besoknya ada yang kelewat.' },
  { ikon: MessageSquareOff, judul: 'Chat yang sama, ratusan kali', isi: '"Masih ada kak?", "Ongkir ke mana?". Admin sibuk menjawab, calon pembeli keburu pindah toko.' },
  { ikon: Shuffle, judul: 'Data ada, tapi tercecer', isi: 'Order di WA, stok di buku, uang di catatan HP. Mau tahu produk paling laku saja susah.' },
]

const LANGKAH = [
  { ikon: ClipboardList, judul: 'Isi brief 5 menit', isi: 'Ceritakan usaha dan masalahnya lewat form di bawah, atau langsung chat.' },
  { ikon: Handshake, judul: 'Konsultasi & penawaran', isi: 'Ngobrol 30 menit, gratis. Kamu dapat penawaran tertulis: lingkup, harga, durasi.' },
  { ikon: Rocket, judul: 'Versi uji dalam hitungan hari', isi: 'DP 50%, lalu kamu coba langsung versi ujinya. Revisi 2 putaran sudah termasuk.' },
  { ikon: FileCheck2, judul: 'Serah terima + SOP', isi: 'Akun atas nama kamu, panduan pemakaian, dan garansi perbaikan 14 hari.' },
]

const KARYA = [
  {
    nama: 'Tanamanies Cafe Analytics',
    jenis: 'Data & dashboard',
    isi: 'Data kasir 3 outlet kafe (simulasi) dibersihkan otomatis, disajikan di dashboard, dan bisa ditanya lewat AI.',
    angka: ['139.832 baris data', '42 tes otomatis lulus', '2.715 ID hilang dipulihkan'],
    link: 'https://tanamanies-cafe-analytics.streamlit.app',
    Mock: MockTanamanies,
  },
  {
    nama: 'Caku Finance',
    jenis: 'Aplikasi + AI',
    isi: 'Foto struk, AI mencari dan membaca isinya, lalu jadi transaksi yang tinggal dicek. Ada versi bot Telegram-nya.',
    angka: ['87% akurasi deteksi struk', 'Skor usability 84 (Excellent)', 'Offline-first'],
    link: 'https://github.com/Atazyyy/finance-app',
    Mock: MockCaku,
  },
  {
    nama: 'AtaziSpace OS',
    jenis: 'Notion + otomasi',
    isi: 'Sistem operasional studio desain & bangun (simulasi): lead masuk jadi proyek, tugas telat dilaporkan tiap pagi.',
    angka: ['5 database terhubung', '2 otomasi Make + Telegram', '2 SOP'],
    link: 'https://impartial-headline-1b1.notion.site/AtaziSpace-OS-4050a2f8973080858f2dff5c10f0f37c',
    Mock: MockAtaziSpace,
  },
  {
    nama: 'PromptCraft',
    jenis: 'Web app edukasi',
    isi: 'Kursus interaktif prompt engineering berbahasa Indonesia, lengkap dengan playground dan gamifikasi.',
    angka: ['12 pelajaran', '60+ soal kuis', '19 templat prompt'],
    link: 'https://promptcraft-pink.vercel.app',
    Mock: MockPromptCraft,
  },
]

const FAQ = [
  { t: 'Bisa lihat contohnya dulu?', j: 'Bisa. Setiap solusi di atas punya demo yang bisa kamu buka sekarang. Nama usahanya fiktif, tapi sistemnya sungguhan dan bisa diklik.' },
  {
    t: 'Ada jasa bot Rp200 ribuan. Bedanya apa?',
    j: 'Yang murah biasanya bot jadi tanpa penyesuaian. Di sini kamu dapat penawaran tertulis, sistem yang disesuaikan dengan cara kerja usahamu, SOP pemakaian, garansi 14 hari, dan akun yang tetap atas nama kamu.',
  },
  { t: 'Berapa lama pengerjaan?', j: 'Umumnya 2–14 hari kerja, tergantung solusinya. Perkiraannya muncul di kalkulator, dan dipastikan lagi di penawaran.' },
  { t: 'Ada biaya bulanan?', j: 'Kadang ada, misalnya biaya pesan WhatsApp resmi atau langganan tools. Rinciannya terlihat di kalkulator dan dibayar langsung ke penyedianya. Paket perawatan dari kami opsional.' },
  { t: 'Bisa dicicil atau langganan?', j: 'Bisa. Pilih "Langganan 12 bln" di kalkulator: bayar setup 40% di awal, sisanya dicicil per bulan dan sudah termasuk perawatan. Setelah 12 bulan sistem sepenuhnya milikmu.' },
  { t: 'Data usaha saya aman?', j: 'Akun-akun (Notion, Google, Meta) dibuat atas nama kamu, kami cukup diundang. Kami tidak meminta kata sandi, dan nomor WhatsApp utama hanya dihubungkan lewat jalur resmi Meta supaya tidak diblokir.' },
  { t: 'Saya nggak paham teknis, bisa?', j: 'Bisa. Semuanya dijelaskan dengan bahasa sehari-hari, dan kamu dapat SOP serta sesi pelatihan kalau perlu.' },
  { t: 'Pembayarannya bagaimana?', j: '50% di awal, 50% saat serah terima. Pekerjaan dimulai setelah DP diterima, dan semua tagihan disertai invoice resmi.' },
]

function Judul({ label, judul, sub, tengah }: { label: string; judul: React.ReactNode; sub?: string; tengah?: boolean }) {
  return (
    <Muncul className={`mb-12 max-w-2xl ${tengah ? 'mx-auto text-center' : ''}`}>
      <p className='text-xs font-semibold tracking-[0.2em] text-emerald-300 uppercase'>{label}</p>
      <h2 className='mt-3 text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl'>{judul}</h2>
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

const NAV = [
  ['solusi', 'Solusi'],
  ['kalkulator', 'Harga'],
  ['karya', 'Karya'],
  ['brief', 'Brief'],
  ['faq', 'FAQ'],
] as const

export default function App() {
  const [faqBuka, setFaqBuka] = useState<number | null>(0)

  const daftarTunggu = (nama: string) => {
    const href = linkWhatsApp(`Halo AtaziLabs, kabari saya kalau layanan "${nama}" sudah dibuka ya.\nUsaha saya: (isi di sini)`)
    if (href) window.open(href, '_blank', 'noopener')
    else gulirKe('brief')
  }

  return (
    <PilihanProvider>
      <div className='relative min-h-screen overflow-x-clip bg-dasar text-slate-300'>
        <div className='pointer-events-none absolute inset-x-0 top-0 h-[900px]' aria-hidden>
          <div className='latar-grid absolute inset-0' />
          <div className='absolute top-[-10%] left-[-10%] h-[520px] w-[520px] rounded-full bg-emerald-500/20 blur-[120px]' />
          <div className='absolute top-[5%] right-[-10%] h-[480px] w-[480px] rounded-full bg-emerald-900/20 blur-[120px]' />
        </div>

        <header className='sticky top-0 z-30 border-b border-white/5 bg-dasar/70 backdrop-blur-xl'>
          <nav className='mx-auto flex max-w-6xl items-center justify-between px-5 py-4'>
            <Logo />
            <div className='hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex'>
              {NAV.map(([id, label]) => (
                <a key={id} href={`#${id}`} className='transition hover:text-white'>
                  {label}
                </a>
              ))}
            </div>
            <a
              href='#brief'
              className='rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-100'
            >
              Isi brief
            </a>
          </nav>
        </header>

        <main className='relative'>
          {/* Hero */}
          <section className='mx-auto grid max-w-6xl items-center gap-14 px-5 pt-16 pb-20 lg:grid-cols-[1.15fr_1fr] lg:pt-24'>
            <Muncul>
              <p className='kaca inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium text-emerald-200'>
                <Sparkles className='size-4' /> Studio otomasi & software · Bandung
              </p>
              <h1 className='mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-6xl'>
                Kerjaan berulang?
                <br />
                <span className='teks-gradasi'>Biar sistem yang kerjakan.</span>
              </h1>
              <p className='mt-6 max-w-xl text-lg text-slate-400 sm:text-xl'>
                Bot WhatsApp & Telegram, dashboard, dan web app untuk usaha kecil. Coba demonya dulu, bicara harga kemudian.
              </p>
              <div className='mt-9 flex flex-wrap gap-3'>
                <a
                  href='#solusi'
                  className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:brightness-110'
                >
                  <LayoutGrid className='size-4' /> Lihat solusi & demo
                </a>
                <a
                  href='#kalkulator'
                  className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:border-emerald-300/60 hover:bg-white/10'
                >
                  <Calculator className='size-4' /> Hitung estimasi
                </a>
              </div>
              <dl className='mt-12 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4'>
                {BUKTI.map((f) => (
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

          {/* Tools */}
          <section className='border-y border-white/5 bg-white/[0.015] py-6' aria-label='Tools yang kami pakai'>
            <div className='overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]'>
              <div className='anim-geser flex w-max gap-10'>
                {[...TOOLS, ...TOOLS].map((t, i) => (
                  <span key={i} className='flex items-center gap-2 text-sm font-medium whitespace-nowrap text-slate-500' aria-hidden={i >= TOOLS.length}>
                    <span className='size-1.5 rounded-full bg-emerald-400/70' /> {t}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Masalah */}
          <section className='mx-auto max-w-6xl px-5 py-24'>
            <Judul label='Kenal situasi ini?' judul='Waktu habis untuk kerjaan yang sebenarnya bisa jalan sendiri' />
            <div className='grid gap-5 md:grid-cols-3'>
              {MASALAH.map((m, i) => (
                <Muncul key={m.judul} jeda={i * 100}>
                  <div className='kaca h-full rounded-2xl p-6 transition hover:-translate-y-1 hover:border-rose-300/30'>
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

          {/* Solusi */}
          <section id='solusi' className='relative scroll-mt-20 py-24'>
            <div className='pointer-events-none absolute top-1/4 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]' aria-hidden />
            <div className='relative mx-auto max-w-6xl px-5'>
              <Judul
                label='Solusi'
                judul='Mulai dari masalahnya, bukan dari teknologinya'
                sub='17 solusi untuk usaha kecil. Tiap solusi punya demo yang bisa kamu buka sekarang: nama usahanya fiktif, sistemnya sungguhan.'
              />
              <Solusi />
            </div>
          </section>

          {/* Kalkulator */}
          <section id='kalkulator' className='scroll-mt-16 border-y border-white/5 bg-white/[0.015] py-24'>
            <div className='mx-auto max-w-6xl px-5'>
              <Judul
                label='Kalkulator harga'
                judul='Hitung biaya buat dan biaya bulanannya'
                sub='Pilih paket solusi atau rakit sendiri. Kamu langsung tahu biaya sekali bayar, lama pengerjaan, dan biaya berjalan tiap bulan.'
              />
              <Kalkulator />
            </div>
          </section>

          {/* Karya */}
          <section id='karya' className='scroll-mt-16 py-24'>
            <div className='mx-auto max-w-6xl px-5'>
              <Judul label='Studi kasus' judul='Angka dari proyek yang sudah dibangun' sub='Bukan klaim marketing. Kode dan demonya bisa kamu cek sendiri.' />
              <div className='grid gap-6 md:grid-cols-2'>
                {KARYA.map((k, i) => (
                  <Muncul key={k.nama} jeda={(i % 2) * 120}>
                    <article className='kaca group grid h-full overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-emerald-300/40 sm:grid-cols-[1fr_1.1fr]'>
                      <div className='relative min-h-44 border-b border-white/5 bg-gradient-to-br from-emerald-500/15 via-slate-900 to-emerald-900/15 sm:border-r sm:border-b-0'>
                        <k.Mock />
                      </div>
                      <div className='flex flex-col p-6'>
                        <p className='text-xs font-semibold tracking-wide text-emerald-300 uppercase'>{k.jenis}</p>
                        <h3 className='mt-1 text-lg font-semibold text-white'>{k.nama}</h3>
                        <p className='mt-2 text-sm text-slate-400'>{k.isi}</p>
                        <ul className='mt-4 flex-1 space-y-1 text-sm text-slate-300'>
                          {k.angka.map((a) => (
                            <li key={a} className='flex items-center gap-2'>
                              <span className='size-1.5 rounded-full bg-emerald-300' /> {a}
                            </li>
                          ))}
                        </ul>
                        <a href={k.link} target='_blank' rel='noopener noreferrer' className='mt-5 inline-flex items-center gap-1 text-sm font-semibold text-emerald-300 hover:text-emerald-200'>
                          Buka <ArrowUpRight className='size-4' />
                        </a>
                      </div>
                    </article>
                  </Muncul>
                ))}
              </div>
            </div>
          </section>

          {/* Cara kerja */}
          <section className='mx-auto max-w-6xl px-5 py-24'>
            <Judul label='Cara kerja' judul='Empat langkah, semuanya tertulis' tengah />
            <ol className='grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
              {LANGKAH.map((s, i) => (
                <Muncul key={s.judul} jeda={i * 100}>
                  <li className='kaca relative h-full rounded-2xl p-6'>
                    <span className='relative grid size-12 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-green-400 text-slate-950 shadow-lg shadow-emerald-500/30'>
                      <s.ikon className='size-5' />
                      <span className='absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-dasar text-xs font-bold text-emerald-300 ring-1 ring-emerald-300/40'>
                        {i + 1}
                      </span>
                    </span>
                    <h3 className='mt-5 font-semibold text-white'>{s.judul}</h3>
                    <p className='mt-2 text-sm text-slate-400'>{s.isi}</p>
                  </li>
                </Muncul>
              ))}
            </ol>
          </section>

          {/* Brief */}
          <section id='brief' className='relative scroll-mt-16 py-24'>
            <div className='pointer-events-none absolute top-1/3 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-900/10 blur-[120px]' aria-hidden />
            <div className='relative mx-auto max-w-3xl px-5'>
              <Judul
                label='Brief proyek'
                judul='Ceritakan usahamu, kami siapkan solusinya'
                sub='5 menit, 4 langkah. Pilihan di kalkulator ikut terbawa. Kami balas lewat WhatsApp dalam 1×24 jam hari kerja.'
                tengah
              />
              <Muncul>
                <BriefForm />
              </Muncul>
            </div>
          </section>

          {/* Tentang */}
          <section className='border-y border-white/5 bg-white/[0.015] py-24'>
            <div className='mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.2fr]'>
              <Muncul>
                <p className='text-xs font-semibold tracking-[0.2em] text-emerald-300 uppercase'>Siapa di balik AtaziLabs</p>
                <h2 className='mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl'>Dikerjakan langsung, bukan dilempar ke pihak lain.</h2>
                <p className='mt-5 text-lg text-slate-400'>
                  AtaziLabs dijalankan oleh Agni Miftah Fauzi, sarjana Teknik Elektro UIN Sunan Gunung Djati Bandung. Terbiasa membangun dari perangkat keras sampai AI, dan
                  sejak 2021 juga mengerjakan 100+ desain logo untuk usaha kecil.
                </p>
                <div className='mt-8 flex flex-wrap gap-3'>
                  <a
                    href={KONTAK.portofolio}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 font-semibold text-white transition hover:bg-white/10'
                  >
                    Portofolio lengkap <ArrowUpRight className='size-4' />
                  </a>
                  <a href={KONTAK.github} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-semibold text-slate-300 hover:text-white'>
                    GitHub <ArrowUpRight className='size-4' />
                  </a>
                </div>
              </Muncul>
              <Muncul jeda={120}>
                <dl className='grid grid-cols-2 gap-4'>
                  {[
                    ['31', 'demo web live, dari booking sampai ERP'],
                    ['42', 'tes otomatis di pipeline data kafe'],
                    ['87%', 'akurasi model pendeteksi struk'],
                    ['100+', 'desain logo & grafis sejak 2021'],
                  ].map(([a, k]) => (
                    <div key={k} className='kaca rounded-2xl p-5'>
                      <dt className='teks-gradasi text-3xl font-extrabold'>{a}</dt>
                      <dd className='mt-1 text-sm text-slate-400'>{k}</dd>
                    </div>
                  ))}
                </dl>
              </Muncul>
            </div>
          </section>

          {/* Segera hadir */}
          <section className='mx-auto max-w-6xl px-5 py-24'>
            <Judul
              label='Segera hadir'
              judul='Sistem yang lebih besar, sedang kami siapkan'
              sub='Konsepnya sudah ada dan bisa kamu lihat. Untuk saat ini belum kami terima sebagai proyek karena butuh tim lebih besar atau izin khusus. Klik "kabari saya" untuk masuk daftar tunggu.'
            />
            <Muncul>
              <SegeraHadir onDaftar={daftarTunggu} />
            </Muncul>
          </section>

          {/* FAQ */}
          <section id='faq' className='scroll-mt-16 border-t border-white/5 py-24'>
            <div className='mx-auto max-w-3xl px-5'>
              <Judul label='FAQ' judul='Yang sering ditanyakan' tengah />
              <div className='space-y-3'>
                {FAQ.map((f, i) => {
                  const buka = faqBuka === i
                  return (
                    <div key={f.t} className={`kaca rounded-2xl transition ${buka ? 'border-emerald-300/30' : ''}`}>
                      <button
                        type='button'
                        onClick={() => setFaqBuka(buka ? null : i)}
                        aria-expanded={buka}
                        className='flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-white'
                      >
                        {f.t}
                        <ChevronDown className={`size-5 shrink-0 text-emerald-300 transition duration-300 ${buka ? 'rotate-180' : ''}`} />
                      </button>
                      {buka && <p className='px-6 pb-5 text-slate-400'>{f.j}</p>}
                    </div>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Penutup */}
          <section className='mx-auto max-w-6xl px-5 pb-24'>
            <Muncul>
              <div className='relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-12'>
                <div className='absolute inset-0 bg-gradient-to-br from-emerald-500/25 via-green-400/10 to-emerald-900/25' aria-hidden />
                <div className='latar-grid absolute inset-0 opacity-60' aria-hidden />
                <div className='relative'>
                  <h2 className='mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-5xl'>
                    Kerjaan apa yang paling <span className='teks-gradasi'>makan waktu</span> minggu ini?
                  </h2>
                  <p className='mx-auto mt-5 max-w-xl text-lg text-slate-300'>Ceritakan, nanti kami tunjukkan bagian mana yang bisa jalan sendiri. Gratis, tanpa kewajiban.</p>
                  <div className='mt-9 flex flex-wrap justify-center gap-3'>
                    <a href='#brief' className='inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-50'>
                      Isi brief <ArrowRight className='size-4' />
                    </a>
                    <TombolWA pesan={PESAN_UMUM} varian='garis'>
                      <MessageCircle className='size-4' /> Chat WhatsApp
                    </TombolWA>
                  </div>
                </div>
              </div>
            </Muncul>
          </section>
        </main>

        <footer className='border-t border-white/5 py-10'>
          <div className='mx-auto flex max-w-6xl flex-col gap-5 px-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <Logo />
              <p className='mt-2'>Studio otomasi & software untuk UMKM · Bandung</p>
            </div>
            <div className='flex flex-wrap gap-6'>
              <a href={KONTAK.instagram} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>Instagram</a>
              <a href={KONTAK.tiktok} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>TikTok</a>
              <a href={KONTAK.linkedin} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>LinkedIn</a>
              <a href={KONTAK.portofolio} target='_blank' rel='noopener noreferrer' className='transition hover:text-white'>Portofolio</a>
              {KONTAK.email && <a href={`mailto:${KONTAK.email}`} className='transition hover:text-white'>Email</a>}
            </div>
            <p>© {TAHUN} AtaziLabs · Agni Miftah Fauzi</p>
          </div>
        </footer>
      </div>
    </PilihanProvider>
  )
}
