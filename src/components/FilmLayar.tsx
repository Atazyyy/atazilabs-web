import { X } from 'lucide-react'
import type { useFilm } from '../lib/useFilm'

export function FilmLayar({ film }: { film: ReturnType<typeof useFilm> }) {
  const tutup = () => film.dialog.current?.close()
  return (
    <dialog
      ref={film.dialog}
      aria-label={film.nama}
      onClose={film.beres}
      onClick={(e) => e.target === e.currentTarget && tutup()}
      className='film m-0 size-full max-h-none max-w-none place-items-center bg-black/90 p-0 backdrop:bg-transparent open:grid'
    >
      <video
        ref={film.video}
        controls
        playsInline
        preload='none'
        className={`bg-black object-contain ${film.tegak ? 'aspect-[9/16] max-h-dvh max-w-full' : 'aspect-video w-[min(100%,calc(var(--tinggi)*16/9))] [--tinggi:calc(100dvh-7rem)] [@media(max-height:500px)]:[--tinggi:100dvh]'}`}
      />
      {film.gagal && (
        <p role='alert' className='absolute inset-x-6 bottom-24 mx-auto max-w-sm rounded-xl bg-slate-900 p-4 text-center text-white'>
          Filmnya belum bisa diputar. Periksa koneksi, tutup, lalu coba lagi.
        </p>
      )}
      <button
        type='button'
        onClick={tutup}
        aria-label='Tutup film'
        className='absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-black/60 text-white transition hover:bg-black'
      >
        <X className='size-5' />
      </button>
    </dialog>
  )
}
