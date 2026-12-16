import type { ReactNode } from 'react'
import { linkWhatsApp } from '../config'

interface Props {
  pesan: string
  children: ReactNode
  varian?: 'utama' | 'garis' | 'terang'
  className?: string
}

const GAYA = {
  utama:
    'bg-gradient-to-r from-teal-400 to-cyan-400 text-slate-950 shadow-lg shadow-teal-500/25 hover:shadow-teal-400/40 hover:brightness-110',
  garis: 'border border-white/15 bg-white/5 text-white hover:border-teal-300/60 hover:bg-white/10',
  terang: 'bg-white text-slate-950 hover:bg-teal-50',
}

export function TombolWA({ pesan, children, varian = 'utama', className = '' }: Props) {
  const href = linkWhatsApp(pesan)
  const dasar = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition duration-200 ${GAYA[varian]} ${className}`

  if (!href) {
    return (
      <span className={`${dasar} cursor-not-allowed opacity-60`} title='Nomor WhatsApp belum diisi di src/config.ts'>
        {children}
      </span>
    )
  }
  return (
    <a href={href} target='_blank' rel='noopener noreferrer' className={dasar}>
      {children}
    </a>
  )
}
