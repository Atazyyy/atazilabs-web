import { useMemo, useState } from 'react'
import { Check, Clock, MessageCircle, Minus, Plus, Zap } from 'lucide-react'
import data from '../data/layanan.json'
import { hitungEstimasi, rupiah, rupiahSingkat, tambahanTersedia, type Pilihan } from '../lib/estimasi'
import { IKON_LAYANAN } from './ikon'
import { TombolWA } from './TombolWA'

const awal: Pilihan = { layanan: {}, tambahan: [], kilat: false }

export function Kalkulator() {
  const [p, setP] = useState<Pilihan>(awal)
  const hasil = useMemo(() => hitungEstimasi(p), [p])
  const kodeDipilih = Object.keys(p.layanan).filter((k) => p.layanan[k] > 0)

  const toggleLayanan = (kode: string) =>
    setP((s) => {
      const layanan = { ...s.layanan }
      if (layanan[kode]) delete layanan[kode]
      else layanan[kode] = 1
      return { ...s, layanan }
    })

  const ubahJumlah = (kode: string, beda: number) =>
    setP((s) => ({ ...s, layanan: { ...s.layanan, [kode]: Math.min(10, Math.max(1, (s.layanan[kode] ?? 1) + beda)) } }))

  const toggleTambahan = (kode: string) =>
    setP((s) => ({
      ...s,
      tambahan: s.tambahan.includes(kode) ? s.tambahan.filter((k) => k !== kode) : [...s.tambahan, kode],
    }))

  const pesan = useMemo(() => {
    const namaLayanan = data.layanan
      .filter((l) => kodeDipilih.includes(l.kode))
      .map((l) => (p.layanan[l.kode] > 1 ? `${l.nama} (${p.layanan[l.kode]} ${'perUnit' in l ? l.perUnit : ''})` : l.nama))
    const namaTambahan = data.tambahan
      .filter((t) => p.tambahan.includes(t.kode) && tambahanTersedia(t, kodeDipilih))
      .map((t) => t.nama)
    const estimasi =
      hasil.jenis === 'kisaran'
        ? `${rupiah(hasil.min)} – ${rupiah(hasil.max)}`
        : hasil.jenis === 'konsultasi'
          ? `perlu konsultasi (mulai ${rupiah(hasil.mulaiDari)})`
          : '-'
    return [
      'Halo AtaziLabs, saya mau konsultasi.',
      `Layanan: ${namaLayanan.join(', ') || '-'}`,
      `Tambahan: ${namaTambahan.join(', ') || '-'}`,
      p.kilat ? 'Butuh cepat: ya' : null,
      `Estimasi di website: ${estimasi}`,
      'Usaha saya: (isi di sini)',
    ]
      .filter(Boolean)
      .join('\n')
  }, [p, hasil, kodeDipilih])

  return (
    <div className='grid gap-8 lg:grid-cols-[1.45fr_1fr]'>
      <div className='space-y-8'>
        <fieldset>
          <legend className='mb-3 text-xs font-semibold tracking-[0.18em] text-teal-300 uppercase'>1 · Pilih layanan</legend>
          <div className='grid gap-3 sm:grid-cols-2'>
            {data.layanan.map((l) => {
              const aktif = !!p.layanan[l.kode]
              const perUnit = 'perUnit' in l ? l.perUnit : undefined
              const Ikon = IKON_LAYANAN[l.kode]
              return (
                <div
                  key={l.kode}
                  className={`rounded-2xl p-4 transition duration-200 ${aktif ? 'bingkai-glow shadow-lg shadow-teal-500/10' : 'kaca hover:border-white/20'}`}
                >
                  <label className='flex cursor-pointer items-start gap-3'>
                    <input type='checkbox' checked={aktif} onChange={() => toggleLayanan(l.kode)} className='peer sr-only' />
                    <span
                      className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-teal-300 ${aktif ? 'border-teal-300 bg-teal-300 text-slate-950' : 'border-white/25'}`}
                      aria-hidden
                    >
                      {aktif && <Check className='size-3.5' strokeWidth={3} />}
                    </span>
                    <span className='flex-1'>
                      <span className='flex items-center gap-2 font-semibold text-white'>
                        {Ikon && <Ikon className='size-4 text-teal-300' />} {l.nama}
                      </span>
                      <span className='text-sm text-slate-400'>
                        {l.max ? `${rupiahSingkat(l.min)} – ${rupiahSingkat(l.max)}${perUnit ? ` / ${perUnit}` : ''}` : `mulai ${rupiahSingkat(l.min)}`}
                      </span>
                    </span>
                  </label>
                  {aktif && perUnit && (
                    <div className='mt-3 flex items-center gap-3 pl-8 text-sm'>
                      <span className='text-slate-400'>Jumlah {perUnit}:</span>
                      <button type='button' onClick={() => ubahJumlah(l.kode, -1)} className='grid size-7 place-items-center rounded-full border border-white/15 hover:border-teal-300' aria-label={`Kurangi ${perUnit}`}>
                        <Minus className='size-3.5' />
                      </button>
                      <span className='w-4 text-center font-semibold text-white'>{p.layanan[l.kode]}</span>
                      <button type='button' onClick={() => ubahJumlah(l.kode, 1)} className='grid size-7 place-items-center rounded-full border border-white/15 hover:border-teal-300' aria-label={`Tambah ${perUnit}`}>
                        <Plus className='size-3.5' />
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className='mb-3 text-xs font-semibold tracking-[0.18em] text-teal-300 uppercase'>2 · Tambahan (opsional)</legend>
          <div className='space-y-2'>
            {data.tambahan.map((t) => {
              const tersedia = tambahanTersedia(t, kodeDipilih)
              const aktif = tersedia && p.tambahan.includes(t.kode)
              return (
                <label
                  key={t.kode}
                  className={`kaca flex items-center justify-between gap-3 rounded-xl px-4 py-3 transition ${aktif ? 'border-teal-300/50 bg-teal-400/5' : ''} ${tersedia ? 'cursor-pointer hover:border-white/20' : 'cursor-not-allowed opacity-40'}`}
                >
                  <span className='flex items-center gap-3'>
                    <input type='checkbox' disabled={!tersedia} checked={aktif} onChange={() => toggleTambahan(t.kode)} className='size-4 accent-teal-400' />
                    <span className='text-slate-200'>
                      {t.nama}
                      {!tersedia && <span className='block text-xs text-slate-500'>khusus landing page / web app</span>}
                    </span>
                  </span>
                  <span className='shrink-0 text-sm text-slate-400'>
                    +{t.min === t.max ? rupiahSingkat(t.min) : `${rupiahSingkat(t.min)} – ${rupiahSingkat(t.max)}`}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <label
          className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition ${p.kilat ? 'border-amber-300/60 bg-amber-400/10' : 'border-amber-300/20 bg-amber-400/5 hover:border-amber-300/40'}`}
        >
          <input type='checkbox' checked={p.kilat} onChange={() => setP((s) => ({ ...s, kilat: !s.kilat }))} className='size-4 accent-amber-400' />
          <Zap className='size-4 text-amber-300' />
          <span className='text-slate-200'>
            Butuh cepat <span className='text-sm text-slate-400'>(dikerjakan lebih dulu, +25%)</span>
          </span>
        </label>
      </div>

      <aside className='lg:sticky lg:top-24 lg:self-start'>
        <div className='relative'>
          <div className='absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-teal-400/40 via-cyan-400/20 to-violet-500/40 blur-xl' aria-hidden />
          <div className='bingkai-glow relative rounded-3xl p-6' aria-live='polite'>
            <p className='text-xs font-semibold tracking-[0.18em] text-teal-300 uppercase'>Estimasi kamu</p>

            {hasil.jenis === 'kosong' && <p className='mt-4 text-slate-400'>Centang minimal satu layanan untuk melihat kisaran harga.</p>}

            {hasil.jenis === 'konsultasi' && (
              <>
                <p className='mt-4 text-2xl font-bold text-white'>Perlu konsultasi</p>
                <p className='mt-2 text-slate-400'>Web app custom mulai {rupiah(hasil.mulaiDari)}. Harga pasti dibahas setelah kami paham kebutuhanmu.</p>
              </>
            )}

            {hasil.jenis === 'kisaran' && (
              <>
                <p className='mt-4 text-3xl leading-tight font-extrabold text-white sm:text-4xl'>
                  <span className='teks-gradasi'>{rupiah(hasil.min)}</span>
                  <span className='block text-base font-medium text-slate-500'>sampai</span>
                  <span className='teks-gradasi'>{rupiah(hasil.max)}</span>
                </p>
                <p className='mt-4 flex items-center gap-2 text-slate-300'>
                  <Clock className='size-4 text-teal-300' /> Perkiraan {hasil.hariMin}–{hasil.hariMax} hari kerja
                </p>
                <ul className='mt-3 space-y-1 text-sm text-slate-400'>
                  {hasil.diskonMultiLayanan && <li>✓ Sudah termasuk diskon 10% (2 layanan atau lebih)</li>}
                  {hasil.kilat && <li>✓ Sudah termasuk biaya prioritas +25%</li>}
                  <li>Biaya pihak ketiga (langganan tools, API) dibayar terpisah.</li>
                </ul>
              </>
            )}

            <TombolWA pesan={pesan} className='mt-6 w-full'>
              <MessageCircle className='size-4' /> Konsultasi gratis via WhatsApp
            </TombolWA>
            <p className='mt-3 text-center text-xs text-slate-500'>Ini kisaran, bukan harga final. Harga pasti setelah konsultasi.</p>
          </div>
        </div>
      </aside>
    </div>
  )
}
