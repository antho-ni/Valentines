import { FLOWERS } from '../utils/data'

export default function FlowerSelector({ value, onChange, id }) {
  return (
    <section id={id} className="rounded-[26px] border border-pink-100/80 p-4 shadow-[0_14px_38px_rgba(190,24,93,.08)]">
      <div className="relative mb-3 flex items-end justify-between">
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.22em] text-pink-400">Step one</p>
          <h3 className="font-title text-xl font-bold leading-none text-soft-ink dark:text-white">Choose a flower</h3>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/80 text-xs font-bold text-pink-400 shadow-sm">1</span>
      </div>
      <div className="relative grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-6">
        {FLOWERS.map((f) => {
          const active = value === f.id
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(f.id)}
              className={`relative flex min-w-0 flex-col items-center gap-1 rounded-[18px] border px-1.5 py-2 transition-all duration-300 cursor-pointer ${active
                ? 'border-pink-300/80 bg-white shadow-[0_9px_20px_rgba(244,114,182,.18)] -translate-y-1'
                : 'border-white/90 bg-white/50 text-soft-ink/75 hover:border-pink-200 hover:bg-white/90 hover:-translate-y-0.5'
              }`}
            >
              <img src={f.image} alt={f.name} className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform ${active ? 'scale-110 bg-pink-50' : 'bg-white/70'}`} />
              <span className="max-w-full truncate text-[10px] font-bold text-soft-ink">{f.name}</span>
              {active && (
                <div className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-pink-400 text-[8px] text-white ring-2 ring-white">✓</div>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}
