import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Builder from './components/Builder'
import RecipientView from './components/RecipientView'
import ErrorBoundary from './components/ErrorBoundary'

const PrivacyPolicy = lazy(() => import('./components/PrivacyPolicy'))

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('valentines-theme') || 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('valentines-theme', theme)
  }, [theme])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Builder theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />} />
        <Route path="/view/:code" element={<RecipientView theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />} />
        <Route path="/about" element={<Navigate to="/privacy-policy#about" replace />} />
        <Route
          path="/privacy-policy"
          element={
            <ErrorBoundary fallback={(error) => (
              <main className="builder-grid min-h-screen p-8 text-soft-ink">
                <p>Failed to load privacy policy.</p>
                <p className="mt-2 text-sm text-soft-ink/60">{error.message}</p>
              </main>
            )}>
              <Suspense fallback={<main className="builder-grid min-h-screen p-8 text-soft-ink">Loading policy...</main>}>
                <PrivacyPolicy theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
              </Suspense>
            </ErrorBoundary>
          }
        />
      </Routes>
    </Router>
  )
}
