import { notFound } from 'next/navigation'
import { getChildProfile } from '@/lib/auth/queries'
import { getDashboardData } from '@/lib/dashboard/queries'
import { ProgressSummary } from '@/components/caregiver/ProgressSummary'
import { EmotionalPatternView } from '@/components/caregiver/EmotionalPatternView'
import { ConversationGuideList } from '@/components/caregiver/ConversationGuideCard'
import { SafeSpaceAlert } from '@/components/caregiver/SafeSpaceAlert'
import { RecentActivity } from '@/components/caregiver/RecentActivity'
import { DataManagement } from '@/components/caregiver/DataManagement'
import { BackButton } from '@/components/ui/BackButton'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default async function ChildDashboardPage({
  params,
}: { params: Promise<{ childId: string }> }) {
  const { childId } = await params
  const child = await getChildProfile(childId)
  if (!child) notFound()

  const data = await getDashboardData(childId)

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <BackButton href="/caregiver" label="Back to dashboard" />
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">{child.adventureName}</h1>
        <Link href={`/play?child=${child.id}`}>
          <Button size="sm">Start Adventure</Button>
        </Link>
      </div>

      {data.safeSpaceLog.length > 0 && <SafeSpaceAlert entries={data.safeSpaceLog} />}
      {data.progress && <ProgressSummary progress={data.progress} />}
      <EmotionalPatternView emotions={data.recentEmotions} />
      <ConversationGuideList guides={data.conversationGuides} />
      <RecentActivity sessions={data.recentSessions} />
      <DataManagement childId={child.id} childName={child.adventureName} />
    </main>
  )
}
