import Link from 'next/link'
import { getChildProfiles, getCurrentCaregiver } from '@/lib/auth/queries'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { SignOutButton } from '@/components/auth/SignOutButton'

export default async function CaregiverDashboardPage() {
  const caregiver = await getCurrentCaregiver()
  const children = await getChildProfiles()

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Caregiver Dashboard</h1>
          {caregiver && <p className="text-sm text-[var(--color-text-soft)]">{caregiver.email}</p>}
        </div>
        <SignOutButton />
      </header>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[var(--color-text)]">Young Explorers</h2>
          <Link href="/caregiver/add-child"><Button size="sm">+ Add</Button></Link>
        </div>
        {children.length === 0 ? (
          <Card><p className="text-[var(--color-text-soft)]">No profiles yet. Add your first explorer to begin.</p></Card>
        ) : (
          <div className="grid gap-3">
            {children.map((child) => (
              <Link key={child.id} href={`/caregiver/child/${child.id}`}>
                <Card className="flex items-center justify-between transition-all hover:shadow-[var(--shadow-lift)]">
                  <div>
                    <p className="font-bold text-[var(--color-text)]">{child.adventureName}</p>
                    <p className="text-sm text-[var(--color-text-soft)]">Ages {child.ageRange}</p>
                  </div>
                  <span aria-hidden="true">→</span>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <div className="flex justify-between">
        <Link href="/play"><Button variant="secondary">Open the Game</Button></Link>
        <Link href="/caregiver/settings"><Button variant="ghost">Settings</Button></Link>
      </div>
    </main>
  )
}
