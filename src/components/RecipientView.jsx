import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getFlower, getNoteDesign } from '../utils/data'
import gsap from 'gsap'
import { Flower } from 'lucide-react'
import ASCIIFlower from './ASCIIFlower'
import ThemeToggle from './ThemeToggle'

export default function RecipientView({ theme, onToggleTheme }) {
  const { code } = useParams()
  const navigate = useNavigate()
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [stage, setStage] = useState('init') // init | bloom | reveal | done
  const [showAscii, setShowAscii] = useState(false)
  const [gifExporting, setGifExporting] = useState(false)
  const noteCardRef = useRef(null)
  const asciiCanvasRef = useRef(null)

  const downloadNote = async (format) => {
    if (!noteCardRef.current) return
    try {
      const { toJpeg, toPng } = await import('html-to-image')
      const dataUrl = format === 'jpeg'
        ? await toJpeg(noteCardRef.current, { quality: 0.95, cacheBust: true })
        : await toPng(noteCardRef.current, { cacheBust: true })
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

  const downloadFlowerGif = async () => {
    const sourceCanvas = asciiCanvasRef.current
    if (!sourceCanvas || !note) {
      alert('The flower animation is not ready yet.')
      return
    }

    setGifExporting(true)
    try {
      const { GIFEncoder, applyPalette, quantize } = await import('gifenc')
      const frameDelay = 120
      const frameCount = 25
      const outputScale = Math.min(1, 240 / Math.max(sourceCanvas.width, sourceCanvas.height))
      const width = Math.max(1, Math.round(sourceCanvas.width * outputScale))
      const height = Math.max(1, Math.round(sourceCanvas.height * outputScale))
      const frameCanvas = document.createElement('canvas')
      frameCanvas.width = width
      frameCanvas.height = height
      const context = frameCanvas.getContext('2d', { willReadFrequently: true })
      if (!context) throw new Error('Could not create GIF frame canvas')

      const frames = []
      await new Promise((resolve) => window.setTimeout(resolve, frameDelay))
      for (let frameIndex = 0; frameIndex < frameCount; frameIndex += 1) {
        if (frameIndex > 0) {
          await new Promise((resolve) => window.setTimeout(resolve, frameDelay))
        }
        context.drawImage(sourceCanvas, 0, 0, width, height)
        frames.push(context.getImageData(0, 0, width, height).data)
      }

      const pixelSampleStride = 16
      const samplesPerFrame = Math.ceil((width * height) / pixelSampleStride)
      const paletteSamples = new Uint8Array(frameCount * samplesPerFrame * 4)
      let sampleOffset = 0
      frames.forEach((frame) => {
        for (let pixelOffset = 0; pixelOffset < frame.length; pixelOffset += pixelSampleStride * 4) {
          paletteSamples.set(frame.subarray(pixelOffset, pixelOffset + 4), sampleOffset)
          sampleOffset += 4
        }
      })

      const palette = quantize(paletteSamples.slice(0, sampleOffset), 96, { format: 'rgb444' })
      const gif = GIFEncoder()
      frames.forEach((frame, frameIndex) => {
        const indexedFrame = applyPalette(frame, palette, 'rgb444')
        gif.writeFrame(indexedFrame, width, height, {
          palette: frameIndex === 0 ? palette : null,
          delay: frameDelay,
          repeat: 0,
        })
      })
      gif.finish()

      const url = URL.createObjectURL(new Blob([gif.bytes()], { type: 'image/gif' }))
      const link = document.createElement('a')
      link.download = `valentine-${note.flower_type}.gif`
      link.href = url
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (error) {
      console.error(error)
      alert('Failed to create flower GIF.')
    } finally {
      setGifExporting(false)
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
    if (!note) return

    setShowAscii(false)
    const timer = window.setTimeout(() => setShowAscii(true), 2400)
    return () => window.clearTimeout(timer)
  }, [note])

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

      <main className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 py-20 sm:py-12 md:grid-cols-2 md:items-start md:gap-10">
        <div className="flex flex-col items-center gap-3 text-center md:col-span-2">
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white bg-white/75 px-4 py-2 shadow-sm">
            <img src={flower.image} alt="" className="h-8 w-8 shrink-0 drop-shadow-lg" />
            <span className="text-center text-xs font-bold uppercase tracking-[0.18em] text-pink-400">Someone wrote something for you</span>
          </div>
          <div className="mt-8">
            <h2 className="font-title text-3xl font-bold tracking-wide text-soft-ink sm:text-4xl">{flower.name}</h2>
            <p className="text-xs text-[#8e7d87]">{flower.desc}</p>
          </div>
        </div>

        <section className="relative w-full bloom-group scale-0 opacity-0 text-center">
          <div className="relative mx-auto h-64 w-full sm:h-80 md:h-[360px] lg:h-[440px]">
            <img
              src={flower.image}
              alt={`${flower.name} flower`}
              className={`absolute inset-0 h-full w-full object-contain drop-shadow-xl transition-opacity duration-[1800ms] ${showAscii ? 'opacity-0' : 'opacity-100'}`}
            />
            {showAscii && (
              <div className="absolute inset-0 animate-[ascii-reveal_1800ms_ease_both]" aria-hidden="true">
                <ASCIIFlower flowerId={note.flower_type} canvasRef={asciiCanvasRef} />
              </div>
            )}
          </div>
        </section>

        <div className="flex w-full flex-col items-center gap-5">
          <div ref={noteCardRef} className={`paper-grain note-card relative -translate-y-10 flex min-h-[300px] w-full max-w-xl flex-col rounded-[28px] border p-7 opacity-0 shadow-[0_24px_60px_rgba(92,74,74,.16)] sm:p-9 ${design.bg} ${design.border}`}>
            <div className="mb-8 flex items-baseline gap-1">
              <span className={`text-xl font-semibold italic ${design.text === 'text-[#5c4a4a]' ? 'text-[#7a6a6a]' : design.text} dark:text-soft-ink`}>Dear,</span>
              <span className="text-xl font-bold text-soft-ink dark:text-soft-ink">{note.recipient_name}</span>
            </div>

            <div className="mb-8 flex-1">
              <p className={`text-lg leading-relaxed ${design.text === 'text-[#5c4a4a]' ? 'text-[#7a6a6a]' : design.text} dark:text-soft-ink text-balance`}>{note.message}</p>
            </div>

            <div className="border-t border-white/40 pt-6">
              <div className="flex items-baseline justify-end gap-1">
                <span className="text-xs font-medium italic text-[#9ca3af] dark:text-soft-ink">Sincerely yours,</span>
                <span className="text-lg font-bold text-soft-ink dark:text-soft-ink">{note.sender_name}</span>
              </div>
            </div>
          </div>

          <div className="flex w-full max-w-xl gap-3">
            <button type="button" onClick={() => downloadNote('png')} className="btn-whimsical flex-1">
              Download PNG
            </button>
            <button type="button" onClick={() => downloadNote('jpeg')} className="btn-whimsical flex-1">
              Download JPG
            </button>
          </div>

          <button
            type="button"
            onClick={downloadFlowerGif}
            disabled={!showAscii || gifExporting}
            className="btn-whimsical w-full max-w-xl"
          >
            {gifExporting ? 'Creating GIF...' : 'Download Flower GIF'}
          </button>

          <button
            onClick={() => navigate('/')}
            className="cta-btn scale-0 opacity-0 btn-whimsical w-full max-w-xl"
          >
            Send a flower back
            <Flower className="w-4 h-4 ml-2" />
          </button>
        </div>
      </main>
    </div>
  )
}
