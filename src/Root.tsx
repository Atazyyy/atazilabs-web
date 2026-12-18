import App from './App'
import data from './data/layanan.json'
import { HalamanCaraKerja } from './pages/CaraKerja'
import { HalamanSolusi } from './pages/Solusi'

/** Pemilih halaman sederhana: /cara-kerja/, /solusi/<id>/, selain itu beranda. */
export function Root({ path }: { path: string }) {
  if (/^\/cara-kerja\/?$/.test(path)) return <HalamanCaraKerja />
  const m = path.match(/^\/solusi\/([^/]+)\/?$/)
  if (m && data.solusi.some((s) => s.id === m[1])) return <HalamanSolusi id={m[1]} />
  return <App />
}
