import { useState, type ReactNode } from 'react'
import type { Pilihan } from './estimasi'
import { Ctx } from './pilihan-konteks'

const AWAL: Pilihan = { solusi: [], layanan: {}, tambahan: [], kilat: false, perawatan: null }

/** Pilihan kalkulator dipakai bersama: kartu solusi, kalkulator, dan form brief. */
export function PilihanProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Pilihan>(AWAL)
  const toggleSolusi = (id: string) =>
    setP((s) => {
      const ada = s.solusi?.includes(id)
      return { ...s, solusi: ada ? s.solusi!.filter((x) => x !== id) : [...(s.solusi ?? []), id] }
    })
  return <Ctx.Provider value={{ p, setP, toggleSolusi }}>{children}</Ctx.Provider>
}
