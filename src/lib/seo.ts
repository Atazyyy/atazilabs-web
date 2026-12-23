// Judul, deskripsi, gambar pratinjau, dan data terstruktur (JSON-LD) per halaman.
// Dipakai skrip prerender saat build untuk mengisi <head> tiap halaman statis.
import data from '../data/layanan.json'
import { rupiahSingkat } from './estimasi'
import { FAQ_CARA_KERJA, LANGKAH_LENGKAP } from './cara-kerja'
import { faqSolusi, namaKategori } from './solusi'

/** Alamat website. Ganti kalau domain berbeda (mis. sebelum domain dibeli: https://atazilabs.vercel.app). */
export const SITUS = 'https://labs.atazi.xyz'

export interface Meta {
  title: string
  description: string
  path: string
  og: string
  jsonLd: object[]
}

const PENYEDIA = {
  '@type': 'ProfessionalService',
  '@id': `${SITUS}/#bisnis`,
  name: 'AtaziLabs',
  url: `${SITUS}/`,
  description: 'Studio otomasi & software di Bandung: bot WhatsApp/Telegram, chatbot AI, dashboard, dan web app untuk UMKM.',
  areaServed: [
    { '@type': 'City', name: 'Bandung' },
    { '@type': 'Country', name: 'Indonesia' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Bandung', addressRegion: 'Jawa Barat', addressCountry: 'ID' },
  founder: { '@type': 'Person', name: 'Agni Miftah Fauzi', url: 'https://atazi.xyz' },
  priceRange: 'Rp500.000 - Rp10.000.000',
}

export function semuaRute(): string[] {
  return ['/', '/cara-kerja/', ...data.solusi.map((s) => `/solusi/${s.id}/`), '/privasi/']
}

const potong = (t: string, n = 158) => (t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…`)

function metaCaraKerja(): Meta {
  const url = `${SITUS}/cara-kerja/`
  return {
    path: '/cara-kerja/',
    title: 'Cara Kerja AtaziLabs: 7 Langkah dari Konsultasi sampai Perawatan',
    description: potong(
      'Alur pesan sistem di AtaziLabs Bandung: konsultasi gratis, lingkup tertulis, DP 50%, versi uji, uji sendiri, serah terima, garansi 14 hari, dan perawatan bulanan.',
    ),
    og: `${SITUS}/og/cara-kerja.png`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: 'Cara memesan sistem otomasi atau web app di AtaziLabs',
        description: 'Tujuh langkah dari konsultasi pertama sampai sistem berjalan dan dirawat.',
        url,
        step: LANGKAH_LENGKAP.map((l, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: l.judul,
          text: `${l.ringkas} ${l.kami.join('. ')}.`,
          url: `${url}#langkah-${i + 1}`,
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_CARA_KERJA.map((f) => ({ '@type': 'Question', name: f.t, acceptedAnswer: { '@type': 'Answer', text: f.j } })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITUS}/` },
          { '@type': 'ListItem', position: 2, name: 'Cara kerja', item: url },
        ],
      },
    ],
  }
}

function metaPrivasi(): Meta {
  const url = `${SITUS}/privasi/`
  return {
    path: '/privasi/',
    title: 'Kebijakan Privasi | AtaziLabs',
    description: potong(
      'Data apa yang dikumpulkan AtaziLabs lewat website dan form brief, untuk apa, di mana disimpan, berapa lama, dan cara meminta salinan atau penghapusan data.',
    ),
    og: `${SITUS}/og/beranda.png`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Kebijakan Privasi AtaziLabs',
        url,
        inLanguage: 'id-ID',
        publisher: { '@id': `${SITUS}/#bisnis`, '@type': 'ProfessionalService', name: 'AtaziLabs', url: `${SITUS}/` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITUS}/` },
          { '@type': 'ListItem', position: 2, name: 'Kebijakan privasi', item: url },
        ],
      },
    ],
  }
}

export function metaUntuk(path: string): Meta {
  if (/^\/cara-kerja\/?$/.test(path)) return metaCaraKerja()
  if (/^\/privasi\/?$/.test(path)) return metaPrivasi()
  const m = path.match(/^\/solusi\/([^/]+)\/?$/)
  const s = m ? data.solusi.find((x) => x.id === m[1]) : undefined
  if (!s) {
    return {
      path: '/',
      title: 'AtaziLabs · Jasa Bot WhatsApp, Otomasi & Web App untuk UMKM di Bandung',
      description:
        'Studio otomasi & software di Bandung: bot WhatsApp/Telegram, booking online, CRM, dashboard penjualan, dan web app untuk UMKM. Coba 31 demo, hitung estimasi harga, isi brief 5 menit.',
      og: `${SITUS}/og/beranda.png`,
      jsonLd: [
        { '@context': 'https://schema.org', ...PENYEDIA, knowsAbout: ['Bot WhatsApp', 'Otomasi n8n', 'Notion', 'Chatbot AI', 'Web app', 'Dashboard penjualan'] },
        { '@context': 'https://schema.org', '@type': 'WebSite', name: 'AtaziLabs', url: `${SITUS}/` },
      ],
    }
  }
  const url = `${SITUS}/solusi/${s.id}/`
  const faq = faqSolusi(s)
  return {
    path: `/solusi/${s.id}/`,
    title: `${s.kata} | AtaziLabs Bandung`,
    description: potong(`${s.kata} di Bandung. Mulai ${rupiahSingkat(s.min)}, ${s.hariMin}–${s.hariMax} hari kerja. ${s.intro}`),
    og: `${SITUS}/og/${s.id}.png`,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.kata,
        serviceType: s.nama,
        description: s.intro,
        url,
        provider: { '@id': `${SITUS}/#bisnis`, '@type': 'ProfessionalService', name: 'AtaziLabs', url: `${SITUS}/` },
        areaServed: PENYEDIA.areaServed,
        offers: { '@type': 'AggregateOffer', priceCurrency: 'IDR', lowPrice: s.min, highPrice: s.max },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.t, acceptedAnswer: { '@type': 'Answer', text: f.j } })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Beranda', item: `${SITUS}/` },
          { '@type': 'ListItem', position: 2, name: namaKategori(s.kategori), item: `${SITUS}/#solusi` },
          { '@type': 'ListItem', position: 3, name: s.nama, item: url },
        ],
      },
    ],
  }
}
