// =============================================================================
// Auth & Profile Queries — read helpers
// =============================================================================
import { createClient } from '@/lib/supabase/server'
import type { CaregiverProfile, ChildProfile } from '@/types'

export async function getCurrentCaregiver(): Promise<CaregiverProfile | null> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null
  const { data } = await supabase.from('caregiver_profiles').select('*').eq('id', user.id).single()
  if (!data) return null
  return { id: data.id, email: data.email, createdAt: data.created_at }
}

export async function getChildProfiles(): Promise<ChildProfile[]> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []
  const { data } = await supabase
    .from('child_profiles')
    .select('*')
    .eq('caregiver_id', user.id)
    .order('created_at', { ascending: true })
  if (!data) return []
  return data.map((c) => ({
    id: c.id, caregiverId: c.caregiver_id, adventureName: c.adventure_name,
    ageRange: c.age_range, createdAt: c.created_at,
  }))
}

export async function getChildProfile(childId: string): Promise<ChildProfile | null> {
  const supabase = await createClient()
  const { data } = await supabase.from('child_profiles').select('*').eq('id', childId).single()
  if (!data) return null
  return {
    id: data.id, caregiverId: data.caregiver_id, adventureName: data.adventure_name,
    ageRange: data.age_range, createdAt: data.created_at,
  }
}
