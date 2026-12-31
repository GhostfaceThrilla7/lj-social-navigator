-- =============================================================================
-- Migration 001 — Core Schema
-- LJ Social Navigator
-- =============================================================================
-- Tables: enums, caregiver_profiles, child_profiles, child_progress
-- =============================================================================

-- --- Enums ---

CREATE TYPE age_range AS ENUM ('5-8', '9-11', '12-13');

CREATE TYPE scenario_level AS ENUM ('1', '2', '3');

CREATE TYPE scenario_category AS ENUM (
  'friendship',
  'compliments',
  'bullying',
  'peer-pressure',
  'manipulation',
  'honesty',
  'kindness',
  'emotional-regulation',
  'personal-space',
  'boy-girl-relationships'
);

CREATE TYPE scenario_environment AS ENUM (
  'classroom',
  'lunchroom',
  'playground'
);

CREATE TYPE lj_emotion AS ENUM (
  'happy',
  'nervous',
  'confused',
  'sad',
  'frustrated',
  'confident'
);

CREATE TYPE game_loop_step AS ENUM (
  'scene-intro',
  'pause-moment',
  'investigation',
  'decision',
  'outcome',
  'reflection',
  'replay-prompt',
  'emotion-checkin',
  'complete'
);

CREATE TYPE choice_quality AS ENUM ('best', 'okay', 'poor');

-- =============================================================================
-- caregiver_profiles
-- Linked 1:1 to Supabase auth.users
-- Primary account holder — gates all child data
-- =============================================================================

CREATE TABLE caregiver_profiles (
  id            UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER caregiver_profiles_updated_at
  BEFORE UPDATE ON caregiver_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- child_profiles
-- Belongs to a caregiver. Stores adventure name (NOT real name) and age range.
-- =============================================================================

CREATE TABLE child_profiles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  caregiver_id    UUID NOT NULL REFERENCES caregiver_profiles(id) ON DELETE CASCADE,
  adventure_name  TEXT NOT NULL CHECK (char_length(adventure_name) BETWEEN 1 AND 20),
  age_range       age_range NOT NULL,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_child_profiles_caregiver_id ON child_profiles(caregiver_id);

CREATE TRIGGER child_profiles_updated_at
  BEFORE UPDATE ON child_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- child_progress
-- One row per child. Tracks game state, save position, safe space counters.
-- =============================================================================

CREATE TABLE child_progress (
  id                                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id                    UUID NOT NULL UNIQUE REFERENCES child_profiles(id) ON DELETE CASCADE,
  scenarios_completed                 TEXT[] NOT NULL DEFAULT '{}',
  insight_stars_total                 INTEGER NOT NULL DEFAULT 0 CHECK (insight_stars_total >= 0),
  current_level                       scenario_level NOT NULL DEFAULT '1',
  last_scenario_id                    TEXT,
  last_step                           game_loop_step,
  -- Safe space check counters
  consecutive_negative_choices        INTEGER NOT NULL DEFAULT 0,
  consecutive_sad_checkins            INTEGER NOT NULL DEFAULT 0,
  bully_scenarios_replayed_session    INTEGER NOT NULL DEFAULT 0,
  created_at                          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_child_progress_child_profile_id ON child_progress(child_profile_id);

CREATE TRIGGER child_progress_updated_at
  BEFORE UPDATE ON child_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
