-- =============================================================================
-- Migration 005 — Database Functions & Triggers
-- LJ Social Navigator
-- =============================================================================

-- Auto-create caregiver_profile on auth.users INSERT
CREATE OR REPLACE FUNCTION handle_new_caregiver()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.caregiver_profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_caregiver();

-- Auto-create child_progress row on child_profiles INSERT
CREATE OR REPLACE FUNCTION handle_new_child_profile()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.child_progress (child_profile_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_child_profile_created
  AFTER INSERT ON child_profiles
  FOR EACH ROW EXECUTE FUNCTION handle_new_child_profile();

-- Auto-upsert caregiver_sessions on game_session complete
CREATE OR REPLACE FUNCTION update_caregiver_session()
RETURNS TRIGGER AS $$
BEGIN
  IF OLD.completed_at IS NULL AND NEW.completed_at IS NOT NULL THEN
    INSERT INTO public.caregiver_sessions (
      child_profile_id,
      session_date,
      scenarios_played,
      insight_stars_earned,
      safe_space_check_triggered
    )
    VALUES (
      NEW.child_profile_id,
      CURRENT_DATE,
      ARRAY[NEW.scenario_id],
      0,
      NEW.safe_space_check_triggered
    )
    ON CONFLICT (child_profile_id, session_date)
    DO UPDATE SET
      scenarios_played = array_append(
        caregiver_sessions.scenarios_played,
        NEW.scenario_id
      ),
      safe_space_check_triggered = caregiver_sessions.safe_space_check_triggered
                                   OR NEW.safe_space_check_triggered,
      updated_at = NOW();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_game_session_completed
  AFTER UPDATE ON game_sessions
  FOR EACH ROW EXECUTE FUNCTION update_caregiver_session();

-- Auto-increment star totals on insight_stars INSERT
CREATE OR REPLACE FUNCTION increment_session_stars()
RETURNS TRIGGER AS $$
DECLARE
  star_value INTEGER;
BEGIN
  star_value := CASE WHEN NEW.is_double THEN 2 ELSE 1 END;

  -- Upsert: stars are earned mid-scenario, often BEFORE the daily session row
  -- exists (that row is otherwise created on scenario completion). A plain
  -- UPDATE would silently hit zero rows and lose the count.
  INSERT INTO public.caregiver_sessions (
    child_profile_id, session_date, scenarios_played, insight_stars_earned
  )
  VALUES (NEW.child_profile_id, CURRENT_DATE, '{}', star_value)
  ON CONFLICT (child_profile_id, session_date)
  DO UPDATE SET
    insight_stars_earned = caregiver_sessions.insight_stars_earned + star_value,
    updated_at = NOW();

  UPDATE public.child_progress
  SET
    insight_stars_total = insight_stars_total + star_value,
    updated_at = NOW()
  WHERE
    child_profile_id = NEW.child_profile_id;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_insight_star_earned
  AFTER INSERT ON insight_stars
  FOR EACH ROW EXECUTE FUNCTION increment_session_stars();

-- get_child_dashboard_summary — single call for the dashboard
CREATE OR REPLACE FUNCTION get_child_dashboard_summary(
  p_child_profile_id UUID,
  p_limit INTEGER DEFAULT 10
)
RETURNS JSON AS $$
DECLARE
  result JSON;
BEGIN
  SELECT json_build_object(
    'progress', (
      SELECT row_to_json(cp)
      FROM child_progress cp
      WHERE cp.child_profile_id = p_child_profile_id
    ),
    'recentSessions', (
      SELECT json_agg(s ORDER BY s.session_date DESC)
      FROM (
        SELECT *
        FROM caregiver_sessions
        WHERE child_profile_id = p_child_profile_id
        ORDER BY session_date DESC
        LIMIT p_limit
      ) s
    ),
    'recentEmotions', (
      SELECT json_agg(e ORDER BY e.responded_at DESC)
      FROM (
        SELECT scenario_id, emotion, responded_at
        FROM emotion_checkin_responses
        WHERE child_profile_id = p_child_profile_id
        ORDER BY responded_at DESC
        LIMIT 20
      ) e
    ),
    'safeSpaceLog', (
      SELECT json_agg(ssl ORDER BY ssl.triggered_at DESC)
      FROM safe_space_log ssl
      WHERE ssl.child_profile_id = p_child_profile_id
    )
  ) INTO result;

  RETURN result;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;
