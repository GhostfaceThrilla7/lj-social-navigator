import { NextRequest, NextResponse } from 'next/server'
import { getChildProgressFromDb } from '@/lib/game-engine'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const childProfileId = req.nextUrl.searchParams.get('childProfileId')
  if (!childProfileId) return NextResponse.json({ error: 'Missing childProfileId' }, { status: 400 })
  const progress = await getChildProgressFromDb(childProfileId)
  if (!progress) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ progress })
}
