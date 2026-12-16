import { useMemo, useState } from 'react'
import data from '../data/layanan.json'
import { hitungEstimasi, rupiah, rupiahSingkat, tambahanTersedia, type Pilihan } from '../lib/estimasi'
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
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-8">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">1 · Pilih layanan</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {data.layanan.map((l) => {
              const aktif = !!p.layanan[l.kode]
              const perUnit = 'perUnit' in l ? l.perUnit : undefined
              return (
                <div
                  key={l.kode}
                  className={`rounded-2xl border p-4 transition ${aktif ? 'border-teal-600 bg-teal-50' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={aktif}
                      onChange={() => toggleLayanan(l.kode)}
                      className="mt-1 size-4 accent-teal-600"
                    />
                    <span>
                      <span className="block font-semibold text-slate-900">
                        {l.ikon} {l.nama}
                      </span>
                      <span className="text-sm text-slate-500">
                        {l.max ? `${rupiahSingkat(l.min)} – ${rupiahSingkat(l.max)}${perUnit ? ` / ${perUnit}` : ''}` : `mulai ${rupiahSingkat(l.min)}`}
                      </span>
                    </span>
                  </label>
                  {aktif && perUnit && (
                    <div className="mt-3 flex items-center gap-3 pl-7 text-sm">
                      <span className="text-slate-600">Jumlah {perUnit}:</span>
                      <button type="button" onClick={() => ubahJumlah(l.kode, -1)} className="size-7 rounded-full border border-slate-300 hover:border-teal-600" aria-label={`Kurangi ${perUnit}`}>
                        −
                      </button>
                      <span className="w-4 text-center font-semibold">{p.layanan[l.kode]}</span>
                      <button type="button" onClick={() => ubahJumlah(l.kode, 1)} className="size-7 rounded-full border border-slate-300 hover:border-teal-600" aria-label={`Tambah ${perUnit}`}>
                        +
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">2 · Tambahan (opsional)</legend>
          <div className="space-y-2">
            {data.tambahan.map((t) => {
              const tersedia = tambahanTersedia(t, kodeDipilih)
              return (
                <label
                  key={t.kode}
                  className={`flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 ${tersedia ? 'cursor-pointer' : 'cursor-not-allowed opacity-50'}`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      disabled={!tersedia}
                      checked={tersedia && p.tambahan.includes(t.kode)}
                      onChange={() => toggleTambahan(t.kode)}
                      className="size-4 accent-teal-600"
                    />
                    <span className="text-slate-800">
                      {t.nama}
                      {!tersedia && <span className="block text-xs text-slate-500">khusus landing page / web app</span>}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-slate-500">
                    +{t.min === t.max ? rupiahSingkat(t.min) : `${rupiahSingkat(t.min)} – ${rupiahSingkat(t.max)}`}
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>

        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
          <input
            type="checkbox"
            checked={p.kilat}
            onChange={() => setP((s) => ({ ...s, kilat: !s.kilat }))}
            className="size-4 accent-amber-600"
          />
          <span className="text-slate-800">
            ⚡ Butuh cepat <span className="text-sm text-slate-500">(dikerjakan lebih dulu, +25%)</span>
          </span>
        </label>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-xl" aria-live="polite">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-300">Estimasi kamu</p>

          {hasil.jenis === 'kosong' && (
            <p className="mt-4 text-slate-300">Centang minimal satu layanan untuk melihat kisaran harga.</p>
          )}

          {hasil.jenis === 'konsultasi' && (
            <>
              <p className="mt-4 text-2xl font-bold">Perlu konsultasi</p>
              <p className="mt-2 text-slate-300">Web app custom mulai {rupiah(hasil.mulaiDari)}. Harga pasti dibahas setelah kami paham kebutuhanmu.</p>
            </>
          )}

          {hasil.jenis === 'kisaran' && (
            <>
              <p className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                {rupiah(hasil.min)}
                <span className="block text-lg font-medium text-slate-400">sampai</span>
                {rupiah(hasil.max)}
              </p>
              <p className="mt-4 text-slate-300">
                ⏱️ Perkiraan {hasil.hariMin}–{hasil.hariMax} hari kerja
              </p>
              <ul className="mt-3 space-y-1 text-sm text-slate-400">
                {hasil.diskonMultiLayanan && <li>✓ Sudah termasuk diskon 10% (2 layanan atau lebih)</li>}
                {hasil.kilat && <li>✓ Sudah termasuk biaya prioritas +25%</li>}
                <li>Biaya pihak ketiga (langganan tools, API) dibayar terpisah.</li>
              </ul>
            </>
          )}

          <TombolWA pesan={pesan} className="mt-6 w-full">
            Konsultasi gratis via WhatsApp
          </TombolWA>
          <p className="mt-3 text-center text-xs text-slate-500">Ini kisaran, bukan harga final. Harga pasti setelah konsultasi.</p>
        </div>
      </aside>
    </div>
  )
}
