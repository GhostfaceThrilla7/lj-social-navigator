import Link from 'next/link'
import { AuthForm } from '@/components/auth/AuthForm'

export default function LoginPage() {
  return (
    <div className="w-full max-w-md space-y-4">
      <AuthForm mode="login" />
      <p className="text-center text-sm text-[var(--color-text-soft)]">
        New here? <Link href="/signup" className="font-semibold text-[var(--color-coral)]">Create an account</Link>
      </p>
    </div>
  )
}
