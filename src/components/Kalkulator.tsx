import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Zap,
} from "lucide-react";
import data from "../data/layanan.json";
import {
  hitungEstimasi,
  hitungLangganan,
  kodeDasar,
  LANGGANAN,
  rupiah,
  rupiahSingkat,
  tambahanTersedia,
} from "../lib/estimasi";
import { gulirKe } from "../lib/gulir";
import { usePilihan } from "../lib/pilihan-konteks";
import { ringkasPilihan } from "../lib/ringkas";
import { IKON_LAYANAN } from "./ikon";
import { TombolWA } from "./TombolWA";

const BARIS =
  "text-xs font-semibold tracking-[0.18em] text-emerald-300 uppercase";

export function Kalkulator() {
  const { p, setP, toggleSolusi } = usePilihan();
  const [mode, setMode] = useState<"solusi" | "rakit">("solusi");
  const hasil = useMemo(() => hitungEstimasi(p), [p]);
  const dasar = kodeDasar(p);
  const r = ringkasPilihan(p, hasil);
  const adaPilihan = r.solusi.length + r.layanan.length > 0;

  const toggleLayanan = (kode: string) =>
    setP((s) => {
      const layanan = { ...s.layanan };
      if (layanan[kode]) delete layanan[kode];
      else layanan[kode] = 1;
      return { ...s, layanan };
    });
  const ubahJumlah = (kode: string, beda: number) =>
    setP((s) => ({
      ...s,
      layanan: {
        ...s.layanan,
        [kode]: Math.min(10, Math.max(1, (s.layanan[kode] ?? 1) + beda)),
      },
    }));
  const toggleTambahan = (kode: string) =>
    setP((s) => ({
      ...s,
      tambahan: s.tambahan.includes(kode)
        ? s.tambahan.filter((k) => k !== kode)
        : [...s.tambahan, kode],
    }));

  const pesanWA = [
    "Halo AtaziLabs, saya mau konsultasi.",
    r.solusi.length ? `Solusi: ${r.solusi.join(", ")}` : null,
    r.layanan.length ? `Layanan: ${r.layanan.join(", ")}` : null,
    r.tambahan.length ? `Tambahan: ${r.tambahan.join(", ")}` : null,
    p.kilat ? "Butuh cepat: ya" : null,
    p.perawatan ? `Perawatan: ${p.perawatan}` : null,
    `Estimasi di website: ${r.estimasi}`,
    "Usaha saya: (isi di sini)",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="grid gap-8 lg:grid-cols-[1.45fr_1fr]">
      <div className="space-y-9">
        <fieldset>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <legend className={BARIS}>1 · Pilih kebutuhan</legend>
            <div className="flex rounded-full border border-white/10 p-1 text-sm">
              {(["solusi", "rakit"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-full px-3.5 py-1.5 font-semibold transition ${mode === m ? "bg-white text-slate-950" : "text-slate-400 hover:text-white"}`}
                >
                  {m === "solusi" ? "Paket solusi" : "Rakit sendiri"}
                </button>
              ))}
            </div>
          </div>

          {mode === "solusi" ? (
            <div className="space-y-5">
              {data.kategori.map((k) => (
                <div key={k.id}>
                  <p className="mb-2 text-sm text-slate-500">{k.nama}</p>
                  <div className="flex flex-wrap gap-2">
                    {data.solusi
                      .filter((s) => s.kategori === k.id)
                      .map((s) => {
                        const aktif = p.solusi?.includes(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            aria-pressed={aktif}
                            onClick={() => toggleSolusi(s.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm transition ${
                              aktif
                                ? "border-emerald-300 bg-emerald-300/10 text-white"
                                : "border-white/10 text-slate-300 hover:border-white/25"
                            }`}
                          >
                            {aktif ? (
                              <Check className="size-3.5 text-emerald-300" />
                            ) : (
                              <Plus className="size-3.5 text-slate-500" />
                            )}
                            {s.nama}
                            <span className="text-slate-500">
                              · {rupiahSingkat(s.min)}+
                            </span>
                          </button>
                        );
                      })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {data.layanan.map((l) => {
                const aktif = !!p.layanan[l.kode];
                const perUnit = "perUnit" in l ? l.perUnit : undefined;
                const Ikon = IKON_LAYANAN[l.kode];
                return (
                  <div
                    key={l.kode}
                    className={`rounded-2xl p-4 transition ${aktif ? "bingkai-glow" : "kaca hover:border-white/20"}`}
                  >
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={aktif}
                        onChange={() => toggleLayanan(l.kode)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-300 ${aktif ? "border-emerald-300 bg-emerald-300 text-slate-950" : "border-white/25"}`}
                      >
                        {aktif && (
                          <Check className="size-3.5" strokeWidth={3} />
                        )}
                      </span>
                      <span className="flex-1">
                        <span className="flex items-center gap-2 font-semibold text-white">
                          {Ikon && <Ikon className="size-4 text-emerald-300" />}{" "}
                          {l.nama}
                        </span>
                        <span className="text-sm text-slate-400">
                          {l.max
                            ? `${rupiahSingkat(l.min)} – ${rupiahSingkat(l.max)}${perUnit ? ` / ${perUnit}` : ""}`
                            : `mulai ${rupiahSingkat(l.min)}`}
                        </span>
                      </span>
                    </label>
                    {aktif && perUnit && (
                      <div className="mt-3 flex items-center gap-3 pl-8 text-sm">
                        <span className="text-slate-400">
                          Jumlah {perUnit}:
                        </span>
                        <button
                          type="button"
                          onClick={() => ubahJumlah(l.kode, -1)}
                          className="grid size-7 place-items-center rounded-full border border-white/15 hover:border-emerald-300"
                          aria-label={`Kurangi ${perUnit}`}
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-4 text-center font-semibold text-white">
                          {p.layanan[l.kode]}
                        </span>
                        <button
                          type="button"
                          onClick={() => ubahJumlah(l.kode, 1)}
                          className="grid size-7 place-items-center rounded-full border border-white/15 hover:border-emerald-300"
                          aria-label={`Tambah ${perUnit}`}
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </fieldset>

        <fieldset>
          <legend className={`mb-3 ${BARIS}`}>2 · Tambahan (opsional)</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {data.tambahan.map((t) => {
              const tersedia = tambahanTersedia(t, dasar);
              const aktif = tersedia && p.tambahan.includes(t.kode);
              return (
                <label
                  key={t.kode}
                  className={`kaca flex items-start justify-between gap-3 rounded-xl px-4 py-3 transition ${aktif ? "border-emerald-300/50 bg-emerald-400/5" : ""} ${tersedia ? "cursor-pointer hover:border-white/20" : "cursor-not-allowed opacity-40"}`}
                >
                  <span className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      disabled={!tersedia}
                      checked={aktif}
                      onChange={() => toggleTambahan(t.kode)}
                      className="mt-1 size-4 accent-emerald-400"
                    />
                    <span className="text-sm text-slate-200">
                      {t.nama}
                      {!tersedia && (
                        <span className="block text-xs text-slate-500">
                          untuk website / web app
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">
                    +
                    {t.min === t.max
                      ? rupiahSingkat(t.min)
                      : `${rupiahSingkat(t.min)}–${rupiahSingkat(t.max)}`}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="space-y-3">
          <legend className={`mb-3 ${BARIS}`}>3 · Waktu & perawatan</legend>
          <label
            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition ${p.kilat ? "border-amber-300/60 bg-amber-400/10" : "border-amber-300/20 bg-amber-400/5 hover:border-amber-300/40"}`}
          >
            <input
              type="checkbox"
              checked={p.kilat}
              onChange={() => setP((s) => ({ ...s, kilat: !s.kilat }))}
              className="size-4 accent-amber-400"
            />
            <Zap className="size-4 text-amber-300" />
            <span className="text-slate-200">
              Butuh cepat{" "}
              <span className="text-sm text-slate-400">
                (dikerjakan lebih dulu, +25%)
              </span>
            </span>
          </label>
          <div
            className="flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Paket perawatan bulanan"
          >
            {[null, ...data.perawatan.map((x) => x.nama)].map((nama) => {
              const aktif = (p.perawatan ?? null) === nama;
              const harga = data.perawatan.find((x) => x.nama === nama)?.harga;
              return (
                <button
                  key={nama ?? "tanpa"}
                  type="button"
                  role="radio"
                  aria-checked={aktif}
                  onClick={() => setP((s) => ({ ...s, perawatan: nama }))}
                  className={`rounded-full border px-3.5 py-2 text-sm transition ${aktif ? "border-emerald-300 bg-emerald-300/10 text-white" : "border-white/10 text-slate-400 hover:border-white/25"}`}
                >
                  {nama
                    ? `Perawatan ${nama} · ${rupiahSingkat(harga!)}/bln`
                    : "Tanpa perawatan"}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="relative">
          <div
            className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-emerald-400/40 via-green-300/20 to-emerald-800/40 blur-xl"
            aria-hidden
          />
          <div
            className="bingkai-glow relative rounded-3xl p-6"
            aria-live="polite"
          >
            <div className="flex items-center justify-between">
              <p className={BARIS}>Estimasi kamu</p>
              {adaPilihan && (
                <button
                  type="button"
                  onClick={() =>
                    setP({
                      solusi: [],
                      layanan: {},
                      tambahan: [],
                      kilat: false,
                      perawatan: null,
                    })
                  }
                  className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-white"
                >
                  <RotateCcw className="size-3" /> Ulang
                </button>
              )}
            </div>

            {hasil.jenis === "kosong" && (
              <p className="mt-4 text-slate-400">
                Pilih minimal satu solusi atau layanan untuk melihat kisaran
                harga.
              </p>
            )}

            {hasil.jenis === "konsultasi" && (
              <>
                <p className="mt-4 text-2xl font-bold text-white">
                  Perlu konsultasi
                </p>
                <p className="mt-2 text-slate-400">
                  Web app custom mulai {rupiah(hasil.mulaiDari)}. Harga pasti
                  setelah kami paham kebutuhanmu.
                </p>
              </>
            )}

            {hasil.jenis === "kisaran" && (
              <>
                <div
                  className="mt-3 grid grid-cols-2 rounded-full border border-white/10 p-1 text-sm"
                  role="radiogroup"
                  aria-label="Cara bayar"
                >
                  {(["sekali", "langganan"] as const).map((m) => {
                    const aktif = (p.bayar ?? "sekali") === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        role="radio"
                        aria-checked={aktif}
                        onClick={() => setP((s) => ({ ...s, bayar: m }))}
                        className={`rounded-full px-3 py-1.5 font-semibold transition ${aktif ? "bg-white text-slate-950" : "text-slate-400 hover:text-white"}`}
                      >
                        {m === "sekali"
                          ? "Sekali bayar"
                          : `Langganan ${LANGGANAN.bulan} bln`}
                      </button>
                    );
                  })}
                </div>

                {(p.bayar ?? "sekali") === "sekali" ? (
                  <>
                    <p className="mt-4 text-sm text-slate-500">
                      Biaya pembuatan
                    </p>
                    <p className="mt-2 text-3xl leading-tight font-extrabold sm:text-4xl">
                      <span className="teks-gradasi">{rupiah(hasil.min)}</span>
                      <span className="block text-base font-medium text-slate-500">
                        sampai
                      </span>
                      <span className="teks-gradasi">{rupiah(hasil.max)}</span>
                    </p>
                  </>
                ) : (
                  (() => {
                    const l = hitungLangganan(
                      hasil.min,
                      hasil.max,
                      p.perawatan,
                    );
                    return (
                      <>
                        <p className="mt-4 text-sm text-slate-500">
                          Setup di awal
                        </p>
                        <p className="mt-1 text-2xl font-extrabold">
                          <span className="teks-gradasi">
                            {rupiah(l.setupMin)} – {rupiah(l.setupMax)}
                          </span>
                        </p>
                        <p className="mt-3 text-sm text-slate-500">
                          Lalu per bulan, {l.bulan} bulan
                        </p>
                        <p className="mt-1 text-2xl font-extrabold text-white">
                          {rupiah(l.bulananMin)} – {rupiah(l.bulananMax)}
                        </p>
                        <ul className="mt-2 space-y-0.5 text-xs text-slate-500">
                          <li>✓ Sudah termasuk perawatan {l.paket}</li>
                          <li>
                            ✓ Setelah {l.bulan} bulan, sistem sepenuhnya milikmu
                          </li>
                          <li>
                            Total {l.bulan} bulan {rupiahSingkat(l.totalMin)} –{" "}
                            {rupiahSingkat(l.totalMax)}
                          </li>
                        </ul>
                      </>
                    );
                  })()
                )}
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-300">
                  <Clock className="size-4 text-emerald-300" /> {hasil.hariMin}–
                  {hasil.hariMax} hari kerja
                  {(p.bayar ?? "sekali") === "sekali" && " · DP 50%"}
                </p>
                <ul className="mt-2 space-y-0.5 text-xs text-slate-500">
                  {hasil.diskonMultiLayanan && (
                    <li>✓ Termasuk diskon 10% (2 kebutuhan atau lebih)</li>
                  )}
                  {hasil.kilat && <li>✓ Termasuk biaya prioritas +25%</li>}
                </ul>

                {(() => {
                  // Saat langganan, perawatan sudah ada di cicilan bulanan → jangan dihitung dua kali.
                  const baris = hasil.rincianBulanan.filter(
                    (b) =>
                      (p.bayar ?? "sekali") === "sekali" ||
                      !b.nama.startsWith("Perawatan"),
                  );
                  const bMin = baris.reduce((a, b) => a + b.min, 0);
                  const bMax = baris.reduce((a, b) => a + b.max, 0);
                  return (
                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                      <div className="flex items-baseline justify-between">
                        <p className="text-sm font-semibold text-white">
                          {(p.bayar ?? "sekali") === "sekali"
                            ? "Biaya bulanan"
                            : "Biaya tools bulanan"}
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {bMax === 0
                            ? "Rp0"
                            : `${rupiahSingkat(bMin)} – ${rupiahSingkat(bMax)}`}
                        </p>
                      </div>
                      {baris.length > 0 ? (
                        <ul className="mt-2 space-y-1.5 text-xs text-slate-400">
                          {baris.map((b) => (
                            <li
                              key={b.nama}
                              className="flex justify-between gap-3"
                            >
                              <span>
                                {b.nama}
                                <span className="block text-slate-600">
                                  {b.ket}
                                </span>
                              </span>
                              <span className="shrink-0 text-slate-300">
                                {b.min === b.max
                                  ? rupiahSingkat(b.max)
                                  : `${rupiahSingkat(b.min)}–${rupiahSingkat(b.max)}`}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-xs text-slate-500">
                          Tidak ada biaya langganan wajib.
                        </p>
                      )}
                      <p className="mt-2 text-[11px] text-slate-600">
                        Biaya tools dibayar langsung oleh klien ke penyedianya.
                      </p>
                    </div>
                  );
                })()}
              </>
            )}

            <div className="mt-6 grid gap-2">
              <button
                type="button"
                onClick={() => gulirKe("brief")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-green-300 px-6 py-3 font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
              >
                Lanjut isi brief (5 menit) <ArrowRight className="size-4" />
              </button>
              <TombolWA pesan={pesanWA} varian="garis" className="w-full">
                <MessageCircle className="size-4" /> Tanya dulu via WhatsApp
              </TombolWA>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">
              Kisaran, bukan harga final. Harga pasti ada di penawaran tertulis.
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
