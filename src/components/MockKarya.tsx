// Ilustrasi kecil per contoh karya (pengganti screenshot sampai video demo siap).

export function MockCaku() {
  return (
    <div className='flex h-full flex-col justify-center gap-2 p-4 text-[11px]'>
      <div className='ml-auto w-28 rounded-lg rounded-br-sm bg-[#005c4b] p-2 text-white'>
        <div className='mb-1 h-12 rounded bg-white/90 p-1.5 text-[8px] leading-tight text-slate-700'>
          STRUK BELANJA
          <br />
          Susu 2x ...... 36.000
          <br />
          Roti ............ 9.600
        </div>
        📷 foto struk
      </div>
      <div className='w-44 rounded-lg rounded-bl-sm bg-[#1f2c34] p-2 text-slate-100'>
        ✅ Tercatat: <b>Rp45.600</b>
        <br />
        Kategori: Belanja harian
        <br />
        <span className='text-lime-300'>Sisa anggaran: Rp1,2 jt</span>
      </div>
    </div>
  )
}

export function MockAtaziSpace() {
  const kolom = [
    { judul: 'Lead', warna: 'bg-sky-400', isi: 3 },
    { judul: 'Survey', warna: 'bg-amber-400', isi: 2 },
    { judul: 'Dikerjakan', warna: 'bg-lime-400', isi: 3 },
  ]
  return (
    <div className='grid h-full grid-cols-3 gap-2 p-4'>
      {kolom.map((k) => (
        <div key={k.judul} className='rounded-lg bg-white/5 p-1.5'>
          <p className='mb-1.5 flex items-center gap-1 text-[10px] font-semibold text-slate-300'>
            <span className={`size-1.5 rounded-full ${k.warna}`} /> {k.judul}
          </p>
          {Array.from({ length: k.isi }).map((_, i) => (
            <div key={i} className='mb-1.5 rounded bg-white/10 p-1.5'>
              <div className='h-1.5 w-4/5 rounded bg-white/30' />
              <div className='mt-1 h-1 w-1/2 rounded bg-white/15' />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export function MockPromptCraft() {
  return (
    <div className='flex h-full flex-col justify-center gap-3 p-4'>
      <div className='flex items-center justify-between text-[11px] text-slate-300'>
        <span>Pelajaran 7 · Few-shot prompting</span>
        <span className='text-amber-300'>🔥 5 hari</span>
      </div>
      <div className='h-2 overflow-hidden rounded-full bg-white/10'>
        <div className='h-full w-[62%] rounded-full bg-gradient-to-r from-lime-400 to-amber-200' />
      </div>
      <div className='grid grid-cols-3 gap-2 text-center text-[10px] text-slate-300'>
        <div className='rounded-lg bg-white/5 p-2'>
          <b className='block text-sm text-white'>1.240</b>XP
        </div>
        <div className='rounded-lg bg-white/5 p-2'>
          <b className='block text-sm text-white'>8/12</b>Lencana
        </div>
        <div className='rounded-lg bg-white/5 p-2'>
          <b className='block text-sm text-white'>94%</b>Kuis
        </div>
      </div>
    </div>
  )
}

export function MockTanamanies() {
  const batang = [38, 52, 44, 70, 61, 86, 74]
  return (
    <div className='flex h-full flex-col justify-center gap-3 p-4'>
      <div className='flex items-center justify-between text-[11px] text-slate-300'>
        <span>Penjualan 3 outlet · Apr–Sep</span>
        <span className='rounded bg-lime-400/15 px-1.5 py-0.5 text-lime-300'>42/42 tes ✓</span>
      </div>
      <div className='flex h-20 items-end gap-1.5'>
        {batang.map((t, i) => (
          <div key={i} className='flex-1 rounded-t bg-gradient-to-t from-lime-500/40 to-lime-100/90' style={{ height: `${t}%` }} />
        ))}
      </div>
      <div className='grid grid-cols-3 gap-2 text-center text-[10px] text-slate-300'>
        <div className='rounded-lg bg-white/5 p-1.5'>
          <b className='block text-xs text-white'>139.832</b>baris
        </div>
        <div className='rounded-lg bg-white/5 p-1.5'>
          <b className='block text-xs text-white'>479</b>duplikat
        </div>
        <div className='rounded-lg bg-white/5 p-1.5'>
          <b className='block text-xs text-white'>4 tools</b>MCP
        </div>
      </div>
    </div>
  )
}

/** Contoh kedai kopi di Terawang, dibulatkan ke juta: satu garis = Rp1 juta, jadi semuanya 85 garis. */
const ARUS = [
  { nama: 'Bahan', n: 30, x: 92, warna: '#5cc4ff' },
  { nama: 'Gaji', n: 17, x: 160, warna: '#ffc24b' },
  { nama: 'Sewa', n: 12, x: 222, warna: '#ff9d5c' },
  { nama: 'Lainnya', n: 8, x: 276, warna: '#9aa8a0' },
  { nama: 'Cicilan', n: 4, x: 332, warna: '#b69cff' },
  { nama: 'Pribadi', n: 8, x: 382, warna: '#ff7d93' },
  { nama: 'Tersisa', n: 6, x: null, warna: '#c6f432' },
]

/** Tiap garis datang sejajar dari kiri, lalu berbelok turun di cabangnya. Yang tersisa terus sampai tepi kanan. */
const JALUR_ARUS = ARUS.map((c, k) => {
  const bawah = ARUS.slice(k).reduce((t, a) => t + a.n, 0) - 1
  const d = Array.from({ length: c.n }, (_, j) => {
    const i = bawah - j
    const y = 8 + i * 1.5
    const kusut = (y + 8 * Math.sin(i * 2.4)).toFixed(1)
    const masuk = `M-6 ${kusut}C18 ${kusut} 26 ${y} 58 ${y}`
    if (c.x === null) return `${masuk}H530`
    const r = 8 + j * 1.5
    const u = c.x + (j + 0.5) * 1.5
    return `${masuk}H${u - r}A${r} ${r} 0 0 1 ${u} ${y + r}V166`
  }).join('')
  return { ...c, d }
})

export function MockTerawang() {
  return (
    <div className='flex h-full flex-col gap-2 pt-4'>
      <div className='flex items-baseline justify-between px-4 text-sm font-semibold'>
        <span className='text-white'>Rp85 jt masuk</span>
        <span className='text-lime-300'>Rp6 jt tersisa</span>
      </div>
      <svg viewBox='0 0 520 196' preserveAspectRatio='xMinYMin slice' className='min-h-0 w-full flex-1' role='img' aria-label='Omzet Rp85 juta digambar sebagai garis yang terpisah ke tiap pengeluaran, tersisa Rp6 juta'>
        {JALUR_ARUS.map((c) => (
          <g key={c.nama}>
            <path d={c.d} fill='none' stroke={c.warna} strokeWidth={0.95} />
            {c.x !== null && (
              <text x={c.x} y={180} fontSize={11} fill='#cfd8d3'>
                {c.nama}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}
