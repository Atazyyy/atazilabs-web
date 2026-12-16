import App from './App'
import data from './data/layanan.json'
import { HalamanSolusi } from './pages/Solusi'

/** Pemilih halaman sederhana: /solusi/<id>/ → halaman solusi, selain itu beranda. */
export function Root({ path }: { path: string }) {
  const m = path.match(/^\/solusi\/([^/]+)\/?$/)
  if (m && data.solusi.some((s) => s.id === m[1])) return <HalamanSolusi id={m[1]} />
  return <App />
}
