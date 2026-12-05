import { useState, useCallback, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import FlowerPreview from './FlowerPreview'
import FlowerSelector from './FlowerSelector'
import NoteDesignSelector from './NoteDesignSelector'
import MessageCard from './MessageCard'
import ThemeToggle from './ThemeToggle'
import { FLOWERS, NOTE_DESIGNS } from '../utils/data'

export default function Builder({ theme, onToggleTheme }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [flowerId, setFlowerId] = useState(FLOWERS[0].id)
  const [noteDesignId, setNoteDesignId] = useState(NOTE_DESIGNS[0].id)
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')
  const [sender, setSender] = useState('')
  const [saving, setSaving] = useState(false)
  const [link, setLink] = useState(null)

  useEffect(() => {
    const targetId = location.hash.slice(1)
    if (!targetId) return
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [location.hash])

  const handleGenerate = useCallback(async () => {
    if (!recipient.trim() || !message.trim() || !sender.trim()) return

    setSaving(true)
    try {
      const { data, error } = await supabase
        .from('flower_notes')
        .insert([
          {
            flower_type: flowerId,
            note_design: noteDesignId,
            recipient_name: recipient.trim(),
            message: message.trim(),
            sender_name: sender.trim(),
          },
        ])
        .select('id')
        .single()

      if (error) throw error

      const code = data.id
      setLink(`${window.location.origin}/view/${code}`)
    } catch (err) {
      console.error(err)
      alert('Failed to save note. Please check your Supabase configuration.')
    } finally {
      setSaving(false)
    }
  }, [flowerId, noteDesignId, recipient, message, sender])

  const canGenerate = Boolean(recipient.trim() && message.trim() && sender.trim())

  return (
    <main className="builder-layout builder-grid min-h-screen w-full relative overflow-x-hidden lg:h-screen lg:min-h-0 lg:overflow-hidden">
      <div className="builder-inner max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-4 min-h-screen flex flex-col lg:h-full lg:min-h-0">
        <header className="builder-header flex flex-wrap items-center justify-between gap-2 mb-4 px-1">
          <div className="flex items-center gap-3">
            <div>
              <p className="font-title text-xl sm:text-2xl font-bold leading-none text-soft-ink" style={{ fontFamily: "'Valentine Rosyalin Italic', cursive" }}>Dear Valentine</p>
              <p className="text-[10px] mt-1 uppercase tracking-[0.24em] text-pink-400 font-bold">Watch your words bloom.</p>
            </div>
          </div>
          <nav aria-label="Builder sections" className="order-3 flex w-full items-center justify-center gap-1 rounded-full bg-white/65 border border-white/80 p-1 shadow-sm sm:order-none sm:w-auto sm:gap-2">
            <a href="#bouquet" className="rounded-full px-2.5 sm:px-3 py-2 text-[10px] sm:text-xs font-semibold text-soft-ink/70 transition-colors hover:bg-pink-50 hover:text-pink-600">Bouquet</a>
            <a href="#your-note" className="rounded-full px-2.5 sm:px-3 py-2 text-[10px] sm:text-xs font-semibold text-soft-ink/70 transition-colors hover:bg-rose-50 hover:text-rose-600">Your note</a>
            <Link to="/privacy-policy#about" className="rounded-full px-2.5 sm:px-3 py-2 text-[10px] sm:text-xs font-semibold text-soft-ink/70 transition-colors hover:bg-violet-50 hover:text-violet-600">About</Link>
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </header>

        <div className="builder-workspace flex-1 flex flex-col lg:flex-row gap-5 lg:gap-6 items-stretch lg:min-h-0">
        {/* Left: Preview */}
        <FlowerPreview flowerId={flowerId} id="bouquet" />

        {/* Right: Controls */}
        <aside className="builder-controls flex-none w-full lg:w-[420px] xl:w-[440px] flex flex-col gap-3 pb-6 lg:pb-0 lg:min-h-0">
          <FlowerSelector value={flowerId} onChange={setFlowerId} id="flower-selector" />
          <NoteDesignSelector value={noteDesignId} onChange={setNoteDesignId} id="stationery" />
          <MessageCard
            id="your-note"
            noteDesignId={noteDesignId}
            recipient={recipient}
            message={message}
            sender={sender}
            setRecipient={setRecipient}
            setMessage={setMessage}
            setSender={setSender}
            onGenerate={handleGenerate}
          />
        </aside>
        </div>
      </div>

      {/* Link result toast */}
      {link && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-full bg-white shadow-xl border border-white/80 animate-in slide-in-from-bottom-2 duration-300">
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-xs">✓</div>
          <div className="flex flex-col">
            <p className="text-xs font-medium text-soft-ink">Link ready</p>
            <a href={link} target="_blank" rel="noopener noreferrer" className="text-xs text-petal underline decoration-petal/30 hover:decoration-petal">Open preview</a>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(link)
            }}
            className="ml-3 p-2 rounded-full bg-white/80 border border-white/60 hover:bg-white transition-colors"
            title="Copy link"
          >
            <svg className="w-4 h-4 text-soft-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
          </button>
        </div>
      )}
    </main>
  )
}
