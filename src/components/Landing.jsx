import { useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Landing() {
  const [activeSection, setActiveSection] = useState('hero')
  const [faqOpen, setFaqOpen] = useState({})

  const toggleFaq = (id) => {
    setFaqOpen((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen bg-[#fdf8fa] text-[#2b2129] selection:bg-[#ff758f]/30">
      {/* ===== TOP NAVIGATION ===== */}
      <nav className="sticky top-0 z-40 bg-[#fdf8fa]/90 backdrop-blur-sm border-b border-[#f3e5ec]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Wordmark */}
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="flex flex-col items-start"
                onClick={(e) => {
                  e.preventDefault()
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <span className="font-title text-2xl font-bold italic leading-none text-[#2b2129]">Dear Valentine</span>
                <span className="text-[10px] uppercase tracking-widest text-[#d6457e] font-bold">Watch your words bloom.</span>
              </Link>
            </div>

            {/* Center: Navigation */}
            <div className="hidden sm:flex items-center gap-1 rounded-full border border-[#f3e5ec] bg-white px-1 py-0.5 shadow-sm">
              {[
                { label: 'Introduction', to: '#hero' },
                { label: 'Tutorial', to: '#tutorial' },
                { label: 'Create', to: '/create' },
                { label: 'FAQ', to: '#faq' },
                { label: 'Feedback', to: '#feedback' },
              ].map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeSection === item.label.toLowerCase()
                      ? 'bg-[#8b85f5]/15 text-[#8b85f5] border border-[#8b85f5]/30'
                      : 'text-[#7a6874] hover:text-[#e84388]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle theme="light" onToggle={() => {}} />
              <Link to="/create" className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#f3e5ec] bg-white px-3.5 py-2 text-xs font-semibold text-[#7a6874] shadow-sm hover:bg-[#f5eef4] transition-colors">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* ===== SECTION 1: HERO ===== */}
      <section id="hero" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#e84388]/20 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 right-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-[#8b85f5]/20 blur-[100px] pointer-events-none" />
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-2xl">💌</span>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#e84388]">The Dear Valentine Website</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-title font-bold leading-tight text-[#2b2129] mb-6">
            <span className="text-[#e84388]">The</span> <span className="text-[#2b2129]">&ldquo;Dear Valentine&rdquo;</span> <span className="text-[#e84388]">Website</span>
          </h1>
          <p className="text-lg sm:text-xl text-[#7a6874] mb-4 font-sans">Free Virtual Bouquet &amp; Themed Note Link Generator</p>
          <p className="text-sm text-[#7a6874] mb-2 opacity-90">Create a personalized blooming bouquet and stationery note link to send to your crush</p>
          <p className="text-[11px] italic text-[#7a6874]/70 mb-10">(complete with custom ASCII blooms, stationery themes, and a runaway &ldquo;No&rdquo; button)</p>

          {/* Interactive Card Preview */}
          <div className="relative mx-auto max-w-sm sm:max-w-md mt-8 transform -rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="bg-white rounded-3xl p-8 border border-[#f3e5ec] shadow-[0_10px_30px_rgba(232,93,143,0.06)] relative overflow-hidden">
              {/* Corner hearts */}
              <div className="absolute top-4 left-4 text-[#f4a6c1] text-xs">✦</div>
              <div className="absolute top-4 right-4 text-[#b8b2fa] text-xs">✦</div>
              <div className="absolute bottom-4 left-4 text-[#f4a6c1] text-xs">✦</div>
              <div className="absolute bottom-4 right-4 text-[#b8b2fa] text-xs">✦</div>

              {/* Sparkles top edge */}
              <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#f4a6c1]/50 to-transparent" />

              <div className="relative z-10 text-center">
                <ASCIIFlower flowerId={flowerId} width={200} height={200} />
                <div className="mt-4">
                  <p className="text-sm font-medium italic text-[#2b2129]">Dear <span className="text-[#e84388] font-bold">Crush</span>,</p>
                  <p className="text-sm text-[#2b2129]">Will you be my Valentine?</p>
                  <button className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#e84388] to-[#ff758f] px-4 py-1.5 text-[10px] font-bold text-white shadow-md hover:scale-105 transition-transform">
                    Yes <span className="text-xs">💖</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Link
              to="/create"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e84388] to-[#ff758f] px-8 py-3.5 text-white font-bold shadow-lg hover:scale-105 transition-all duration-300"
            >
              ↓ Create Yours 💝
            </Link>
          </div>
          <div className="mt-6 text-xs text-[#7a6874]/60">
            <span className="inline-block">↓</span>
          </div>
        </div>
      </section>

      {/* ===== SECTION 2: TUTORIAL ===== */}
      <section id="tutorial" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-title font-bold text-[#2b2129] mb-3">How It Works</h2>
            <p className="text-[#7a6874]">Create your bouquet in three simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '1',
                title: 'Choose a flower',
                desc: 'Pick from Rose, Tulip, Sunflower, Lily, Daisy, or Lavender to watch your bouquet bloom on the dark canvas.',
              },
              {
                num: '2',
                title: 'Pick stationery & write your note',
                desc: 'Select from Vintage Parchment, Pressed Petals, Pastel Gingham, Starry Night, or Classic Cream, then write a personal message.',
              },
              {
                num: '3',
                title: 'Generate & share your link',
                desc: 'Click "Generate link ⚡" to create a unique shareable URL with optional interactive Valentine proposal buttons.',
              },
            ].map((step, i) => (
              <div
                key={i}
                className="rounded-3xl p-8 bg-white border border-[#f3e5ec] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#fce7f3] text-[#d6457e] font-bold text-sm">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-xl font-title font-bold text-[#2b2129] mb-3">{step.title}</h3>
                <p className="text-sm text-[#7a6874] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 3: FAQ ===== */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-title font-bold text-[#2b2129] mb-3">Frequently Asked Questions</h2>
            <p className="text-[#7a6874]">Everything you need to know about Dear Valentine</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Is Dear Valentine completely free to use?',
                a: 'Yes. Creating bouquets, stationery notes, and shareable links is completely free. No account required.',
              },
              {
                q: 'How do the blooming ASCII flowers work?',
                a: 'Each flower is painted onto a tiny offscreen canvas with vector shapes, then every pixel is redrawn as a colored ASCII glyph whose density follows the pixel&rsquo;s brightness.',
              },
              {
                q: 'Can I customize both the stationery theme?',
                a: 'Absolutely. Choose from five stationery themes when you create your note.',
              },
              {
                q: 'How long will my generated link remain active?',
                a: 'Your link remains active as long as the note record exists in our database. Share it freely with your intended recipient.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-3xl bg-white border border-[#f3e5ec] shadow-sm overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left bg-transparent"
                >
                  <h3 className="text-base font-semibold text-[#2b2129]">{item.q}</h3>
                  <svg className={`w-4 h-4 transition-transform ${
                    faqOpen[i] ? 'rotate-180' : ''
                  }`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </button>
                {faqOpen[i] && (
                  <div className="px-6 pb-4 text-sm text-[#7a6874] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SECTION 5: FEEDBACK ===== */}
      <section id="feedback" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-3xl p-10 sm:p-14 bg-white border border-[#f3e5ec] shadow-[0_10px_30px_rgba(232,93,143,0.06)] text-center">
            <p className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#d6457e] mb-3">Feedback</p>
            <h2 className="text-2xl sm:text-3xl font-title font-bold text-[#2b2129] mb-4">We&rsquo;d love your feedback!</h2>
            <p className="text-[#7a6874] mb-8 max-w-lg mx-auto">Help us make Dear Valentine more romantic. Share your suggestions or report a bug.</p>

            {/* Reaction pills */}
            <div className="flex justify-center gap-2 mb-6">
              {['🌹', '💖', '✨', '💡'].map((reaction, i) => (
                <button
                  key={i}
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5eef4] border border-[#f3e5ec] text-xl text-[#2b2129] hover:bg-[#fde7ec] hover:border-[#e84388] transition-all"
                >
                  {reaction}
                </button>
              ))}
            </div>

            <textarea
              className="w-full mb-4 rounded-xl border border-[#f3e5ec] bg-[#fdf8fa]/50 p-4 text-[#2b2129] focus:border-[#e84388] focus:ring-0 outline-none resize-none"
              placeholder="Your suggestions or bug reports..."
              rows={4}
            />
            <input
              type="email"
              className="w-full mb-6 rounded-xl border border-[#f3e5ec] bg-[#fdf8fa]/50 px-4 py-3 text-[#2b2129] focus:border-[#e84388] focus:ring-0 outline-none placeholder-[#9ca3af]"
              placeholder="Optional email for follow-up"
            />
            <button
              type="button"
              className="w-full rounded-full py-3 bg-gradient-to-r from-[#e84388] to-[#ff758f] text-white font-bold shadow-lg hover:scale-105 transition-all duration-300"
            >
              Send feedback ✨
            </button>
          </div>
        </div>
      </section>

      {/* ===== SECTION 6: FOOTER ===== */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-[#f3e5ec] bg-[#fdf8fa]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center sm:items-start gap-2">
              <span className="font-title text-xl font-bold italic leading-none text-[#2b2129]">Dear Valentine</span>
              <span className="text-[10px] uppercase tracking-widest text-[#d6457e] font-bold">Watch your words bloom.</span>
            </div>
            <nav className="flex gap-4 sm:gap-6 text-xs font-semibold text-[#7a6874]">
              <Link to="#hero" className="hover:text-[#e84388] transition-colors">Introduction</Link>
              <Link to="#tutorial" className="hover:text-[#e84388] transition-colors">Tutorial</Link>
              <Link to="#create" className="hover:text-[#e84388] transition-colors">Create</Link>
              <Link to="#faq" className="hover:text-[#e84388] transition-colors">FAQ</Link>
              <Link to="#feedback" className="hover:text-[#e84388] transition-colors">Feedback</Link>
            </nav>
            <span className="text-xs text-[#7a6874]">Made with 💖 for hopeless romantics</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
