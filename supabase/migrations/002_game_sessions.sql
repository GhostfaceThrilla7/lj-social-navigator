-- =============================================================================
-- Migration 002 — Game Sessions & Activity
-- LJ Social Navigator
-- =============================================================================
-- Tables: game_sessions, choices_made, emotion_checkin_responses
-- =============================================================================

CREATE TABLE game_sessions (
  id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id            UUID NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  scenario_id                 TEXT NOT NULL,
  current_step                game_loop_step NOT NULL DEFAULT 'scene-intro',
  investigation_clues_viewed  TEXT[] NOT NULL DEFAULT '{}',
  selected_choice_id          TEXT,
  safe_space_check_triggered  BOOLEAN NOT NULL DEFAULT FALSE,
  replay_count                INTEGER NOT NULL DEFAULT 0,
  replay_type                 TEXT CHECK (replay_type IN ('immediate', 'voluntary')),
  started_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at                TIMESTAMPTZ,
  updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_game_sessions_child_profile_id ON game_sessions(child_profile_id);
CREATE INDEX idx_game_sessions_scenario_id ON game_sessions(scenario_id);
CREATE INDEX idx_game_sessions_child_scenario ON game_sessions(child_profile_id, scenario_id);

CREATE TRIGGER game_sessions_updated_at
  BEFORE UPDATE ON game_sessions
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================================================
-- choices_made
-- Every choice a child makes, across all sessions.
-- =============================================================================

CREATE TABLE choices_made (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id    UUID NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  game_session_id     UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  scenario_id         TEXT NOT NULL,
  choice_id           TEXT NOT NULL,
  choice_quality      choice_quality NOT NULL,
  insight_star_earned BOOLEAN NOT NULL DEFAULT FALSE,
  pattern_label       TEXT,
  made_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_choices_made_child_profile_id ON choices_made(child_profile_id);
CREATE INDEX idx_choices_made_game_session_id ON choices_made(game_session_id);
CREATE INDEX idx_choices_made_child_scenario ON choices_made(child_profile_id, scenario_id);

-- =============================================================================
-- emotion_checkin_responses
-- Records child's emotion check-in responses (always about LJ, never the child).
-- =============================================================================

CREATE TABLE emotion_checkin_responses (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  child_profile_id    UUID NOT NULL REFERENCES child_profiles(id) ON DELETE CASCADE,
  game_session_id     UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  scenario_id         TEXT NOT NULL,
  emotion             lj_emotion NOT NULL,
  responded_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_emotion_checkin_child_profile_id ON emotion_checkin_responses(child_profile_id);
CREATE INDEX idx_emotion_checkin_game_session_id ON emotion_checkin_responses(game_session_id);
