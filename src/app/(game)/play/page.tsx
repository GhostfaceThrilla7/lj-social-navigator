import { PlayScreen } from '@/components/game/PlayScreen'
import { getScenarioById, getScenarioByNumber } from '@/data/scenarios'
import { getChildProgressFromDb } from '@/lib/game-engine/session'
import { redirect } from 'next/navigation'

export default async function PlayPage({
  searchParams,
}: { searchParams: Promise<{ scenario?: string; child?: string }> }) {
  const params = await searchParams
  const scenario = params.scenario ? getScenarioById(params.scenario) : getScenarioByNumber(1)
  if (!scenario) redirect('/play/select')

  // When a child is specified, load their real star total server-side.
  // Without a child param the game runs in preview mode (nothing persists).
  let starsTotal = 0
  if (params.child) {
    const progress = await getChildProgressFromDb(params.child)
    if (progress) starsTotal = progress.insightStarsTotal
  }

  return <PlayScreen scenario={scenario} starsTotal={starsTotal} childProfileId={params.child} />
}
