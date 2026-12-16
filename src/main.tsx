import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import { Root } from './Root'

const el = document.getElementById('root')!
const aplikasi = (
  <StrictMode>
    <Root path={window.location.pathname} />
  </StrictMode>
)

// Halaman hasil prerender sudah berisi HTML → cukup "dihidupkan". Saat pengembangan (npm run dev) masih kosong → render biasa.
if (el.hasChildNodes()) hydrateRoot(el, aplikasi)
else createRoot(el).render(aplikasi)
