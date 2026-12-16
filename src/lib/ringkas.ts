import data from "../data/layanan.json";
import {
  hitungLangganan,
  kodeDasar,
  rupiah,
  tambahanTersedia,
  type HasilEstimasi,
  type Pilihan,
} from "./estimasi";

/** Ringkasan pilihan dalam kalimat (dipakai pesan WA & brief). */
export function ringkasPilihan(p: Pilihan, hasil: HasilEstimasi) {
  const solusi = data.solusi
    .filter((s) => p.solusi?.includes(s.id))
    .map((s) => s.nama);
  const layanan = data.layanan
    .filter((l) => (p.layanan[l.kode] ?? 0) > 0)
    .map((l) =>
      p.layanan[l.kode] > 1
        ? `${l.nama} (${p.layanan[l.kode]} ${"perUnit" in l ? l.perUnit : ""})`
        : l.nama,
    );
  const dasar = kodeDasar(p);
  const tambahan = data.tambahan
    .filter((t) => p.tambahan.includes(t.kode) && tambahanTersedia(t, dasar))
    .map((t) => t.nama);
  const langganan =
    hasil.jenis === "kisaran" && p.bayar === "langganan"
      ? hitungLangganan(hasil.min, hasil.max, p.perawatan)
      : null;
  const estimasi = langganan
    ? `langganan: setup ${rupiah(langganan.setupMin)} – ${rupiah(langganan.setupMax)} + ${rupiah(langganan.bulananMin)} – ${rupiah(langganan.bulananMax)}/bulan × ${langganan.bulan}`
    : hasil.jenis === "kisaran"
      ? `${rupiah(hasil.min)} – ${rupiah(hasil.max)} (${hasil.hariMin}–${hasil.hariMax} hari)`
      : hasil.jenis === "konsultasi"
        ? `perlu konsultasi (mulai ${rupiah(hasil.mulaiDari)})`
        : "-";
  return { solusi, layanan, tambahan, estimasi };
}
