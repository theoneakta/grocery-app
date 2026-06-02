import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID ?? ''
}

let authInstance = null

if (typeof window !== 'undefined') {
  // Only initialize Firebase when a valid API key is present.
  if (firebaseConfig.apiKey) {
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0]
    try {
      authInstance = getAuth(app)
    } catch (err) {
      // In development we want a helpful warning rather than throwing during SSR/hydration.
      // The consuming components should handle a null `auth` value.
      // eslint-disable-next-line no-console
      console.warn('Firebase auth initialization failed:', err)
      authInstance = null
    }
  } else {
    // eslint-disable-next-line no-console
    console.warn('Firebase not initialized: NEXT_PUBLIC_FIREBASE_API_KEY is missing')
  }
}

export const auth = authInstance
