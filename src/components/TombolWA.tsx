import type { ReactNode } from 'react'
import { linkWhatsApp } from '../config'

interface Props {
  pesan: string
  children: ReactNode
  varian?: 'utama' | 'garis' | 'terang'
  className?: string
}

const GAYA = {
  utama: 'bg-teal-600 text-white hover:bg-teal-700',
  garis: 'border border-slate-300 text-slate-800 hover:border-teal-600 hover:text-teal-700',
  terang: 'bg-white text-teal-700 hover:bg-teal-50',
}

export function TombolWA({ pesan, children, varian = 'utama', className = '' }: Props) {
  const href = linkWhatsApp(pesan)
  const gaya = GAYA[varian]
  const dasar = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition ${gaya} ${className}`

  if (!href) {
    return (
      <span className={`${dasar} cursor-not-allowed opacity-60`} title="Nomor WhatsApp belum diisi di src/config.ts">
        {children}
      </span>
    )
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={dasar}>
      {children}
    </a>
  )
}
