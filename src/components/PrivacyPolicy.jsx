import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function PrivacyPolicy({ theme, onToggleTheme }) {
  const location = useLocation()

  useEffect(() => {
    const targetId = location.hash.slice(1)
    if (!targetId) return
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }, [location.hash])

  return (
    <main className="privacy-page builder-grid min-h-screen overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-3 rounded-xl focus-visible:outline">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-pink-100 bg-white text-xl shadow-sm">🌸</span>
            <span>
              <span className="block font-title text-xl font-bold leading-none text-soft-ink" style={{ fontFamily: "'Valentine Rosyalin Italic', cursive" }}>Dear Valentine</span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-pink-400">Watch your words bloom.</span>
            </span>
          </Link>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-1 rounded-full border border-white/80 bg-white/65 p-1 shadow-sm">
            <Link to="/#bouquet" className="rounded-full px-3 py-2 text-xs font-semibold text-soft-ink/70 hover:bg-pink-50">Bouquet</Link>
            <Link to="/#your-note" className="rounded-full px-3 py-2 text-xs font-semibold text-soft-ink/70 hover:bg-pink-50">Your note</Link>
            <a href="#about" className="rounded-full px-3 py-2 text-xs font-semibold text-soft-ink/70 hover:bg-violet-50">About</a>
          </nav>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </header>

        <article className="privacy-content mx-auto max-w-3xl rounded-[28px] border border-white/80 bg-white/80 p-6 shadow-[0_20px_60px_rgba(92,74,74,.10)] backdrop-blur sm:p-10">
          <section id="privacy" className="scroll-mt-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-pink-400">Your information, simply explained</p>
            <h1 className="mt-2 font-title text-3xl font-bold text-soft-ink sm:text-4xl">Privacy Policy</h1>
            <p className="mt-3 text-sm leading-6 text-soft-ink/70">
              This policy describes how Dear Valentine handles information when you create, share, or view a virtual flower note.
            </p>
          </section>

          <section className="mt-8 border-t border-pink-100 pt-6">
            <h2 className="font-title text-2xl font-bold text-soft-ink">Information you provide</h2>
            <p className="mt-2 text-sm leading-6 text-soft-ink/75">
              When you create a note, the app stores the recipient name, sender name, message, selected flower, and stationery design. Please avoid adding sensitive information that does not belong in a greeting.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="font-title text-2xl font-bold text-soft-ink">How notes are used and shared</h2>
            <p className="mt-2 text-sm leading-6 text-soft-ink/75">
              The information is used to save and display your note. A shareable link is created for each saved note. Anyone who has that link may be able to view the note, so share it only with people you intend to receive it.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="font-title text-2xl font-bold text-soft-ink">Storage and service providers</h2>
            <p className="mt-2 text-sm leading-6 text-soft-ink/75">
              Notes are stored in the Supabase project configured for this app. Supabase processes that data to provide database and hosting services under its own
              <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className="ml-1 font-semibold text-violet-600 underline">privacy policy</a>.
              The app does not currently provide a self-service way to delete a saved note; contact the site operator if you need help with removal.
            </p>
          </section>

          <section className="mt-6">
            <h2 className="font-title text-2xl font-bold text-soft-ink">Downloads and preferences</h2>
            <p className="mt-2 text-sm leading-6 text-soft-ink/75">
              PNG and JPG downloads are generated in your browser from the displayed note. Your light/dark mode preference is saved in this browser’s local storage and is not included in the note.
            </p>
          </section>

          <section id="about" className="mt-10 scroll-mt-8 border-t border-violet-100 pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-400">About</p>
            <h2 className="mt-2 font-title text-2xl font-bold text-soft-ink">A small place for thoughtful notes</h2>
            <p className="mt-2 text-sm leading-6 text-soft-ink/75">
              Dear Valentine lets you pair a flower and stationery design with a personal message, then share it as a simple link.
            </p>
          </section>

          <section id="terms" className="mt-10 scroll-mt-8 border-t border-violet-100 pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet-400">Terms of use</p>
            <h2 className="mt-2 font-title text-2xl font-bold text-soft-ink">Use the service thoughtfully</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-soft-ink/75">
              <li>Only submit messages and names you have permission to share.</li>
              <li>Do not use the service to send unlawful, abusive, or harmful content.</li>
              <li>You are responsible for how you share the generated note link.</li>
              <li>The service is provided as available and may change over time.</li>
            </ul>
          </section>

          <p className="mt-8 border-t border-pink-100 pt-5 text-xs leading-5 text-soft-ink/60">
            This notice may be updated as the app changes. For questions or note-removal requests, contact the site operator through the channel where you received this app.
          </p>
        </article>
        <div className="mt-6 text-center">
          <Link to="/" className="btn-whimsical" style={{ background: '#ec4899', boxShadow: 'none' }}>Back to bouquet builder</Link>
        </div>
      </div>
    </main>
  )
}
