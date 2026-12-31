-- =============================================================================
-- Migration 004 — Row Level Security (RLS)
-- Child data is protected at the database level.
-- =============================================================================

ALTER TABLE caregiver_profiles         ENABLE ROW LEVEL SECURITY;
ALTER TABLE child_profiles             ENABLE ROW LEVEL SECURITY;
ALTER TABLE child_progress             ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_sessions              ENABLE ROW LEVEL SECURITY;
ALTER TABLE choices_made               ENABLE ROW LEVEL SECURITY;
ALTER TABLE emotion_checkin_responses  ENABLE ROW LEVEL SECURITY;
ALTER TABLE insight_stars              ENABLE ROW LEVEL SECURITY;
ALTER TABLE caregiver_sessions         ENABLE ROW LEVEL SECURITY;
ALTER TABLE safe_space_log             ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION auth_caregiver_id()
RETURNS UUID AS $$
  SELECT id FROM caregiver_profiles WHERE id = auth.uid()
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- caregiver_profiles
CREATE POLICY "Caregiver: read own profile"
  ON caregiver_profiles FOR SELECT USING (id = auth.uid());
CREATE POLICY "Caregiver: update own profile"
  ON caregiver_profiles FOR UPDATE USING (id = auth.uid());
CREATE POLICY "Caregiver: insert own profile on signup"
  ON caregiver_profiles FOR INSERT WITH CHECK (id = auth.uid());
CREATE POLICY "Caregiver: delete own profile"
  ON caregiver_profiles FOR DELETE USING (id = auth.uid());

-- child_profiles
CREATE POLICY "Caregiver: read own children"
  ON child_profiles FOR SELECT USING (caregiver_id = auth.uid());
CREATE POLICY "Caregiver: insert child under own account"
  ON child_profiles FOR INSERT WITH CHECK (caregiver_id = auth.uid());
CREATE POLICY "Caregiver: update own children"
  ON child_profiles FOR UPDATE USING (caregiver_id = auth.uid());
CREATE POLICY "Caregiver: delete own children"
  ON child_profiles FOR DELETE USING (caregiver_id = auth.uid());

-- child_progress
CREATE POLICY "Caregiver: read own child progress"
  ON child_progress FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert child progress"
  ON child_progress FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: update child progress"
  ON child_progress FOR UPDATE USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );

-- game_sessions
CREATE POLICY "Caregiver: read own child game sessions"
  ON game_sessions FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert child game sessions"
  ON game_sessions FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: update child game sessions"
  ON game_sessions FOR UPDATE USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );

-- choices_made
CREATE POLICY "Caregiver: read own child choices"
  ON choices_made FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert child choices"
  ON choices_made FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );

-- emotion_checkin_responses
CREATE POLICY "Caregiver: read own child emotion responses"
  ON emotion_checkin_responses FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert child emotion responses"
  ON emotion_checkin_responses FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );

-- insight_stars
CREATE POLICY "Caregiver: read own child insight stars"
  ON insight_stars FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert child insight stars"
  ON insight_stars FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );

-- caregiver_sessions
CREATE POLICY "Caregiver: read own child sessions"
  ON caregiver_sessions FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert child session"
  ON caregiver_sessions FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: update child session"
  ON caregiver_sessions FOR UPDATE USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );

-- safe_space_log
CREATE POLICY "Caregiver: read own child safe space log"
  ON safe_space_log FOR SELECT USING (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
CREATE POLICY "Caregiver: insert safe space log"
  ON safe_space_log FOR INSERT WITH CHECK (
    child_profile_id IN (SELECT id FROM child_profiles WHERE caregiver_id = auth.uid())
  );
