import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LJ Social Navigator',
  description: 'An interactive Social Emotional Learning adventure for ages 5–13.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
