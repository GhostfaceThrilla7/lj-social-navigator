import Link from 'next/link'
import { ALL_SCENARIOS, getScenariosByLevel } from '@/data/scenarios'
import { LEVEL_RANGES } from '@/constants'
import { Card } from '@/components/ui/Card'
import { BackButton } from '@/components/ui/BackButton'

export default function SelectScenarioPage() {
  const levels = [1, 2, 3] as const
  return (
    <div className="space-y-6">
      <BackButton href="/play" label="Back to LJ" />
      <h1 className="text-2xl font-bold text-[var(--color-text)]">Choose an Adventure</h1>
      {levels.map((level) => (
        <section key={level} className="space-y-3">
          <h2 className="text-lg font-bold text-[var(--color-text-soft)]">
            Level {level} · {LEVEL_RANGES[level].title}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {getScenariosByLevel(level).map((s) => (
              <Link key={s.id} href={`/play?scenario=${s.id}`}>
                <Card className="transition-all hover:shadow-[var(--shadow-lift)]">
                  <p className="text-xs font-semibold uppercase text-[var(--color-text-soft)]">
                    #{s.number} · {s.environment}
                  </p>
                  <p className="font-bold text-[var(--color-text)]">{s.title}</p>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <p className="text-center text-sm text-[var(--color-text-soft)]">{ALL_SCENARIOS.length} adventures in all</p>
    </div>
  )
}
