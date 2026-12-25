import type Hls from 'hls.js/light'
import { useRef, useState } from 'react'

type Versi = { src: string; sampul: string }
type Film = { nama: string; lebar: Versi; tegak: Versi }

/** Memutar film HLS di layar penuh gelap. Tidak ada byte video yang diunduh sebelum tombolnya ditekan. */
export function useFilm(film: Film) {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const hls = useRef<Hls | null>(null)
  const [tegak, setTegak] = useState(false)
  const [gagal, setGagal] = useState(false)

  const pakaiHls = async (v: HTMLVideoElement, src: string) => {
    const { default: Pemutar } = await import('hls.js/light')
    if (!dialog.current?.open) return // keburu ditutup
    if (!Pemutar.isSupported()) return setGagal(true)
    // Internet kencang langsung mulai 1080p; selain itu mulai 720p supaya tidak tersendat, lalu naik sendiri.
    const mbps = (navigator as Navigator & { connection?: { downlink?: number } }).connection?.downlink ?? 5
    // Ketajaman dibatasi seukuran layar; di HP cukup 2 piksel per titik, supaya kuota tidak habis untuk yang tak terlihat.
    const h = new Pemutar({ capLevelToPlayerSize: true, maxDevicePixelRatio: 2, abrEwmaDefaultEstimate: Math.max(mbps, 4) * 1e6 })
    hls.current = h
    h.on(Pemutar.Events.ERROR, (_, e) => {
      if (e.fatal) setGagal(true)
    })
    h.loadSource(src)
    h.attachMedia(v)
    v.play().catch(() => {}) // ditolak browser: tombol putarnya tetap ada
  }

  const putar = () => {
    const v = video.current
    if (!v || !dialog.current) return
    const berdiri = window.innerHeight > window.innerWidth
    const versi = berdiri ? film.tegak : film.lebar
    setTegak(berdiri)
    setGagal(false)
    dialog.current.showModal()
    v.poster = versi.sampul
    const lewatHls = () => pakaiHls(v, versi.src).catch(() => setGagal(true))
    // Safari memutar HLS sendiri, dan play() di sana harus langsung di dalam ketukan supaya boleh bersuara.
    if (/^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent) || !('MediaSource' in window)) {
      v.onerror = () => {
        v.onerror = null
        lewatHls()
      }
      v.src = versi.src
      v.play().catch(() => {})
    } else lewatHls()
  }

  const beres = () => {
    hls.current?.destroy()
    hls.current = null
    const v = video.current
    if (!v) return
    v.onerror = null
    v.pause()
    v.removeAttribute('src')
    v.load()
  }

  return { nama: film.nama, dialog, video, tegak, gagal, putar, beres }
}
