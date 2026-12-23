import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Download, Loader2, MessageCircle, Send } from 'lucide-react'
import data from '../data/layanan.json'
import { BRIEF_KOSONG, briefKeTeks, cekLangkah, kirimBrief, pesanGagal, supabaseAktif, type Brief } from '../lib/brief'
import { hitungEstimasi } from '../lib/estimasi'
import { usePilihan } from '../lib/pilihan-konteks'
import { ringkasPilihan } from '../lib/ringkas'
import { TombolWA } from './TombolWA'

const KUNCI = 'atazilabs:brief-draf'
const LANGKAH = ['Usaha', 'Kebutuhan', 'Bahan', 'Waktu & anggaran']
const BAHAN = ['Logo', 'Foto produk/tempat', 'Teks/deskripsi usaha', 'Daftar harga/menu', 'Data lama (Excel/buku)', 'Domain sendiri']
const ANGGARAN = ['< Rp1,5 jt', 'Rp1,5 – 3 jt', 'Rp3 – 5 jt', 'Rp5 – 10 jt', '> Rp10 jt', 'Belum tahu']
const TENGGAT = ['Secepatnya (< 1 minggu)', '2–3 minggu', '1 bulan', 'Fleksibel']

const masukan =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white placeholder:text-slate-600 outline-none transition focus:border-lime-300/60 focus:bg-white/[0.05] focus:ring-2 focus:ring-lime-300/20'

function bacaDraf(): Brief {
  try {
    return { ...BRIEF_KOSONG, ...JSON.parse(localStorage.getItem(KUNCI) ?? '{}') }
  } catch {
    return BRIEF_KOSONG
  }
}

/** Form brief 4 langkah: tersimpan sebagai draf, dikirim ke dashboard (kalau Supabase aktif), lanjut ke WhatsApp. */
export function BriefForm() {
  const { p } = usePilihan()
  // Draf dibaca setelah tampil (bukan saat render) supaya aman untuk halaman yang dirender di server
  const [b, setBMentah] = useState<Brief>(BRIEF_KOSONG)
  // oxlint-disable-next-line react/set-state-in-effect -- localStorage baru bisa dibaca setelah halaman hidup di browser
  useEffect(() => setBMentah(bacaDraf()), [])
  const [langkah, setLangkah] = useState(0)
  const [error, setError] = useState<Partial<Record<keyof Brief, string>>>({})
  const [status, setStatus] = useState<'isi' | 'kirim' | 'selesai'>('isi')
  const [gagal, setGagal] = useState('')
  const [madu, setMadu] = useState('') // jebakan bot

  const setB = (patch: Partial<Brief>) =>
    setBMentah((x) => {
      const baru = { ...x, ...patch }
      localStorage.setItem(KUNCI, JSON.stringify(baru))
      return baru
    })
  const toggle = (k: 'solusi' | 'bahan', v: string) => setB({ [k]: b[k].includes(v) ? b[k].filter((x) => x !== v) : [...b[k], v] })

  const lanjut = () => {
    const e = cekLangkah(b, langkah)
    setError(e)
    if (Object.keys(e).length) return
    // Bawa pilihan dari kalkulator saat pertama masuk langkah kebutuhan
    if (langkah === 0 && b.solusi.length === 0) {
      const dariKalkulator = data.solusi.filter((s) => p.solusi?.includes(s.id)).map((s) => s.nama)
      if (dariKalkulator.length) setB({ solusi: dariKalkulator })
    }
    setLangkah((l) => l + 1)
  }

  const kirim = async () => {
    const e = cekLangkah(b, 3)
    setError(e)
    if (Object.keys(e).length) return
    const estimasi = ringkasPilihan(p, hitungEstimasi(p)).estimasi
    const final = { ...b, estimasi: estimasi === '-' ? '' : estimasi }
    setBMentah(final)
    setGagal('')
    if (madu) return setStatus('selesai')
    if (supabaseAktif()) {
      setStatus('kirim')
      try {
        await kirimBrief(final)
      } catch {
        setGagal(pesanGagal())
      }
    }
    localStorage.removeItem(KUNCI)
    setStatus('selesai')
  }

  const unduh = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([briefKeTeks(b)], { type: 'text/plain' }))
    a.download = `brief-${b.usaha.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'atazilabs'}.txt`
    a.click()
  }

  if (status === 'selesai') {
    return (
      <div className='kaca rounded-3xl p-8 text-center sm:p-12'>
        <span className='mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-lime-400 to-lime-300 text-slate-950'>
          <Check className='size-7' strokeWidth={3} />
        </span>
        <h3 className='mt-6 text-2xl font-bold text-white'>Brief diterima, terima kasih {b.nama.split(' ')[0]}!</h3>
        <p className='mx-auto mt-3 max-w-md text-slate-400'>
          Kami pelajari dulu, lalu menghubungi kamu lewat WhatsApp dalam 1×24 jam hari kerja dengan pertanyaan lanjutan atau penawaran tertulis.
        </p>
        {gagal && <p className='mx-auto mt-4 max-w-md text-sm text-amber-300'>{gagal}</p>}
        <div className='mt-8 flex flex-wrap justify-center gap-3'>
          <TombolWA pesan={`Halo AtaziLabs, saya baru mengisi brief di website.\n\n${briefKeTeks(b)}`}>
            <MessageCircle className='size-4' /> Kirim juga via WhatsApp
          </TombolWA>
          <button type='button' onClick={unduh} className='inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/10'>
            <Download className='size-4' /> Simpan salinan
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className='kaca rounded-3xl p-6 sm:p-10'>
      <ol className='mb-10 grid grid-cols-4 gap-2' aria-label='Langkah brief'>
        {LANGKAH.map((l, i) => (
          <li key={l}>
            <div className={`h-1 rounded-full transition ${i <= langkah ? 'bg-lime-300' : 'bg-white/10'}`} />
            <p className={`mt-2 text-xs ${i === langkah ? 'font-semibold text-white' : 'text-slate-500'}`}>
              <span className='hidden sm:inline'>{i + 1}. </span>
              {l}
            </p>
          </li>
        ))}
      </ol>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (langkah < 3) lanjut()
          else void kirim()
        }}
        noValidate
      >
        <input tabIndex={-1} autoComplete='off' value={madu} onChange={(e) => setMadu(e.target.value)} className='hidden' aria-hidden name='situs' />

        {langkah === 0 && (
          <div className='grid gap-5 sm:grid-cols-2'>
            <Kolom label='Nama kamu' error={error.nama}>
              <input className={masukan} value={b.nama} onChange={(e) => setB({ nama: e.target.value })} autoComplete='name' />
            </Kolom>
            <Kolom label='Nama usaha' error={error.usaha}>
              <input className={masukan} value={b.usaha} onChange={(e) => setB({ usaha: e.target.value })} autoComplete='organization' />
            </Kolom>
            <Kolom label='Jenis usaha' hint='mis. barbershop, frozen food, klinik gigi'>
              <input className={masukan} value={b.jenis_usaha} onChange={(e) => setB({ jenis_usaha: e.target.value })} />
            </Kolom>
            <Kolom label='Kota'>
              <input className={masukan} value={b.kota} onChange={(e) => setB({ kota: e.target.value })} autoComplete='address-level2' />
            </Kolom>
            <Kolom label='Nomor WhatsApp' error={error.wa} hint='Hanya untuk menghubungi kamu soal brief ini.' className='sm:col-span-2'>
              <input className={masukan} value={b.wa} onChange={(e) => setB({ wa: e.target.value })} inputMode='tel' autoComplete='tel' placeholder='0812xxxxxxx' />
            </Kolom>
          </div>
        )}

        {langkah === 1 && (
          <div className='grid gap-6'>
            <Kolom label='Solusi yang paling mendekati (boleh lebih dari satu)'>
              <div className='flex flex-wrap gap-2'>
                {[...data.solusi.map((s) => s.nama), 'Belum yakin, butuh saran'].map((n) => {
                  const aktif = b.solusi.includes(n)
                  return (
                    <button
                      key={n}
                      type='button'
                      aria-pressed={aktif}
                      onClick={() => toggle('solusi', n)}
                      className={`rounded-full border px-3.5 py-2 text-sm transition ${aktif ? 'border-lime-300 bg-lime-300/10 text-white' : 'border-white/10 text-slate-400 hover:border-white/25'}`}
                    >
                      {n}
                    </button>
                  )
                })}
              </div>
            </Kolom>
            <Kolom label='Ceritakan masalahnya' error={error.masalah} hint='Apa yang sekarang paling makan waktu? Dikerjakan pakai apa?'>
              <textarea
                className={`${masukan} min-h-28`}
                value={b.masalah}
                onChange={(e) => setB({ masalah: e.target.value })}
                placeholder='Contoh: tiap malam saya rekap 30–40 order dari WA ke Excel, sering ada yang kelewat.'
              />
            </Kolom>
            <Kolom label='Siapa yang akan memakai sistemnya?'>
              <input className={masukan} value={b.pengguna} onChange={(e) => setB({ pengguna: e.target.value })} placeholder='Contoh: saya + 2 admin, pelanggan lewat WA' />
            </Kolom>
          </div>
        )}

        {langkah === 2 && (
          <div className='grid gap-6'>
            <Kolom label='Bahan yang sudah ada'>
              <div className='flex flex-wrap gap-2'>
                {BAHAN.map((n) => {
                  const aktif = b.bahan.includes(n)
                  return (
                    <button
                      key={n}
                      type='button'
                      aria-pressed={aktif}
                      onClick={() => toggle('bahan', n)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition ${aktif ? 'border-lime-300 bg-lime-300/10 text-white' : 'border-white/10 text-slate-400 hover:border-white/25'}`}
                    >
                      {aktif && <Check className='size-3.5 text-lime-300' />} {n}
                    </button>
                  )
                })}
              </div>
            </Kolom>
            <Kolom label='Website/akun yang kamu suka (opsional)' hint='Tempel link, dan tulis bagian apa yang disukai.'>
              <textarea className={`${masukan} min-h-24`} value={b.referensi} onChange={(e) => setB({ referensi: e.target.value })} />
            </Kolom>
          </div>
        )}

        {langkah === 3 && (
          <div className='grid gap-6'>
            <Kolom label='Kapan perlu jadi?'>
              <Pilihan opsi={TENGGAT} nilai={b.tenggat} onPilih={(v) => setB({ tenggat: v })} />
            </Kolom>
            <Kolom label='Kisaran anggaran' error={error.anggaran} hint='Membantu kami mengusulkan solusi yang pas, bukan untuk menaikkan harga.'>
              <Pilihan opsi={ANGGARAN} nilai={b.anggaran} onPilih={(v) => setB({ anggaran: v })} />
            </Kolom>
            <Kolom label='Catatan lain (opsional)'>
              <textarea className={`${masukan} min-h-20`} value={b.catatan} onChange={(e) => setB({ catatan: e.target.value })} />
            </Kolom>
            <p className='text-xs text-slate-500'>
              Dengan mengirim, kamu setuju data ini dipakai untuk menyiapkan penawaran, sesuai{' '}
              <a href='/privasi/' target='_blank' className='underline decoration-slate-600 underline-offset-2 hover:text-white'>
                kebijakan privasi
              </a>
              . Jangan menulis data pribadi pelanggan atau kata sandi di sini.
            </p>
          </div>
        )}

        <div className='mt-10 flex items-center justify-between gap-3'>
          {langkah > 0 ? (
            <button type='button' onClick={() => setLangkah((l) => l - 1)} className='inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-slate-400 hover:text-white'>
              <ArrowLeft className='size-4' /> Kembali
            </button>
          ) : (
            <span className='text-xs text-slate-600'>Draf tersimpan otomatis di browser ini.</span>
          )}
          <button
            type='submit'
            disabled={status === 'kirim'}
            className='inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-lime-500/25 transition hover:brightness-110 disabled:opacity-60'
          >
            {langkah < 3 ? (
              <>
                Lanjut <ArrowRight className='size-4' />
              </>
            ) : status === 'kirim' ? (
              <>
                <Loader2 className='size-4 animate-spin' /> Mengirim…
              </>
            ) : (
              <>
                <Send className='size-4' /> Kirim brief
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

function Kolom({ label, hint, error, children, className = '' }: { label: string; hint?: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`grid gap-2 ${className}`}>
      <span className='text-sm font-semibold text-white'>{label}</span>
      {children}
      {error ? <span className='text-sm text-rose-300'>{error}</span> : hint ? <span className='text-xs text-slate-500'>{hint}</span> : null}
    </div>
  )
}

function Pilihan({ opsi, nilai, onPilih }: { opsi: string[]; nilai: string; onPilih: (v: string) => void }) {
  return (
    <div className='flex flex-wrap gap-2' role='radiogroup'>
      {opsi.map((o) => (
        <button
          key={o}
          type='button'
          role='radio'
          aria-checked={nilai === o}
          onClick={() => onPilih(o)}
          className={`rounded-full border px-3.5 py-2 text-sm transition ${nilai === o ? 'border-lime-300 bg-lime-300/10 text-white' : 'border-white/10 text-slate-400 hover:border-white/25'}`}
        >
          {o}
        </button>
      ))}
    </div>
  )
}
