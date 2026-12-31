'use server'
// =============================================================================
// Child Profile Server Actions
// =============================================================================
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import type { AgeRange } from '@/types'

export type ChildProfileActionState = { error?: string; success?: boolean; childId?: string } | undefined

const VALID_AGE_RANGES: AgeRange[] = ['5-8', '9-11', '12-13']

export async function createChildProfile(
  _prevState: ChildProfileActionState,
  formData: FormData
): Promise<ChildProfileActionState> {
  const adventureName = String(formData.get('adventureName') ?? '').trim()
  const ageRange = String(formData.get('ageRange') ?? '') as AgeRange

  if (!adventureName) return { error: 'Please choose an adventure name.' }
  if (adventureName.length > 20) return { error: 'Adventure name must be 20 characters or fewer.' }
  if (!VALID_AGE_RANGES.includes(ageRange)) return { error: 'Please select an age range.' }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'You must be signed in.' }

  const { data, error } = await supabase
    .from('child_profiles')
    .insert({ caregiver_id: user.id, adventure_name: adventureName, age_range: ageRange })
    .select('id')
    .single()

  if (error) return { error: error.message }
  revalidatePath('/caregiver')
  return { success: true, childId: data.id }
}

export async function deleteChildProfile(childId: string): Promise<{ error?: string; success?: boolean }> {
  const supabase = await createClient()
  const { error } = await supabase.from('child_profiles').delete().eq('id', childId)
  if (error) return { error: error.message }
  revalidatePath('/caregiver')
  return { success: true }
}
