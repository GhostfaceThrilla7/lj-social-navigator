'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { deleteChildProfile } from '@/lib/auth/child-profile-actions'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function DataManagement({ childId, childName }: { childId: string; childName: string }) {
  const router = useRouter()
  const [confirming, setConfirming] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    setDeleting(true)
    const result = await deleteChildProfile(childId)
    if (result.success) router.push('/caregiver')
    else { setDeleting(false); setConfirming(false) }
  }

  return (
    <Card className="space-y-3 border-2 border-red-200">
      <h2 className="text-lg font-bold text-[var(--color-text)]">Data &amp; Privacy</h2>
      <p className="text-sm text-[var(--color-text-soft)]">
        You can permanently delete {childName}&apos;s profile and all associated data at any time.
        This cannot be undone and removes everything — progress, choices, and check-ins.
      </p>
      {!confirming ? (
        <Button variant="danger" size="sm" onClick={() => setConfirming(true)}>Delete Profile &amp; Data</Button>
      ) : (
        <div className="space-y-2">
          <p className="font-medium text-red-600">Are you sure? This permanently deletes everything.</p>
          <div className="flex gap-2">
            <Button variant="danger" size="sm" disabled={deleting} onClick={handleDelete}>
              {deleting ? 'Deleting…' : 'Yes, Delete Everything'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>Cancel</Button>
          </div>
        </div>
      )}
    </Card>
  )
}
