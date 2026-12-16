import { useEffect, useState, useSyncExternalStore } from 'react'
import { Bot, CheckCheck } from 'lucide-react'

type Pesan = { dari: 'pelanggan' | 'bot' | 'jam'; teks: string; jeda: number }

const SKENARIO: Pesan[] = [
  { dari: 'pelanggan', teks: 'Kak, pesan nugget ayam 2 pack + sosis 1 ya 🙏', jeda: 900 },
  { dari: 'bot', teks: 'Siap kak! Pesanan dicatat ✅\n#ORD-128 · 3 item · Rp86.000\nDikirim besok jam 9 pagi.', jeda: 1800 },
  { dari: 'pelanggan', teks: 'Bisa bayar transfer?', jeda: 1400 },
  { dari: 'bot', teks: 'Bisa kak, ini rekeningnya. Kirim bukti di sini ya, nanti langsung dicek 👌', jeda: 1700 },
  { dari: 'jam', teks: '21.00 · laporan otomatis ke pemilik', jeda: 1300 },
  { dari: 'bot', teks: '📊 Rekap hari ini\n23 order · Rp2.140.000\n⚠️ Stok sosis tinggal 4', jeda: 1800 },
]

const KUERI = '(prefers-reduced-motion: reduce)'
const langganan = (ubah: () => void) => {
  const mq = window.matchMedia(KUERI)
  mq.addEventListener('change', ubah)
  return () => mq.removeEventListener('change', ubah)
}

/** Mockup chat WhatsApp yang berjalan sendiri: menunjukkan bot mencatat order & mengirim rekap. */
export function ChatDemo() {
  // Pengguna yang memilih "kurangi gerakan" langsung melihat semua pesan. Di server dianggap false (aman untuk prerender).
  const kurangiGerak = useSyncExternalStore(langganan, () => window.matchMedia(KUERI).matches, () => false)
  const [jalan, setJalan] = useState(0)
  const tampil = kurangiGerak ? SKENARIO.length : jalan

  useEffect(() => {
    if (kurangiGerak) return
    const berikut = jalan < SKENARIO.length ? SKENARIO[jalan].jeda : 4500
    const t = setTimeout(() => setJalan((n) => (n >= SKENARIO.length ? 0 : n + 1)), berikut)
    return () => clearTimeout(t)
  }, [jalan, kurangiGerak])

  const mengetik = tampil < SKENARIO.length && SKENARIO[tampil].dari === 'bot'

  return (
    <div className='relative mx-auto w-full max-w-sm'>
      <div className='absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-lime-500/30 via-lime-300/20 to-lime-900/30 blur-3xl anim-denyut' aria-hidden />
      <div className='anim-melayang relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0b141a] shadow-2xl shadow-black/60'>
        <div className='flex items-center gap-3 border-b border-white/5 bg-[#1f2c34] px-4 py-3'>
          <span className='grid size-9 place-items-center rounded-full bg-gradient-to-br from-lime-400 to-lime-300 text-slate-950'>
            <Bot className='size-5' />
          </span>
          <div className='leading-tight'>
            <p className='text-sm font-semibold text-white'>Toko Frozen (contoh)</p>
            <p className='text-xs text-lime-300'>{mengetik ? 'bot sedang mengetik…' : 'online · dibalas otomatis'}</p>
          </div>
        </div>

        <div className='flex h-[23rem] flex-col justify-end gap-2 px-3 py-4' aria-live='polite'>
          {SKENARIO.slice(0, tampil).map((p, i) =>
            p.dari === 'jam' ? (
              <p key={i} className='anim-pesan mx-auto my-1 rounded-full bg-white/5 px-3 py-1 text-[11px] text-slate-400'>
                {p.teks}
              </p>
            ) : (
              <div
                key={i}
                className={`anim-pesan max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-[13px] leading-snug ${
                  p.dari === 'pelanggan' ? 'self-end rounded-br-sm bg-[#005c4b] text-white' : 'self-start rounded-bl-sm bg-[#1f2c34] text-slate-100'
                }`}
              >
                {p.teks}
                {p.dari === 'pelanggan' && <CheckCheck className='ml-1 inline size-3.5 text-sky-300' />}
              </div>
            ),
          )}
          {mengetik && (
            <div className='anim-titik flex w-fit gap-1 self-start rounded-2xl rounded-bl-sm bg-[#1f2c34] px-3 py-3'>
              <span className='size-1.5 rounded-full bg-slate-300' />
              <span className='size-1.5 rounded-full bg-slate-300' />
              <span className='size-1.5 rounded-full bg-slate-300' />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
