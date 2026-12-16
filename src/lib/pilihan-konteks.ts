import { createContext, useContext } from 'react'
import type { Pilihan } from './estimasi'

export interface Konteks {
  p: Pilihan
  setP: React.Dispatch<React.SetStateAction<Pilihan>>
  /** Tambah/lepas satu paket solusi */
  toggleSolusi: (id: string) => void
}

export const Ctx = createContext<Konteks | null>(null)

export function usePilihan() {
  const c = useContext(Ctx)
  if (!c) throw new Error('usePilihan harus di dalam PilihanProvider')
  return c
}
