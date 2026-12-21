// Paket domain & hosting yang diurus AtaziLabs (disetujui 21 Des 2026). Aturan lengkap: SOP 08 di playbook.
// Paket yang berjalan di VPS sengaja belum ditampilkan sampai servernya siap.

export const PAKET_HOSTING = [
  {
    nama: 'Hemat',
    harga: 'Rp450 rb',
    satuan: '/tahun',
    untuk: 'Company profile, landing page, dan katalog',
    isi: ['Domain .com atau .id', 'Hosting Cloudflare Pages', 'Perpanjangan dan pemantauan kami urus'],
  },
  {
    nama: 'Bisnis',
    harga: 'Rp1 jt',
    satuan: '/tahun',
    untuk: 'Website WordPress atau yang butuh cPanel',
    isi: ['Domain .com atau .id', 'Akun hosting sendiri dengan cPanel', 'Tidak dicampur dengan klien kami yang lain', 'Perpanjangan dan pemantauan kami urus'],
  },
  {
    nama: 'Migrasi',
    harga: 'Rp300–750 rb',
    satuan: ' sekali bayar',
    untuk: 'Sudah punya hosting sendiri dan ingin pindah',
    isi: ['Backup sebelum dipindahkan', 'File, database, dan domain diarahkan', 'Dicek dulu sebelum hosting lama dimatikan'],
  },
]

/** Paket Hemat per tahun menurut akhiran domainnya. */
export const HARGA_DOMAIN = [
  { akhiran: '.my.id', harga: 'Rp250 rb' },
  { akhiran: '.com / .id', harga: 'Rp450 rb' },
  { akhiran: '.xyz / .co.id', harga: 'Rp550 rb' },
]
