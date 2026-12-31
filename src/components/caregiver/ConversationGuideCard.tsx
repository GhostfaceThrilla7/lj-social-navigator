import type { ConversationGuide } from '@/types'
import { Card } from '@/components/ui/Card'

export function ConversationGuideCard({ guide }: { guide: ConversationGuide }) {
  return (
    <Card className="space-y-2">
      <p className="text-xs font-semibold uppercase text-[var(--color-text-soft)]">{guide.scenarioTitle}</p>
      <p className="text-[var(--color-text)]">{guide.talkingPoint}</p>
      {guide.followUpQuestion && (
        <p className="rounded-[var(--radius-soft)] bg-[var(--color-cream)] p-3 text-[var(--color-text)]">
          💬 {guide.followUpQuestion}
        </p>
      )}
    </Card>
  )
}

export function ConversationGuideList({ guides }: { guides: ConversationGuide[] }) {
  if (guides.length === 0) {
    return (
      <Card>
        <p className="text-[var(--color-text-soft)]">
          Conversation starters will appear here as your explorer plays through scenarios.
        </p>
      </Card>
    )
  }
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold text-[var(--color-text)]">Talk about it together</h2>
      {guides.map((g) => <ConversationGuideCard key={g.scenarioId} guide={g} />)}
    </div>
  )
}
