'use client'
import { useActionState } from 'react'
import { signIn, signUp, type AuthActionState } from '@/lib/auth/actions'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const action = mode === 'login' ? signIn : signUp
  const [state, formAction, pending] = useActionState<AuthActionState, FormData>(action, undefined)

  return (
    <Card className="mx-auto w-full max-w-md space-y-4">
      <h1 className="text-2xl font-bold text-[var(--color-text)]">
        {mode === 'login' ? 'Welcome back' : 'Create your account'}
      </h1>
      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-soft)]">Email</label>
          <input name="email" type="email" required className="mt-1 w-full rounded-[var(--radius-soft)] border-2 border-black/10 p-3" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-soft)]">Password</label>
          <input name="password" type="password" required minLength={8} className="mt-1 w-full rounded-[var(--radius-soft)] border-2 border-black/10 p-3" />
        </div>
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? 'Please wait…' : mode === 'login' ? 'Log In' : 'Sign Up'}
        </Button>
      </form>
    </Card>
  )
}
