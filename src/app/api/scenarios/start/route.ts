import { NextRequest, NextResponse } from 'next/server'
import { getScenarioById } from '@/data/scenarios'
import { createGameSession } from '@/lib/game-engine/session'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  // Auth: only signed-in caregivers may create sessions
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body: { childProfileId?: string; scenarioId?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  const { childProfileId, scenarioId } = body
  if (!childProfileId || !scenarioId) {
    return NextResponse.json({ error: 'Missing childProfileId or scenarioId' }, { status: 400 })
  }
  const scenario = getScenarioById(scenarioId)
  if (!scenario) return NextResponse.json({ error: 'Scenario not found' }, { status: 404 })

  // Ownership: RLS scopes this query to the caller's own children.
  // If the child isn't theirs, this returns nothing and we stop here.
  const { data: child } = await supabase
    .from('child_profiles').select('id').eq('id', childProfileId).single()
  if (!child) return NextResponse.json({ error: 'Child profile not found' }, { status: 404 })

  const sessionId = await createGameSession(childProfileId, scenarioId)
  if (!sessionId) return NextResponse.json({ error: 'Could not create session' }, { status: 500 })

  return NextResponse.json({ sessionId, scenario })
}
