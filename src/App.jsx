import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Builder from './components/Builder'
import RecipientView from './components/RecipientView'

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
        <Route path="/create" element={<Builder theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />} />
        <Route path="/view/:code" element={<RecipientView theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />} />
        <Route path="/about" element={<Navigate to="/privacy-policy#about" replace />} />
        <Route
          path="/privacy-policy"
          element={
            <Suspense fallback={<main className="min-h-screen p-8 text-[#2b2129]">Loading policy...</main>}>
              <PrivacyPolicy theme={theme} onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
            </Suspense>
          }
        />
      </Routes>
    </Router>
  )
}
