import { useState } from 'react'
import { KONTAK, PESAN_UMUM } from './config'
import data from './data/layanan.json'
import { Kalkulator } from './components/Kalkulator'
import { TombolWA } from './components/TombolWA'
import { rupiah, rupiahSingkat } from './lib/estimasi'

const masalah = [
  { ikon: '🌙', judul: 'Rekap order manual tiap malam', isi: 'Salin dari chat ke buku atau Excel, satu per satu, sampai larut.' },
  { ikon: '📵', judul: 'Chat pelanggan nggak kebalas', isi: 'Pertanyaan yang sama datang terus, dan calon pembeli keburu pergi.' },
  { ikon: '🧩', judul: 'Data tercecer di banyak tempat', isi: 'Order di WA, stok di buku, uang di catatan HP. Susah lihat gambaran utuhnya.' },
]

const langkah = [
  { judul: 'Konsultasi gratis', isi: 'Ceritakan kerjaan yang paling makan waktu. Kami usulkan solusi dan harga yang jelas.' },
  { judul: 'Versi uji dalam beberapa hari', isi: 'Kamu coba langsung, kasih masukan, kami rapikan sampai pas.' },
  { judul: 'Serah terima + SOP', isi: 'Sistem jalan, tim kamu dapat panduan pemakaian, plus garansi perbaikan 14 hari.' },
]

const karya: { nama: string; jenis: string; isi: string; tag: string[]; link: string | null }[] = [
  {
    nama: 'Caku Finance',
    jenis: 'Bot Telegram + AI',
    isi: 'Foto struk belanja dikirim ke bot, AI membacanya, lalu pengeluaran tercatat otomatis. Tanpa ketik manual.',
    tag: ['n8n', 'Telegram', 'Gemini OCR', 'Docker'],
    link: null,
  },
  {
    nama: 'AtaziSpace OS',
    jenis: 'Workspace Notion + otomasi',
    isi: 'Sistem operasional jasa desain & bangun: lead masuk jadi proyek otomatis, tugas telat dilaporkan ke Telegram tiap pagi.',
    tag: ['Notion', 'Make', 'Telegram'],
    link: 'https://impartial-headline-1b1.notion.site/AtaziSpace-OS-4050a2f8973080858f2dff5c10f0f37c',
  },
  {
    nama: 'PromptCraft',
    jenis: 'Web app',
    isi: 'Platform belajar prompt engineering berbahasa Indonesia: 12 pelajaran, kuis, dan sistem XP.',
    tag: ['React', 'TypeScript', 'Tailwind'],
    link: 'https://github.com/Atazyyy/PromptCraft',
  },
]

const faq = [
  { t: 'Berapa lama pengerjaan?', j: 'Umumnya 2–14 hari, tergantung layanan. Perkiraannya muncul di kalkulator.' },
  { t: 'Saya nggak paham teknis, bisa?', j: 'Bisa. Kami jelaskan dengan bahasa sederhana, lalu kasih SOP dan pelatihan supaya tim kamu langsung bisa pakai.' },
  { t: 'Ada biaya bulanan dari pihak lain?', j: 'Kadang ada, misalnya langganan tools atau API. Kami sebutkan jelas sebelum mulai, dan dibayar langsung oleh klien.' },
  { t: 'Kalau ada error setelah selesai?', j: 'Ada garansi perbaikan 14 hari. Setelah itu bisa pilih paket perawatan bulanan.' },
  { t: 'Pembayarannya bagaimana?', j: '50% di awal, 50% setelah serah terima.' },
]

function Judul({ label, judul, sub }: { label: string; judul: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">{label}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{judul}</h2>
      {sub && <p className="mt-3 text-lg text-slate-600">{sub}</p>}
    </div>
  )
}

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 text-lg font-bold text-slate-900">
      <img src="/favicon.svg" alt="" className="size-8" />
      AtaziLabs
    </a>
  )
}

export default function App() {
  const [faqBuka, setFaqBuka] = useState<number | null>(0)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-slate-50/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#layanan" className="hover:text-teal-700">Layanan</a>
            <a href="#kalkulator" className="hover:text-teal-700">Hitung harga</a>
            <a href="#karya" className="hover:text-teal-700">Karya</a>
            <a href="#faq" className="hover:text-teal-700">FAQ</a>
          </div>
          <a href="#kalkulator" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700">
            Hitung estimasi
          </a>
        </nav>
      </header>

      <main>
        {/* 1 · Hero */}
        <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:pt-24">
          <p className="inline-block rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-800">Otomasi & AI untuk UMKM</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
            Kerjaan berulang? <span className="text-teal-600">Biar bot yang kerjakan.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl">
            AtaziLabs membangun otomasi, chatbot AI, dan aplikasi kecil untuk UMKM: rapi, terdokumentasi, dan bisa langsung dipakai tim kamu.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#kalkulator" className="inline-flex items-center rounded-full bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-700">
              Hitung estimasi harga
            </a>
            <TombolWA pesan={PESAN_UMUM} varian="garis">Konsultasi gratis</TombolWA>
          </div>
        </section>

        {/* 2 · Masalah */}
        <section className="border-y border-slate-200 bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Judul label="Kenal situasi ini?" judul="Waktu habis untuk kerjaan yang sebenarnya bisa jalan sendiri" />
            <div className="grid gap-5 md:grid-cols-3">
              {masalah.map((m) => (
                <div key={m.judul} className="rounded-2xl bg-slate-50 p-6">
                  <p className="text-3xl" aria-hidden>{m.ikon}</p>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{m.judul}</h3>
                  <p className="mt-2 text-slate-600">{m.isi}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 · Layanan */}
        <section id="layanan" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <Judul label="Layanan" judul="Pilih yang paling bikin repot dulu" sub="Harga di bawah adalah kisaran. Pakai kalkulator untuk menghitung kombinasi kamu." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.layanan.map((l) => (
              <div key={l.kode} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-3xl" aria-hidden>{l.ikon}</p>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{l.nama}</h3>
                <p className="mt-2 flex-1 text-slate-600">{l.manfaat}</p>
                <p className="mt-5 font-semibold text-teal-700">
                  {l.max
                    ? `${rupiahSingkat(l.min)} – ${rupiahSingkat(l.max)}${'perUnit' in l ? ` / ${l.perUnit}` : ''}`
                    : `Mulai ${rupiahSingkat(l.min)}`}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 · Kalkulator */}
        <section id="kalkulator" className="scroll-mt-16 border-y border-slate-200 bg-white py-20">
          <div className="mx-auto max-w-6xl px-5">
            <Judul label="Kalkulator" judul="Hitung estimasi dalam 1 menit" sub="Centang yang kamu butuhkan. Hasilnya bisa langsung dikirim ke WhatsApp untuk konsultasi gratis." />
            <Kalkulator />
          </div>
        </section>

        {/* 5 · Cara kerja */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <Judul label="Cara kerja" judul="Tiga langkah, tanpa ribet" />
          <ol className="grid gap-5 md:grid-cols-3">
            {langkah.map((s, i) => (
              <li key={s.judul} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="grid size-10 place-items-center rounded-full bg-teal-600 font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.judul}</h3>
                <p className="mt-2 text-slate-600">{s.isi}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 6 · Contoh karya */}
        <section id="karya" className="scroll-mt-16 bg-slate-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-5">
            <div className="mb-10 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-300">Contoh karya</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Sudah dibangun, sudah jalan</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {karya.map((k) => (
                <article key={k.nama} className="flex flex-col rounded-2xl bg-slate-800 p-6">
                  {/* TODO: ganti kotak ini dengan GIF/screenshot demo */}
                  <div className="mb-5 grid aspect-video place-items-center rounded-xl bg-gradient-to-br from-teal-500/30 to-slate-700 text-sm text-slate-300">
                    {k.jenis}
                  </div>
                  <h3 className="text-lg font-semibold">{k.nama}</h3>
                  <p className="mt-2 flex-1 text-slate-300">{k.isi}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {k.tag.map((t) => (
                      <span key={t} className="rounded-full bg-slate-700 px-2.5 py-0.5 text-xs text-slate-300">{t}</span>
                    ))}
                  </div>
                  {k.link ? (
                    <a href={k.link} target="_blank" rel="noopener noreferrer" className="mt-5 font-semibold text-teal-300 hover:text-teal-200">
                      Lihat →
                    </a>
                  ) : (
                    <span className="mt-5 text-sm text-slate-500">Video demo segera</span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7 · Perawatan */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <Judul label="Perawatan bulanan" judul="Sistem tetap jalan, kamu tetap tenang" sub="Opsional, setelah garansi 14 hari selesai." />
          <div className="grid gap-5 md:grid-cols-3">
            {data.perawatan.map((p, i) => (
              <div key={p.nama} className={`rounded-2xl border p-6 ${i === 1 ? 'border-teal-600 bg-teal-50' : 'border-slate-200 bg-white'}`}>
                <h3 className="text-lg font-semibold text-slate-900">{p.nama}</h3>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {rupiah(p.harga)}
                  <span className="text-base font-medium text-slate-500"> /bulan</span>
                </p>
                <ul className="mt-4 space-y-2 text-slate-600">
                  {p.isi.map((x) => (
                    <li key={x}>✓ {x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 8 · FAQ */}
        <section id="faq" className="scroll-mt-16 border-t border-slate-200 bg-white py-20">
          <div className="mx-auto max-w-3xl px-5">
            <Judul label="FAQ" judul="Yang sering ditanyakan" />
            <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200">
              {faq.map((f, i) => (
                <div key={f.t}>
                  <button
                    type="button"
                    onClick={() => setFaqBuka(faqBuka === i ? null : i)}
                    aria-expanded={faqBuka === i}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-slate-900"
                  >
                    {f.t}
                    <span className="text-teal-600">{faqBuka === i ? '−' : '+'}</span>
                  </button>
                  {faqBuka === i && <p className="px-5 pb-5 text-slate-600">{f.j}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9 · Penutup */}
        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="rounded-3xl bg-teal-600 px-6 py-14 text-center text-white sm:px-12">
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Ceritakan kerjaan yang paling makan waktu.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-teal-50">Kami carikan cara otomasinya. Konsultasi gratis, tanpa kewajiban.</p>
            <TombolWA pesan={PESAN_UMUM} varian="terang" className="mt-8">
              Chat via WhatsApp
            </TombolWA>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <div className="flex flex-wrap gap-5">
            <a href={KONTAK.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">Instagram</a>
            <a href={KONTAK.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">TikTok</a>
            <a href={KONTAK.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700">LinkedIn</a>
            {KONTAK.email && <a href={`mailto:${KONTAK.email}`} className="hover:text-teal-700">Email</a>}
          </div>
          <p>Dibuat oleh Agni Miftah Fauzi · © {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}
