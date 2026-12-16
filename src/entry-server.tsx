/* oxlint-disable react/only-export-components -- file ini hanya dipakai saat build (prerender), tidak pernah di-hot-reload */
// Dipakai saat build (prerender): merender tiap halaman jadi HTML statis.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { Root } from './Root'

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <Root path={path} />
    </StrictMode>,
  )
}

export { metaUntuk, semuaRute, SITUS } from './lib/seo'
