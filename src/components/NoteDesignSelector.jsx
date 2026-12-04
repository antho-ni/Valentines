import { NOTE_DESIGNS } from '../utils/data'

export default function NoteDesignSelector({ value, onChange, id }) {
  return (
    <section id={id} className="rounded-[26px] border border-violet-100/80 p-4 shadow-[0_14px_38px_rgba(124,58,237,.07)]">
      <div className="relative mb-3 flex items-end justify-between">
        <div>
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.22em] text-violet-400">Step two</p>
          <h3 className="font-title text-xl font-bold leading-none text-soft-ink dark:text-white">Pick stationery</h3>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white bg-white/80 text-xs font-bold text-violet-400 shadow-sm">2</span>
      </div>
      <div className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {NOTE_DESIGNS.map((d) => {
          const active = value === d.id
          return (
            <button
              key={d.id}
              type="button"
              title={d.name}
              aria-pressed={active}
              onClick={() => onChange(d.id)}
              className={`relative flex min-w-0 flex-col items-center justify-center gap-1 rounded-[16px] border px-1.5 py-2 text-center transition-all duration-300 cursor-pointer ${active
                ? 'border-violet-300/80 bg-white shadow-[0_9px_20px_rgba(124,58,237,.12)] -translate-y-0.5'
                : 'border-white/90 bg-white/55 hover:border-violet-200 hover:bg-white/90 hover:-translate-y-0.5'
              }`}
            >
              <div className={`relative h-9 w-7 flex-shrink-0 overflow-hidden rounded-[8px] border shadow-sm ${d.border} ${d.bg}`}>
                <div className="absolute left-1 right-1 top-2 h-px bg-white/80" />
                <div className="absolute left-1 right-1 top-4 h-px bg-white/70" />
                <div className="absolute left-1 right-1 top-6 h-px bg-white/60" />
                <span className={`absolute bottom-0.5 right-0.5 text-[7px] font-bold ${d.accent}`}>✦</span>
              </div>
              <span className="flex min-h-[2.2em] items-center justify-center text-[9px] font-bold leading-tight text-soft-ink">{d.name}</span>
              {active && <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-violet-400" />}
            </button>
          )
        })}
      </div>
    </section>
  )
}
