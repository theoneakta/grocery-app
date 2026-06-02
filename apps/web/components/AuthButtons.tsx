'use client'

import { useEffect, useState } from 'react'
import { auth } from '../lib/firebaseClient'
import type { User } from 'firebase/auth'

export default function AuthButtons() {
  const [user, setUser] = useState<User | null>(null)
  const [status, setStatus] = useState<'checking' | 'ready' | 'pending'>('checking')
  const [error, setError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    async function initAuth() {
      const { onAuthStateChanged } = await import('firebase/auth')
      if (!auth) {
        setStatus('ready')
        return
      }

      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        setUser(firebaseUser)
        setStatus('ready')
      })
    }

    initAuth()
    return () => unsubscribe?.()
  }, [])

  const signInWithGoogle = async () => {
    setError(null)
    setStatus('pending')

    try {
      if (!auth) {
        throw new Error('Firebase auth is not available in this environment.')
      }

      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth')
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in. Try again later.')
      setStatus('ready')
    }
  }

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setStatus('pending')

    try {
      if (!auth) {
        throw new Error('Firebase auth is not available in this environment.')
      }

      const { createUserWithEmailAndPassword, signInWithEmailAndPassword } = await import('firebase/auth')
      
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
      setEmail('')
      setPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to authenticate. Try again later.')
      setStatus('ready')
    }
  }

  const handleSignOut = async () => {
    setStatus('pending')

    try {
      if (!auth) {
        throw new Error('Firebase auth is not available in this environment.')
      }
      const { signOut } = await import('firebase/auth')
      await signOut(auth)
    } finally {
      setStatus('ready')
    }
  }

  return (
    <section className="auth-panel">
      {user ? (
        <div className="signed-in-panel">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>{user.displayName ?? user.email ?? 'Member'}</h2>
            <p className="subtle-text">Signed in with {user.providerData[0]?.providerId ?? 'your account'}.</p>
          </div>
          <button className="secondary-button" onClick={handleSignOut} disabled={status === 'pending'}>
            Sign out
          </button>
        </div>
      ) : (
        <div className="auth-actions">
          <div className="email-auth-form">
            <h3>{isSignUp ? 'Create Account' : 'Sign In'}</h3>
            <form onSubmit={handleEmailAuth}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'pending'}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={status === 'pending'}
                required
              />
              <button type="submit" className="primary-button" disabled={status === 'pending'}>
                {isSignUp ? 'Create Account' : 'Sign In'}
              </button>
            </form>
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setIsSignUp(!isSignUp)
                setError(null)
              }}
            >
              {isSignUp ? 'Already have an account? Sign in' : 'Need an account? Sign up'}
            </button>
          </div>
          <div className="divider">or</div>
          <button
            className="primary-button"
            type="button"
            onClick={signInWithGoogle}
            disabled={status === 'pending'}
          >
            Sign in with Google
          </button>
        </div>
      )}
      {error ? <p className="auth-error">{error}</p> : null}
    </section>
  )
}
