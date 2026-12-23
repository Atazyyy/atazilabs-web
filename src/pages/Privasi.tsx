import type { ReactNode } from 'react'
import { ChevronRight, Mail, MessageCircle, ShieldCheck } from 'lucide-react'
import { KONTAK, linkWhatsApp, PESAN_UMUM, waTampil } from '../config'
import { Kerangka } from '../components/Kerangka'
import { Muncul } from '../components/Muncul'

/** Tanggal berlaku. Perbarui setiap kali isi kebijakan berubah. */
export const BERLAKU_PRIVASI = '23 Desember 2026'

function Butir({ isi }: { isi: ReactNode[] }) {
  return (
    <ul className='mt-3 space-y-2'>
      {isi.map((x, i) => (
        <li key={i} className='flex gap-2.5'>
          <span className='mt-2.5 size-1.5 shrink-0 rounded-full bg-lime-300/70' aria-hidden />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  )
}

function Bagian({ id, judul, children }: { id: string; judul: string; children: ReactNode }) {
  return (
    <Muncul>
      <section id={id} className='kaca scroll-mt-24 rounded-2xl p-6 sm:p-8'>
        <h2 className='text-xl font-bold tracking-tight text-white sm:text-2xl'>{judul}</h2>
        <div className='mt-3 space-y-3 leading-relaxed text-slate-300'>{children}</div>
      </section>
    </Muncul>
  )
}

export function HalamanPrivasi() {
  const wa = linkWhatsApp(PESAN_UMUM)
  return (
    <Kerangka adaBrief={false}>
      <section className='mx-auto max-w-3xl px-5 pt-10 pb-12 lg:pt-14'>
        <nav aria-label='Breadcrumb' className='mb-8 flex flex-wrap items-center gap-1.5 text-sm text-slate-500'>
          <a href='/' className='hover:text-white'>Beranda</a>
          <ChevronRight className='size-3.5' />
          <span className='text-slate-300'>Kebijakan privasi</span>
        </nav>
        <Muncul>
          <h1 className='text-4xl leading-[1.08] font-extrabold tracking-tight text-balance text-white sm:text-5xl'>Kebijakan Privasi</h1>
          <p className='mt-3 text-sm text-slate-500'>Berlaku sejak {BERLAKU_PRIVASI}</p>
          <div className='mt-8 flex gap-3 rounded-2xl border border-lime-300/20 bg-lime-300/[0.06] p-5'>
            <ShieldCheck className='mt-0.5 size-5 shrink-0 text-lime-300' />
            <p className='text-slate-200'>
              Ringkasnya: data yang kamu kirim hanya dipakai untuk melayanimu, tidak dijual, tidak dimasukkan ke layanan AI, dan bisa kamu minta hapus kapan saja.
            </p>
          </div>
        </Muncul>
      </section>

      <div className='mx-auto max-w-3xl space-y-4 px-5 pb-24'>
        <Bagian id='siapa' judul='Siapa kami'>
          <p>
            AtaziLabs adalah studio otomasi dan software di Bandung yang dikelola oleh Agni Miftah Fauzi. Dalam kebijakan ini, “kami” berarti AtaziLabs, dan “kamu”
            berarti pengunjung website atau calon klien.
          </p>
          <p>
            Kebijakan ini menjelaskan data apa yang kami kumpulkan lewat labs.atazi.xyz, untuk apa, di mana disimpan, dan apa hakmu, sesuai Undang-Undang Nomor 27 Tahun
            2022 tentang Pelindungan Data Pribadi.
          </p>
        </Bagian>

        <Bagian id='data' judul='Data yang kami kumpulkan'>
          <Butir
            isi={[
              'Isi form brief: nama, nama dan jenis usaha, kota, nomor WhatsApp, kebutuhan atau masalah yang kamu ceritakan, siapa yang akan memakai sistem, bahan yang sudah ada, referensi, tenggat, kisaran anggaran, catatan, dan estimasi dari kalkulator.',
              'Isi percakapan kalau kamu menghubungi kami lewat WhatsApp atau email.',
              'Statistik kunjungan dari Cloudflare Web Analytics: halaman yang dibuka, asal kunjungan, negara, serta jenis perangkat dan browser. Statistik ini tanpa cookie dan tidak mengenali kamu sebagai orang per orang.',
              'Draf brief tersimpan di browser kamu sendiri selama kamu mengisi, supaya tidak hilang kalau halaman tertutup. Draf itu terhapus dari browser setelah brief dikirim.',
            ]}
          />
          <p>Kami tidak meminta kata sandi, token, atau kode OTP. Mohon juga tidak menulis data pribadi pelangganmu di form.</p>
        </Bagian>

        <Bagian id='pakai' judul='Untuk apa data dipakai'>
          <Butir
            isi={[
              'Mempelajari kebutuhanmu dan menyiapkan penawaran.',
              'Menghubungi kamu soal brief yang kamu kirim.',
              'Kalau kamu menjadi klien: menyusun perjanjian, invoice, kuitansi, berita acara serah terima, garansi, dan pengingat perpanjangan layanan.',
              'Memperbaiki isi website berdasarkan statistik kunjungan.',
            ]}
          />
          <p>
            Yang tidak kami lakukan: menjual datamu, memakainya untuk iklan, memasukkannya ke layanan AI, atau menjadikannya contoh karya tanpa izin tertulis darimu.
          </p>
        </Bagian>

        <Bagian id='simpan' judul='Di mana data disimpan dan siapa yang bisa melihat'>
          <p>Data brief dan data proyek hanya bisa dibuka oleh pengelola AtaziLabs lewat dashboard yang wajib login. Untuk menjalankan website, kami memakai penyedia berikut:</p>
          <Butir
            isi={[
              'Supabase: database tempat brief dan data proyek disimpan. Servernya berada di Uni Eropa, di luar Indonesia.',
              'Cloudflare: hosting website dan statistik kunjungan.',
              'WhatsApp (Meta): percakapan yang kamu mulai lewat tombol WhatsApp.',
              'Google Fonts: jenis huruf di website. Saat huruf dimuat, browsermu terhubung ke server Google.',
            ]}
          />
          <p>Masing-masing penyedia memproses data sebatas layanan yang mereka berikan kepada kami.</p>
        </Bagian>

        <Bagian id='lama' judul='Berapa lama data disimpan'>
          <Butir
            isi={[
              'Brief yang tidak berlanjut menjadi proyek: paling lama 12 bulan sejak kontak terakhir, lalu dihapus.',
              'Data proyek, invoice, dan kuitansi klien: selama kerja sama berjalan dan selama diwajibkan aturan perpajakan.',
              'Statistik kunjungan: hanya berupa rangkuman, tanpa identitas.',
            ]}
          />
        </Bagian>

        <Bagian id='hak' judul='Hakmu atas datamu'>
          <p>Sesuai UU Pelindungan Data Pribadi, kamu berhak:</p>
          <Butir
            isi={[
              'Meminta salinan data pribadimu yang kami simpan.',
              'Meminta data yang salah atau tidak lengkap diperbaiki.',
              'Meminta datamu dihapus, atau pemakaiannya dihentikan.',
              'Menarik persetujuan yang sudah kamu berikan.',
            ]}
          />
          <p>
            Kirim permintaan lewat kontak di bawah. Kami tanggapi paling lambat 3 × 24 jam sejak permintaan diterima. Supaya datamu tidak jatuh ke orang lain, kami bisa
            meminta konfirmasi dari nomor WhatsApp yang tertulis di brief.
          </p>
        </Bagian>

        <Bagian id='aman' judul='Cara kami menjaga data'>
          <Butir
            isi={[
              'Seluruh website memakai koneksi terenkripsi (HTTPS).',
              'Data di database hanya bisa dibaca akun pengelola. Pengunjung lain tidak bisa melihatnya.',
              'Kami tidak pernah meminta kata sandi akunmu. Kalau perlu akses ke sistemmu, kamu yang mengundang kami.',
              'Kalau terjadi kebocoran yang menyangkut datamu, kami memberi tahu kamu paling lambat 3 × 24 jam.',
            ]}
          />
        </Bagian>

        <Bagian id='ubah' judul='Perubahan kebijakan'>
          <p>Kalau kebijakan ini berubah, kami perbarui halaman ini beserta tanggal berlakunya di bagian atas.</p>
        </Bagian>

        <Bagian id='kontak' judul='Kontak'>
          <p>Pertanyaan atau permintaan soal datamu bisa dikirim ke:</p>
          <div className='flex flex-wrap gap-3 pt-1'>
            {wa && (
              <a href={wa} target='_blank' rel='noopener noreferrer' className='inline-flex items-center gap-2 rounded-full bg-lime-300 px-5 py-2.5 font-semibold text-slate-950 transition hover:brightness-110'>
                <MessageCircle className='size-4' /> WhatsApp {waTampil()}
              </a>
            )}
            {KONTAK.email && (
              <a href={`mailto:${KONTAK.email}`} className='inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-semibold text-white transition hover:border-lime-300/60 hover:bg-white/10'>
                <Mail className='size-4' /> {KONTAK.email}
              </a>
            )}
            {!wa && !KONTAK.email && (
              <a href={KONTAK.instagram} target='_blank' rel='noopener noreferrer' className='font-semibold text-lime-300 hover:text-lime-200'>
                DM Instagram @atazilabs
              </a>
            )}
          </div>
        </Bagian>
      </div>
    </Kerangka>
  )
}
