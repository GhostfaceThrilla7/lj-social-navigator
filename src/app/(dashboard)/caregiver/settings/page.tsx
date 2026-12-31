import { getCurrentCaregiver } from '@/lib/auth/queries'
import { Card } from '@/components/ui/Card'
import { SignOutButton } from '@/components/auth/SignOutButton'
import { BackButton } from '@/components/ui/BackButton'

export default async function SettingsPage() {
  const caregiver = await getCurrentCaregiver()
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <BackButton href="/caregiver" label="Back to dashboard" />
      <h1 className="text-2xl font-bold text-[var(--color-text)]">Settings</h1>
      <Card className="space-y-3">
        <div>
          <p className="text-sm text-[var(--color-text-soft)]">Account Email</p>
          <p className="font-medium text-[var(--color-text)]">{caregiver?.email ?? '—'}</p>
        </div>
        <SignOutButton />
      </Card>
      <Card className="space-y-2">
        <h2 className="text-lg font-bold text-[var(--color-text)]">Privacy</h2>
        <p className="text-sm text-[var(--color-text-soft)]">
          This app is ad-free and built with COPPA in mind. Children use adventure names only —
          never real names. You can delete any explorer&apos;s data at any time from their profile page.
        </p>
      </Card>
    </main>
  )
}
