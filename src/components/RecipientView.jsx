import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getFlower, getNoteDesign } from '../utils/data'
import gsap from 'gsap'
import { Flower } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function RecipientView({ theme, onToggleTheme }) {
  const { code } = useParams()
  const navigate = useNavigate()
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [stage, setStage] = useState('init') // init | bloom | reveal | done
  const noteCardRef = useRef(null)

  const downloadNote = async (format) => {
    if (!noteCardRef.current) return
    try {
      const { toJpeg, toPng } = await import('html-to-image')
      const dataUrl = format === 'jpeg'
        ? await toJpeg(noteCardRef.current, {
            quality: 0.95,
            style: { transform: 'scale(1)', opacity: '1' },
          })
        : await toPng(noteCardRef.current, {
            style: { transform: 'scale(1)', opacity: '1' },
          })
      const link = document.createElement('a')
      link.download = `valentine-note.${format === 'jpeg' ? 'jpg' : 'png'}`
      link.href = dataUrl
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (err) {
      console.error(err)
      alert('Failed to download note image.')
    }
  }

  useEffect(() => {
    if (!code) {
      navigate('/')
      return
    }
    const fetchNote = async () => {
      const { data, error } = await supabase
        .from('flower_notes')
        .select('*')
        .eq('id', code)
        .single()
      if (error || !data) {
        console.error(error)
        setLoading(false)
        return
      }
      setNote(data)
      setLoading(false)
    }
    fetchNote()
  }, [code, navigate])

  useEffect(() => {
    if (note && stage === 'init') {
      const tl = gsap.timeline()
      tl.to('.reveal-overlay', { opacity: 0, duration: 0.8, ease: 'power2.out' }, 0)
      tl.to('.bloom-group', { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.8)', stagger: 0.1 }, 0.3)
      tl.to('.note-card', { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.8)
      tl.to('.cta-btn', { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }, 1.2)
      setStage('done')
    }
  }, [note, stage])

  if (loading) {
    return (
      <div className="recipient-page builder-grid min-h-screen flex items-center justify-center">
        <div className="fixed top-4 right-4 z-50"><ThemeToggle theme={theme} onToggle={onToggleTheme} /></div>
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full border-4 border-petal border-t-transparent rounded-full animate-spin" />
          <p className="text-lg text-soft-ink">Preparing your bouquet...</p>
        </div>
      </div>
    )
  }

  if (!note) {
    return (
      <div className="recipient-page builder-grid min-h-screen flex items-center justify-center px-6">
        <div className="fixed top-4 right-4 z-50"><ThemeToggle theme={theme} onToggle={onToggleTheme} /></div>
        <div className="text-center max-w-md">
          <h2 className="font-title text-2xl font-semibold text-soft-ink mb-2">Bouquet not found</h2>
          <p className="text-[#6b7280]">The link may be invalid or the note has been removed.</p>
          <button onClick={() => navigate('/')} className="mt-4 btn-whimsical">Back to builder</button>
        </div>
      </div>
    )
  }

  const flower = getFlower(note.flower_type)
  const design = getNoteDesign(note.note_design)

  return (
    <div className="recipient-page builder-grid min-h-screen relative overflow-hidden">
      <div className="fixed top-4 right-4 z-30"><ThemeToggle theme={theme} onToggle={onToggleTheme} /></div>

      <div aria-hidden="true" className="reveal-overlay pointer-events-none absolute inset-0 bg-cream z-20 transition-opacity duration-700" />

      <div className="max-w-4xl mx-auto px-5 py-7 sm:py-10 flex flex-col items-center justify-center min-h-screen gap-5">
        <div className="relative w-full max-w-md bloom-group scale-0 opacity-0 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 border border-white px-4 py-2 shadow-sm mb-3">
            <img src={flower.image} alt={flower.name} className="h-8 w-8 filter drop-shadow-lg animate-bounce-slow" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-pink-400">A bouquet for you</span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl font-bold text-soft-ink tracking-wide">{flower.name}</h2>
          <p className="text-xs text-[#8e7d87]">{flower.desc}</p>
        </div>

        <div ref={noteCardRef} className={`paper-grain relative rounded-[28px] p-7 sm:p-9 shadow-[0_24px_60px_rgba(92,74,74,.16)] border min-h-[300px] flex flex-col w-full max-w-md note-card -translate-y-10 opacity-0 ${design.bg} ${design.border}`}>
          <div className="flex items-baseline gap-1 mb-8">
            <span className={`text-xl font-semibold italic ${design.text === 'text-[#5c4a4a]' ? 'text-[#7a6a6a]' : design.text} dark:text-soft-ink`}>Dear,</span>
            <span className="text-xl font-bold text-soft-ink dark:text-soft-ink">{note.recipient_name}</span>
          </div>

          <div className="mb-8 flex-1">
            <p className={`text-lg leading-relaxed ${design.text === 'text-[#5c4a4a]' ? 'text-[#7a6a6a]' : design.text} dark:text-soft-ink text-balance`}>{note.message}</p>
          </div>

          <div className="border-t border-white/40 pt-6">
            <div className="flex items-baseline gap-1 justify-end">
              <span className="text-xs font-medium italic text-[#9ca3af] dark:text-soft-ink">Sincerely yours,</span>
              <span className="text-lg font-bold text-soft-ink dark:text-soft-ink">{note.sender_name}</span>
            </div>
          </div>
        </div>

        <div className="flex w-full max-w-md gap-3">
          <button type="button" onClick={() => downloadNote('png')} className="btn-whimsical flex-1">
            Download PNG
          </button>
          <button type="button" onClick={() => downloadNote('jpeg')} className="btn-whimsical flex-1">
            Download JPG
          </button>
        </div>

        <button
          onClick={() => navigate('/')}
          className="cta-btn scale-0 opacity-0 btn-whimsical w-full max-w-md"
        >
          Send a flower back
          <Flower className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  )
}
