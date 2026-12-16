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
        <span className='text-emerald-300'>Sisa anggaran: Rp1,2 jt</span>
      </div>
    </div>
  )
}

export function MockAtaziSpace() {
  const kolom = [
    { judul: 'Lead', warna: 'bg-sky-400', isi: 3 },
    { judul: 'Survey', warna: 'bg-amber-400', isi: 2 },
    { judul: 'Dikerjakan', warna: 'bg-emerald-400', isi: 3 },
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
        <div className='h-full w-[62%] rounded-full bg-gradient-to-r from-emerald-400 to-amber-200' />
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
        <span className='rounded bg-emerald-400/15 px-1.5 py-0.5 text-emerald-300'>42/42 tes ✓</span>
      </div>
      <div className='flex h-20 items-end gap-1.5'>
        {batang.map((t, i) => (
          <div key={i} className='flex-1 rounded-t bg-gradient-to-t from-emerald-500/40 to-green-200/90' style={{ height: `${t}%` }} />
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
