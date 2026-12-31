// =============================================================================
// Supabase Database Types — mirrors SQL schema
// Must conform to GenericSchema shape: Tables, Views, Functions each required
// Each Table must include Relationships: []
// =============================================================================

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export type AgeRangeEnum = '5-8' | '9-11' | '12-13'
export type ScenarioLevelEnum = '1' | '2' | '3'
export type LjEmotionEnum = 'happy' | 'nervous' | 'confused' | 'sad' | 'frustrated' | 'confident'
export type GameLoopStepEnum =
  | 'scene-intro' | 'pause-moment' | 'investigation' | 'decision'
  | 'outcome' | 'reflection' | 'replay-prompt' | 'emotion-checkin' | 'complete'
export type ChoiceQualityEnum = 'best' | 'okay' | 'poor'
export type SafeSpaceTriggerReason =
  | 'consecutive_negative_choices' | 'bully_scenario_replays' | 'sad_checkins_pattern'

export interface Database {
  public: {
    Tables: {
      caregiver_profiles: {
        Row: { id: string; email: string; created_at: string; updated_at: string }
        Insert: { id: string; email: string; created_at?: string; updated_at?: string }
        Update: { email?: string; updated_at?: string }
        Relationships: []
      }
      child_profiles: {
        Row: { id: string; caregiver_id: string; adventure_name: string; age_range: AgeRangeEnum; created_at: string; updated_at: string }
        Insert: { id?: string; caregiver_id: string; adventure_name: string; age_range: AgeRangeEnum; created_at?: string; updated_at?: string }
        Update: { adventure_name?: string; age_range?: AgeRangeEnum; updated_at?: string }
        Relationships: [{ foreignKeyName: 'child_profiles_caregiver_id_fkey'; columns: ['caregiver_id']; isOneToOne: false; referencedRelation: 'caregiver_profiles'; referencedColumns: ['id'] }]
      }
      child_progress: {
        Row: { id: string; child_profile_id: string; scenarios_completed: string[]; insight_stars_total: number; current_level: ScenarioLevelEnum; last_scenario_id: string | null; last_step: GameLoopStepEnum | null; consecutive_negative_choices: number; consecutive_sad_checkins: number; bully_scenarios_replayed_session: number; created_at: string; updated_at: string }
        Insert: { id?: string; child_profile_id: string; scenarios_completed?: string[]; insight_stars_total?: number; current_level?: ScenarioLevelEnum; last_scenario_id?: string | null; last_step?: GameLoopStepEnum | null; consecutive_negative_choices?: number; consecutive_sad_checkins?: number; bully_scenarios_replayed_session?: number; created_at?: string; updated_at?: string }
        Update: { scenarios_completed?: string[]; insight_stars_total?: number; current_level?: ScenarioLevelEnum; last_scenario_id?: string | null; last_step?: GameLoopStepEnum | null; consecutive_negative_choices?: number; consecutive_sad_checkins?: number; bully_scenarios_replayed_session?: number; updated_at?: string }
        Relationships: [{ foreignKeyName: 'child_progress_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: true; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }]
      }
      game_sessions: {
        Row: { id: string; child_profile_id: string; scenario_id: string; current_step: GameLoopStepEnum; investigation_clues_viewed: string[]; selected_choice_id: string | null; safe_space_check_triggered: boolean; replay_count: number; replay_type: 'immediate' | 'voluntary' | null; started_at: string; completed_at: string | null; updated_at: string }
        Insert: { id?: string; child_profile_id: string; scenario_id: string; current_step?: GameLoopStepEnum; investigation_clues_viewed?: string[]; selected_choice_id?: string | null; safe_space_check_triggered?: boolean; replay_count?: number; replay_type?: 'immediate' | 'voluntary' | null; started_at?: string; completed_at?: string | null; updated_at?: string }
        Update: { current_step?: GameLoopStepEnum; investigation_clues_viewed?: string[]; selected_choice_id?: string | null; safe_space_check_triggered?: boolean; replay_count?: number; replay_type?: 'immediate' | 'voluntary' | null; completed_at?: string | null; updated_at?: string }
        Relationships: [{ foreignKeyName: 'game_sessions_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: false; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }]
      }
      choices_made: {
        Row: { id: string; child_profile_id: string; game_session_id: string; scenario_id: string; choice_id: string; choice_quality: ChoiceQualityEnum; insight_star_earned: boolean; pattern_label: string | null; made_at: string }
        Insert: { id?: string; child_profile_id: string; game_session_id: string; scenario_id: string; choice_id: string; choice_quality: ChoiceQualityEnum; insight_star_earned?: boolean; pattern_label?: string | null; made_at?: string }
        Update: never
        Relationships: [{ foreignKeyName: 'choices_made_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: false; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }, { foreignKeyName: 'choices_made_game_session_id_fkey'; columns: ['game_session_id']; isOneToOne: false; referencedRelation: 'game_sessions'; referencedColumns: ['id'] }]
      }
      emotion_checkin_responses: {
        Row: { id: string; child_profile_id: string; game_session_id: string; scenario_id: string; emotion: LjEmotionEnum; responded_at: string }
        Insert: { id?: string; child_profile_id: string; game_session_id: string; scenario_id: string; emotion: LjEmotionEnum; responded_at?: string }
        Update: never
        Relationships: [{ foreignKeyName: 'emotion_checkin_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: false; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }]
      }
      insight_stars: {
        Row: { id: string; child_profile_id: string; game_session_id: string; scenario_id: string; choice_id: string; label: string; is_double: boolean; earned_at: string }
        Insert: { id?: string; child_profile_id: string; game_session_id: string; scenario_id: string; choice_id: string; label: string; is_double?: boolean; earned_at?: string }
        Update: never
        Relationships: [{ foreignKeyName: 'insight_stars_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: false; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }]
      }
      caregiver_sessions: {
        Row: { id: string; child_profile_id: string; session_date: string; scenarios_played: string[]; insight_stars_earned: number; safe_space_check_triggered: boolean; created_at: string; updated_at: string }
        Insert: { id?: string; child_profile_id: string; session_date?: string; scenarios_played?: string[]; insight_stars_earned?: number; safe_space_check_triggered?: boolean; created_at?: string; updated_at?: string }
        Update: { scenarios_played?: string[]; insight_stars_earned?: number; safe_space_check_triggered?: boolean; updated_at?: string }
        Relationships: [{ foreignKeyName: 'caregiver_sessions_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: false; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }]
      }
      safe_space_log: {
        Row: { id: string; child_profile_id: string; game_session_id: string; trigger_reason: SafeSpaceTriggerReason; triggered_at: string }
        Insert: { id?: string; child_profile_id: string; game_session_id: string; trigger_reason: SafeSpaceTriggerReason; triggered_at?: string }
        Update: never
        Relationships: [{ foreignKeyName: 'safe_space_log_child_profile_id_fkey'; columns: ['child_profile_id']; isOneToOne: false; referencedRelation: 'child_profiles'; referencedColumns: ['id'] }]
      }
    }
    Views: Record<string, never>
    Functions: {
      get_child_dashboard_summary: {
        Args: { p_child_profile_id: string; p_limit?: number }
        Returns: Json
      }
      auth_caregiver_id: {
        Args: Record<string, never>
        Returns: string
      }
    }
  }
}
