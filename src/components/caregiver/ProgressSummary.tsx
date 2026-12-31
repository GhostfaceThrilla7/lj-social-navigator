import type { ChildProgress } from '@/types'
import { UNLOCK_MILESTONES } from '@/types'
import { Card } from '@/components/ui/Card'
import { InsightStar } from '@/components/ui/InsightStar'
import { ProgressBar } from '@/components/ui/ProgressBar'

export function ProgressSummary({ progress }: { progress: ChildProgress }) {
  const nextMilestone = UNLOCK_MILESTONES.find((m) => m.starsRequired > progress.insightStarsTotal)
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-[var(--color-text)]">Progress</h2>
        <div className="flex items-center gap-2">
          <InsightStar size={24} glow />
          <span className="text-xl font-bold">{progress.insightStarsTotal}</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-sm text-[var(--color-text-soft)]">Scenarios Completed</p>
          <p className="text-2xl font-bold text-[var(--color-text)]">{progress.scenariosCompleted.length} / 20</p>
        </div>
        <div>
          <p className="text-sm text-[var(--color-text-soft)]">Current Level</p>
          <p className="text-2xl font-bold text-[var(--color-text)]">{progress.currentLevel}</p>
        </div>
      </div>
      {nextMilestone && (
        <div>
          <ProgressBar current={progress.insightStarsTotal} total={nextMilestone.starsRequired}
            label={`Next: ${nextMilestone.reward} (${progress.insightStarsTotal}/${nextMilestone.starsRequired} stars)`} />
        </div>
      )}
    </Card>
  )
}
