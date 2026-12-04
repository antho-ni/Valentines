export default function MessageCard({ id, noteDesignId, recipient, message, sender, setRecipient, setMessage, setSender, onGenerate }) {
  const design = {
    vintage: { bg: 'bg-[#f5ecd5]', text: 'text-[#5c4a4a]', border: 'border-[#d9c3a3]' },
    pressed: { bg: 'bg-[#fdf2f8]', text: 'text-[#9d174d]', border: 'border-[#f2a9d9]' },
    gingham: { bg: 'bg-[#fce7f3]', text: 'text-[#6b21a8]', border: 'border-[#e9d5ff]' },
    starry: { bg: 'bg-[#eef2ff]', text: 'text-[#4338ca]', border: 'border-[#c7bdfe]' },
    classic: { bg: 'bg-[#f3e9df]', text: 'text-[#5c4a4a]', border: 'border-[#e2d8cf]' },
  }[noteDesignId] || { bg: 'bg-[#f3e9df]', text: 'text-[#5c4a4a]', border: 'border-[#e2d8cf]' }

  return (
    <section id={id} className="builder-panel builder-note rounded-[24px] p-4 border border-white/80 bg-white/65 backdrop-blur-md shadow-[0_12px_35px_rgba(92,74,74,.07)] flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-title text-xl font-bold text-soft-ink">Write your note</h3>
          <p className="text-[11px] text-[#9c8d96]">Make it perfectly personal</p>
        </div>
        <span className="text-[10px] rounded-full bg-rose-50 px-2.5 py-1 font-bold uppercase tracking-wider text-rose-400">03</span>
      </div>

      {/* Inner stationery card */}
      <div className={`paper-grain relative rounded-[22px] p-6 shadow-[0_16px_35px_rgba(92,74,74,.11)] border min-h-[240px] flex flex-col ${design.bg} ${design.border} group`}>
        <div className="flex items-baseline gap-1 mb-5">
          <span className="text-sm font-semibold italic text-soft-ink/60">Dear</span>
          <input
            type="text"
            className="bg-transparent border-b border-[#cbd5e1]/50 focus:border-petal focus:ring-0 outline-none px-1 py-0.5 text-sm font-medium text-soft-ink w-32 transition-all placeholder-[#9ca3af]/40"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="Valentine"
            maxLength="30"
          />
        </div>

        <textarea
          className={`note-input mb-5 ${design.text === 'text-[#5c4a4a]' ? 'text-[#7a6a6a]' : design.text} h-24 resize-none`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your notes here..."
          rows={4}
        />

        <div className="mt-auto pt-4 border-t border-white/40 flex items-end justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-xs font-medium italic text-[#9ca3af]">Sincerely yours,</span>
            <input
              type="text"
              className="bg-transparent border-b border-[#cbd5e1]/50 focus:border-petal focus:ring-0 outline-none px-1 py-0.5 text-sm font-medium text-soft-ink w-24 transition-all placeholder-[#9ca3af]/40"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="Your Name"
              maxLength="30"
            />
          </div>
          <div className="text-[10px] text-[#9ca3af] uppercase tracking-wider font-medium mt-1">stationery · {Object.values({...design}).length} theme</div>
        </div>
      </div>

      <button
        type="button"
        onClick={onGenerate}
        className="btn-whimsical w-full mt-2"
        disabled={!recipient.trim() || !message.trim() || !sender.trim()}
      >
        <span>Generate link</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
      </button>
    </section>
  )
}
