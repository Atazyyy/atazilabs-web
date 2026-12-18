// Isi halaman /cara-kerja/: 7 langkah dari sudut pandang klien.
// Sumber aturan: playbook internal "Alur Pelanggan 7 Fase" (SOP, SPK, UAT, BAST, perawatan).
// Dipakai halaman dan JSON-LD supaya isinya selalu sama.

export interface Langkah {
  judul: string
  ringkas: string
  kamu: string[]
  kami: string[]
  pegang: string
}

export const LANGKAH_LENGKAP: Langkah[] = [
  {
    judul: 'Lihat-lihat dan coba demo',
    ringkas: 'Kenali dulu solusinya tanpa perlu ngobrol dengan siapa pun.',
    kamu: ['Coba demo yang bisa diklik', 'Hitung perkiraan biaya di kalkulator', 'Isi brief 5 menit atau chat WhatsApp'],
    kami: ['Membalas paling lambat 1×24 jam hari kerja'],
    pegang: 'Perkiraan biaya dari kalkulator',
  },
  {
    judul: 'Konsultasi gratis 30 menit',
    ringkas: 'Kami cari tahu kerjaan mana yang paling makan waktu dan apakah memang bisa dibantu.',
    kamu: ['Ceritakan cara kerja sekarang dan apa yang paling merepotkan'],
    kami: ['Bertanya soal alur, pemakai, target, waktu, dan anggaran', 'Bilang terus terang kalau kebutuhanmu bukan bidang kami'],
    pegang: 'Gambaran solusi yang cocok, tanpa kewajiban',
  },
  {
    judul: 'Rancang lingkup',
    ringkas: 'Sebelum ada harga final, semua yang akan dibuat ditulis dulu.',
    kamu: ['Untuk paket yang sudah ada: cukup konfirmasi kebutuhan', 'Untuk sistem besar atau kebutuhan yang masih kabur: ikut sesi Discovery'],
    kami: ['Menuliskan apa yang dibuat, yang tidak termasuk, dan kapan dianggap selesai', 'Discovery Rp500 rb–1 jt: alur baru, daftar fitur berprioritas, estimasi biaya'],
    pegang: 'Lingkup tertulis. Dokumen Discovery tetap milikmu walau tidak lanjut, dan biayanya dipotong dari harga proyek kalau lanjut',
  },
  {
    judul: 'Penawaran dan kesepakatan',
    ringkas: 'Harga, durasi, dan aturan main disepakati tertulis sebelum kerja dimulai.',
    kamu: ['Pilih bayar sekali (50% di awal, 50% saat serah terima) atau Langganan 12 bulan', 'Setujui penawaran secara tertulis'],
    kami: ['Mengirim penawaran PDF paling lambat 2 hari setelah konsultasi', 'Proyek Rp5 jt ke atas atau Langganan: Surat Perjanjian Kerja', 'Mulai bekerja setelah DP diterima'],
    pegang: 'Penawaran resmi, invoice, dan kuitansi DP',
  },
  {
    judul: 'Pengerjaan',
    ringkas: 'Kamu selalu tahu sudah sampai mana, dan tidak ada tagihan kejutan.',
    kamu: ['Kirim bahan sesuai daftar (logo, foto, data)', 'Undang kami ke akun usaha, tanpa memberi kata sandi'],
    kami: ['Mengirim daftar bahan di hari pertama', 'Kabar progres tiap 2–3 hari', 'Versi uji secepatnya supaya kamu bisa ikut mengoreksi', 'Permintaan baru di luar lingkup dihitung dulu biaya dan waktunya, baru dikerjakan setelah kamu setuju'],
    pegang: 'Tautan versi uji dan catatan setiap perubahan',
  },
  {
    judul: 'Uji sendiri dan serah terima',
    ringkas: 'Proyek baru selesai setelah kamu sendiri yang mencoba dan menyatakan cocok.',
    kamu: ['Coba 5–10 skenario di daftar uji dalam 3 hari kerja', 'Tandatangani berita acara serah terima, lalu lunasi'],
    kami: ['Memperbaiki temuan dalam lingkup tanpa biaya', 'Menyerahkan akses penuh, panduan pemakaian, dan daftar akun beserta biayanya'],
    pegang: 'Berita acara serah terima, panduan pemakaian, semua akun atas nama usahamu',
  },
  {
    judul: 'Garansi dan perawatan',
    ringkas: 'Setelah serah terima, kami tidak menghilang.',
    kamu: ['Pakai sistemnya, laporkan kalau ada yang janggal', 'Kalau mau, pilih paket perawatan bulanan'],
    kami: ['Garansi perbaikan 14 hari sejak serah terima', 'Menanyakan kabar di hari ke-30 dan ke-90'],
    pegang: 'Garansi tertulis dan standar waktu respons kalau berlangganan perawatan',
  },
]

export const JANJI = [
  { judul: 'Semuanya tertulis', isi: 'Lingkup, harga, revisi, dan perubahan selalu hitam di atas putih. Tidak ada janji lisan.' },
  { judul: 'Tanpa tagihan kejutan', isi: 'Permintaan di luar lingkup dihitung dan disetujui dulu. Revisi 2 putaran sudah termasuk harga.' },
  { judul: 'Akun atas nama kamu', isi: 'Kami cukup diundang dan tidak pernah meminta kata sandi. Setelah lunas, semuanya sepenuhnya milikmu.' },
  { judul: 'Data pelangganmu dijaga', isi: 'Hanya dipakai untuk menjalankan sistem yang disepakati, tidak untuk konten atau keperluan lain.' },
  { judul: 'Satu jalur, kabar rutin', isi: 'Satu chat untuk satu proyek, kabar progres tiap 2–3 hari, dan setiap pesan ditutup dengan langkah berikutnya.' },
  { judul: 'Jujur soal batas', isi: 'Kalau kebutuhanmu lebih cocok dikerjakan pihak lain, kami bilang di awal, bukan di tengah jalan.' },
]

/** Waktu respons perawatan, disepakati 18 Des 2026. Urutan sama dengan data.perawatan (Basic, Standar, Pro). */
export const RESPONS_PERAWATAN = [
  { respons: '1×24 jam hari kerja', mati: 'Ditangani hari itu juga (hari kerja)' },
  { respons: '1×24 jam hari kerja', mati: 'Ditangani hari itu juga (hari kerja)' },
  { respons: '12 jam', mati: 'Ditangani hari itu juga, termasuk akhir pekan' },
]

export const FAQ_CARA_KERJA = [
  {
    t: 'Kalau di tengah jalan saya ingin menambah fitur?',
    j: 'Boleh. Kami tuliskan dulu tambahan biaya dan waktunya, lalu dikerjakan setelah kamu setuju. Perubahan sangat kecil kadang kami bantu tanpa biaya, dan itu selalu kami sebutkan.',
  },
  {
    t: 'Bagaimana kalau hasilnya tidak sesuai?',
    j: 'Kamu mencoba versi uji sejak awal, jadi koreksi bisa dilakukan sebelum terlambat. Revisi 2 putaran sudah termasuk, dan kesalahan pada fitur yang disepakati diperbaiki tanpa biaya.',
  },
  {
    t: 'Kalau saya telat mengirim bahan?',
    j: 'Bagian yang tidak bergantung pada bahan tetap kami kerjakan. Jadwal selesai bergeser sesuai lamanya bahan menyusul, dan itu kami kabarkan tertulis.',
  },
  {
    t: 'Kenapa ada Discovery berbayar?',
    j: 'Untuk sistem besar, menebak harga tanpa rancangan sering berakhir salah hitung di kedua pihak. Discovery menghasilkan dokumen lingkup yang tetap milikmu, dan biayanya dipotong dari harga proyek kalau kamu lanjut. Untuk paket yang sudah ada di website, tidak perlu Discovery.',
  },
  {
    t: 'Kalau saya tidak sempat mengisi daftar uji?',
    j: 'Kamu punya 3 hari kerja. Kalau lewat tanpa kabar, atau sistem sudah dipakai sehari-hari, pekerjaan dianggap diterima. Garansi 14 hari tetap berlaku sesudahnya.',
  },
  {
    t: 'Setelah selesai, sistemnya milik siapa?',
    j: 'Milikmu setelah lunas. Akun-akun sudah atas nama usahamu sejak awal, dan kamu menerima panduan pemakaian serta daftar biaya layanan pihak ketiga.',
  },
  {
    t: 'Bagaimana kalau saya ingin membatalkan?',
    j: 'Bisa, dengan pemberitahuan tertulis. DP tidak dikembalikan kalau pekerjaan sudah dimulai, dan pekerjaan yang sudah jadi tetap diserahkan kepadamu.',
  },
]
