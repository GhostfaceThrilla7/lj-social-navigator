'use client'
import { useActionState } from 'react'
import { useRouter } from 'next/navigation'
import { createChildProfile, type ChildProfileActionState } from '@/lib/auth/child-profile-actions'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function CreateChildProfileForm() {
  const router = useRouter()
  const [state, formAction, pending] = useActionState<ChildProfileActionState, FormData>(
    async (prev, formData) => {
      const result = await createChildProfile(prev, formData)
      if (result?.success) router.push('/caregiver')
      return result
    },
    undefined
  )

  return (
    <Card className="mx-auto w-full max-w-md space-y-4">
      <h1 className="text-2xl font-bold text-[var(--color-text)]">Add a young explorer</h1>
      <p className="text-sm text-[var(--color-text-soft)]">
        Use an adventure name, not a real name. This keeps things private and fun.
      </p>
      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-soft)]">Adventure Name</label>
          <input name="adventureName" type="text" required maxLength={20} placeholder="e.g. Captain Star" className="mt-1 w-full rounded-[var(--radius-soft)] border-2 border-black/10 p-3" />
        </div>
        <div>
          <label className="block text-sm font-medium text-[var(--color-text-soft)]">Age Range</label>
          <select name="ageRange" required className="mt-1 w-full rounded-[var(--radius-soft)] border-2 border-black/10 p-3">
            <option value="">Select…</option>
            <option value="5-8">5–8</option>
            <option value="9-11">9–11</option>
            <option value="12-13">12–13</option>
          </select>
        </div>
        {state?.error && <p className="text-sm text-red-600">{state.error}</p>}
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? 'Creating…' : 'Create Profile'}
        </Button>
      </form>
    </Card>
  )
}
