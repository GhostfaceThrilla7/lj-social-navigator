import { CreateChildProfileForm } from '@/components/auth/CreateChildProfileForm'
import { BackButton } from '@/components/ui/BackButton'

export default function AddChildPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <BackButton href="/caregiver" label="Back to dashboard" />
      <CreateChildProfileForm />
    </main>
  )
}
