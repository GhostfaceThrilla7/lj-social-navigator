import { NextRequest, NextResponse } from 'next/server'
import { getDashboardData } from '@/lib/dashboard/queries'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const childProfileId = req.nextUrl.searchParams.get('childProfileId')
  if (!childProfileId) return NextResponse.json({ error: 'Missing childProfileId' }, { status: 400 })
  const data = await getDashboardData(childProfileId)
  return NextResponse.json(data)
}
