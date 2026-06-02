import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Quebec Grocery Rebates',
  description: 'Track Quebec grocery rebates, manage shared lists, and sign in with Google, Facebook, Apple, or Microsoft.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
