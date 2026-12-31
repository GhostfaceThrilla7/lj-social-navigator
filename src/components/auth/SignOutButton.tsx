'use client'
import { signOut } from '@/lib/auth/actions'
import { Button } from '@/components/ui/Button'

export function SignOutButton() {
  return (
    <form action={signOut}>
      <Button type="submit" variant="ghost" size="sm">Sign Out</Button>
    </form>
  )
}
