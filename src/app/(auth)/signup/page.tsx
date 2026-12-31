import Link from 'next/link'
import { AuthForm } from '@/components/auth/AuthForm'

export default function SignupPage() {
  return (
    <div className="w-full max-w-md space-y-4">
      <AuthForm mode="signup" />
      <p className="text-center text-sm text-[var(--color-text-soft)]">
        Already have an account? <Link href="/login" className="font-semibold text-[var(--color-coral)]">Log in</Link>
      </p>
    </div>
  )
}
