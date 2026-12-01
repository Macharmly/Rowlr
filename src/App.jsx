
import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import Dashboard from './pages/Dashboard'

export default function App() {
  const [showAuth, setShowAuth] = useState(null)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(() => localStorage.getItem('rowlr_theme') === 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('rowlr_theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    let mounted = true

    const initializeAuth = async () => {
      const { data, error } = await supabase.auth.getSession()

      if (error) {
        console.error('Session error:', error)
      }

      if (mounted) {
        setUser(data?.session?.user ?? null)
        setLoading(false)
      }
    }

    initializeAuth()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)

        if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
          setShowAuth(null)
        }
      }
    )

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  if (loading) {
    return (
      <div style={{
        backgroundColor: 'var(--bg)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 32,
            height: 32,
            backgroundColor: 'var(--text)',
            borderRadius: 12,
            margin: '0 auto 12px',
            opacity: 0.8
          }} />
          <p style={{ fontSize: 12, color: 'var(--text-subtle)' }}>
            Loading Rowlr...
          </p>
        </div>
      </div>
    )
  }

  if (user) {
    return (
      <Dashboard
        user={user}
        dark={dark}
        setDark={setDark}
      />
    )
  }

  if (showAuth) {
    return (
      <AuthPage
        dark={dark}
        setDark={setDark}
        initialView={showAuth}
        onBack={() => setShowAuth(null)}
      />
    )
  }

  return (
    <LandingPage
      dark={dark}
      setDark={setDark}
      onGetStarted={() => setShowAuth('signup')}
      onSignIn={() => setShowAuth('login')}
    />
  )
}
