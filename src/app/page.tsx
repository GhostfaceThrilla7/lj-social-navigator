import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { InsightStar } from '@/components/ui/InsightStar'

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-6 text-center">
      <div className="flex items-center gap-2">
        <InsightStar size={48} glow />
        <h1 className="text-4xl font-bold text-[var(--color-text)]">LJ Social Navigator</h1>
      </div>
      <p className="max-w-md text-lg text-[var(--color-text-soft)]">
        Join LJ on an adventure through friendships, tricky moments, and big feelings —
        learning social skills one choice at a time.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/signup"><Button size="lg">Get Started</Button></Link>
        <Link href="/login"><Button size="lg" variant="secondary">Log In</Button></Link>
      </div>
      <p className="text-sm text-[var(--color-text-soft)]">For caregivers · Private &amp; ad-free · COPPA-minded</p>
    </main>
  )
}
