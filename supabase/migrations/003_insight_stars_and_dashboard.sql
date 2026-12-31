-- =============================================================================
-- Migration 003 — Insight Stars, Caregiver Sessions, Safe Space Log
-- LJ Social Navigator
-- =============================================================================

CREATE TABLE insight_stars (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id    UUID NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  game_session_id     UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  scenario_id         TEXT NOT NULL,
  choice_id           TEXT NOT NULL,
  label               TEXT NOT NULL,
  is_double           BOOLEAN NOT NULL DEFAULT FALSE,
  earned_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_insight_stars_child_profile_id ON insight_stars(child_profile_id);
CREATE INDEX idx_insight_stars_scenario_id ON insight_stars(child_profile_id, scenario_id);

-- =============================================================================
-- caregiver_sessions — one row per child per day
-- =============================================================================

CREATE TABLE caregiver_sessions (
  id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id            UUID NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  session_date                DATE NOT NULL DEFAULT CURRENT_DATE,
  scenarios_played            TEXT[] NOT NULL DEFAULT '{}',
  insight_stars_earned        INTEGER NOT NULL DEFAULT 0,
  safe_space_check_triggered  BOOLEAN NOT NULL DEFAULT FALSE,
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (child_profile_id, session_date)
);

CREATE INDEX idx_caregiver_sessions_child_profile_id ON caregiver_sessions(child_profile_id);
CREATE INDEX idx_caregiver_sessions_date ON caregiver_sessions(child_profile_id, session_date DESC);

CREATE TRIGGER caregiver_sessions_updated_at
  BEFORE UPDATE ON caregiver_sessions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- safe_space_log
-- =============================================================================

CREATE TABLE safe_space_log (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id    UUID NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  game_session_id     UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  trigger_reason      TEXT NOT NULL CHECK (trigger_reason IN (
                        'consecutive_negative_choices',
                        'bully_scenario_replays',
                        'sad_checkins_pattern'
                      )),
  triggered_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_safe_space_log_child_profile_id ON safe_space_log(child_profile_id);
