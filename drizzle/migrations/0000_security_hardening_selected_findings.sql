-- 1. Question RPCs: published-only (or admin), signed-in only
CREATE OR REPLACE FUNCTION public.get_player_assessment_questions(_assessment_id uuid)
 RETURNS TABLE(id uuid, question_order integer, type text, prompt text, options jsonb, points integer, competency_id uuid)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT aq.id, aq.question_order, aq.type, aq.prompt, aq.options, aq.points, aq.competency_id
  FROM assessment_questions aq
  WHERE aq.assessment_id = _assessment_id
    AND auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM assessments a
      WHERE a.id = _assessment_id
        AND (a.published = true OR has_role(auth.uid(), 'admin'))
    )
  ORDER BY aq.question_order;
$function$;

CREATE OR REPLACE FUNCTION public.get_player_questions(_case_study_id uuid)
 RETURNS TABLE(id uuid, case_step_id uuid, question_order integer, type text, prompt text, prompt_bg text, options jsonb, points integer)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT q.id, q.case_step_id, q.question_order, q.type::text, q.prompt, q.prompt_bg, q.options, q.points
  FROM questions q
  JOIN case_steps cs ON cs.id = q.case_step_id
  JOIN case_studies c ON c.id = cs.case_study_id
  WHERE cs.case_study_id = _case_study_id
    AND auth.uid() IS NOT NULL
    AND (c.published = true OR has_role(auth.uid(), 'admin'))
  ORDER BY q.question_order;
$function$;

CREATE OR REPLACE FUNCTION public.get_assessment_results_questions(_assessment_id uuid)
 RETURNS TABLE(id uuid, prompt text, type text, points integer, correct_answer text, model_answer text, competency_id uuid, question_order integer)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT 
    aq.id, aq.prompt, aq.type, aq.points,
    CASE WHEN EXISTS (
      SELECT 1 FROM submissions s 
      WHERE s.assessment_id = _assessment_id 
        AND s.user_id = auth.uid() 
        AND s.is_draft = false
    ) OR has_role(auth.uid(), 'admin') THEN aq.correct_answer ELSE NULL END,
    CASE WHEN EXISTS (
      SELECT 1 FROM submissions s 
      WHERE s.assessment_id = _assessment_id 
        AND s.user_id = auth.uid() 
        AND s.is_draft = false
    ) OR has_role(auth.uid(), 'admin') THEN aq.model_answer ELSE NULL END,
    aq.competency_id,
    aq.question_order
  FROM assessment_questions aq
  WHERE aq.assessment_id = _assessment_id
    AND auth.uid() IS NOT NULL
    AND EXISTS (
      SELECT 1 FROM assessments a
      WHERE a.id = _assessment_id
        AND (a.published = true OR has_role(auth.uid(), 'admin'))
    )
  ORDER BY aq.question_order
$function$;

CREATE OR REPLACE FUNCTION public.get_case_results_questions(_case_study_id uuid)
 RETURNS TABLE(id uuid, case_step_id uuid, prompt text, type text, points integer, correct_answer text, model_answer text, rubric text, question_order integer)
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT 
    q.id, q.case_step_id, q.prompt, q.type::text, q.points,
    CASE WHEN EXISTS (
      SELECT 1 FROM submissions s 
      WHERE s.case_study_id = _case_study_id 
        AND s.user_id = auth.uid() 
        AND s.is_draft = false
    ) OR has_role(auth.uid(), 'admin') THEN q.correct_answer ELSE NULL END,
    CASE WHEN EXISTS (
      SELECT 1 FROM submissions s 
      WHERE s.case_study_id = _case_study_id 
        AND s.user_id = auth.uid() 
        AND s.is_draft = false
    ) OR has_role(auth.uid(), 'admin') THEN q.model_answer ELSE NULL END,
    CASE WHEN EXISTS (
      SELECT 1 FROM submissions s 
      WHERE s.case_study_id = _case_study_id 
        AND s.user_id = auth.uid() 
        AND s.is_draft = false
    ) OR has_role(auth.uid(), 'admin') THEN q.rubric ELSE NULL END,
    q.question_order
  FROM questions q
  JOIN case_steps cs ON cs.id = q.case_step_id
  JOIN case_studies c ON c.id = cs.case_study_id
  WHERE cs.case_study_id = _case_study_id
    AND auth.uid() IS NOT NULL
    AND (c.published = true OR has_role(auth.uid(), 'admin'))
  ORDER BY q.question_order
$function$;

REVOKE EXECUTE ON FUNCTION public.get_player_assessment_questions(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_player_questions(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_assessment_results_questions(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_case_results_questions(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_player_assessment_questions(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_player_questions(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_assessment_results_questions(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.get_case_results_questions(uuid) TO authenticated, service_role;

-- 2. has_role: a signed-in caller may only test their own id (admins and backend contexts may test anyone)
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean
 LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role
  ) AND (
    auth.uid() IS NULL
    OR _user_id = auth.uid()
    OR EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role = 'admin'::app_role)
  )
$function$;

-- 3. responses: grading fields are server/admin-only
CREATE OR REPLACE FUNCTION public.protect_response_grading()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.score := NULL;
    NEW.feedback := NULL;
    NEW.auto_graded := false;
  ELSE
    NEW.score := OLD.score;
    NEW.feedback := OLD.feedback;
    NEW.auto_graded := OLD.auto_graded;
    NEW.submission_id := OLD.submission_id;
    NEW.question_id := OLD.question_id;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.protect_response_grading() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_protect_response_grading ON public.responses;
CREATE TRIGGER trg_protect_response_grading BEFORE INSERT OR UPDATE ON public.responses
  FOR EACH ROW EXECUTE FUNCTION public.protect_response_grading();

-- 4. submissions: score / submitted state are server/admin-only; only published content
CREATE OR REPLACE FUNCTION public.protect_submission_grading()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'INSERT' THEN
    NEW.total_score := NULL;
    NEW.max_score := NULL;
    NEW.is_draft := true;
    NEW.submitted_at := NULL;
    IF EXISTS (SELECT 1 FROM public.case_studies c WHERE c.id = NEW.case_study_id AND c.published = false) THEN
      RAISE EXCEPTION 'case is not available' USING ERRCODE = '42501';
    END IF;
    IF NEW.assessment_id IS NOT NULL THEN
      IF NOT EXISTS (SELECT 1 FROM public.assessments a WHERE a.id = NEW.assessment_id AND a.published = true) THEN
        RAISE EXCEPTION 'assessment is not available' USING ERRCODE = '42501';
      END IF;
    ELSIF NOT EXISTS (SELECT 1 FROM public.case_studies c WHERE c.id = NEW.case_study_id AND c.published = true) THEN
      RAISE EXCEPTION 'case is not available' USING ERRCODE = '42501';
    END IF;
  ELSE
    NEW.total_score := OLD.total_score;
    NEW.max_score := OLD.max_score;
    NEW.submitted_at := OLD.submitted_at;
    NEW.case_study_id := OLD.case_study_id;
    NEW.assessment_id := OLD.assessment_id;
    NEW.user_id := OLD.user_id;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.protect_submission_grading() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_protect_submission_grading ON public.submissions;
CREATE TRIGGER trg_protect_submission_grading BEFORE INSERT OR UPDATE ON public.submissions
  FOR EACH ROW EXECUTE FUNCTION public.protect_submission_grading();

-- 5. case_sessions: completion requires a graded submission; client XP value is capped
CREATE OR REPLACE FUNCTION public.protect_case_session_credit()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_cap integer := 50; -- maximum XP a learner can earn from case startup notes
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' THEN
    v_cap := GREATEST(v_cap, COALESCE(OLD.xp_earned, 0));
    NEW.user_id := OLD.user_id;
    NEW.case_id := OLD.case_id;
  END IF;
  NEW.xp_earned := LEAST(GREATEST(COALESCE(NEW.xp_earned, 0), 0), v_cap);
  IF NEW.completion_status = 'completed' AND NOT EXISTS (
    SELECT 1 FROM public.submissions s
    WHERE s.user_id = NEW.user_id AND s.case_study_id = NEW.case_id AND s.is_draft = false
  ) THEN
    NEW.completion_status := 'in_progress';
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.protect_case_session_credit() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_protect_case_session_credit ON public.case_sessions;
CREATE TRIGGER trg_protect_case_session_credit BEFORE INSERT OR UPDATE ON public.case_sessions
  FOR EACH ROW EXECUTE FUNCTION public.protect_case_session_credit();

-- 6. startup_projects: submission requires all nine sections; submitted_at is set by the database
CREATE OR REPLACE FUNCTION public.protect_startup_submission()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_was_submitted boolean := false;
  v_old_submitted_at timestamptz := NULL;
BEGIN
  IF auth.uid() IS NULL OR public.has_role(auth.uid(), 'admin'::app_role) THEN
    RETURN NEW;
  END IF;
  IF TG_OP = 'UPDATE' THEN
    v_was_submitted := COALESCE(OLD.is_submitted, false);
    v_old_submitted_at := OLD.submitted_at;
  END IF;
  IF NEW.is_submitted AND NOT v_was_submitted THEN
    IF NOT (
      length(regexp_replace(COALESCE(NEW.problem, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.industry_analysis, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.competitor_analysis, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.customer, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.value_proposition, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.digital_product, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.business_model, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.growth_strategy, ''), '^\s+|\s+$', '', 'g')) > 20 AND
      length(regexp_replace(COALESCE(NEW.final_pitch, ''), '^\s+|\s+$', '', 'g')) > 20
    ) THEN
      RAISE EXCEPTION 'all project sections must be completed before submitting' USING ERRCODE = '22023';
    END IF;
    NEW.submitted_at := now();
  ELSE
    NEW.submitted_at := v_old_submitted_at;
  END IF;
  RETURN NEW;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.protect_startup_submission() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_protect_startup_submission ON public.startup_projects;
CREATE TRIGGER trg_protect_startup_submission BEFORE INSERT OR UPDATE ON public.startup_projects
  FOR EACH ROW EXECUTE FUNCTION public.protect_startup_submission();

-- 7. teams: creator must still be a member to edit; secure join codes rotated on member removal
DROP POLICY IF EXISTS "Team owners update team" ON public.teams;
CREATE POLICY "Team owners update team" ON public.teams FOR UPDATE TO authenticated
USING (
  (select public.has_role((select auth.uid()), 'admin'::app_role))
  OR EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.team_id = teams.id AND tm.user_id = (select auth.uid())
      AND (tm.role = ANY (ARRAY['lead'::text, 'owner'::text]) OR teams.created_by = (select auth.uid()))
  )
)
WITH CHECK (
  (select public.has_role((select auth.uid()), 'admin'::app_role))
  OR EXISTS (
    SELECT 1 FROM public.team_members tm
    WHERE tm.team_id = teams.id AND tm.user_id = (select auth.uid())
      AND (tm.role = ANY (ARRAY['lead'::text, 'owner'::text]) OR teams.created_by = (select auth.uid()))
  )
);

ALTER TABLE public.teams ALTER COLUMN join_code SET DEFAULT encode(extensions.gen_random_bytes(6), 'hex');

CREATE OR REPLACE FUNCTION public.rotate_team_join_code()
 RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
BEGIN
  UPDATE public.teams
  SET join_code = encode(extensions.gen_random_bytes(6), 'hex')
  WHERE id = OLD.team_id;
  RETURN OLD;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.rotate_team_join_code() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS trg_rotate_team_join_code ON public.team_members;
CREATE TRIGGER trg_rotate_team_join_code AFTER DELETE ON public.team_members
  FOR EACH ROW EXECUTE FUNCTION public.rotate_team_join_code();

-- 8. classrooms: secure class codes; join only via code; removal requires a current teacher role
CREATE OR REPLACE FUNCTION public.generate_class_code()
 RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code TEXT := '';
  bytes bytea;
  i INT;
BEGIN
  IF auth.uid() IS NULL
     OR NOT (public.has_role(auth.uid(), 'admin'::app_role)
             OR public.has_role(auth.uid(), 'teacher_verified'::app_role)) THEN
    RAISE EXCEPTION 'permission denied: only admins or verified teachers can generate class codes'
      USING ERRCODE = '42501';
  END IF;

  bytes := extensions.gen_random_bytes(6);
  FOR i IN 0..5 LOOP
    code := code || substr(chars, (get_byte(bytes, i) % 32) + 1, 1);
  END LOOP;
  IF EXISTS (SELECT 1 FROM public.classrooms WHERE class_code = code) THEN
    RETURN public.generate_class_code();
  END IF;
  RETURN code;
END;
$function$;

DROP POLICY IF EXISTS "Student can join classroom" ON public.classroom_students;

DROP POLICY IF EXISTS "Teacher removes classroom students" ON public.classroom_students;
CREATE POLICY "Teacher removes classroom students" ON public.classroom_students FOR DELETE TO authenticated
USING (
  ((select public.has_role((select auth.uid()), 'teacher_verified'::app_role))
    OR (select public.has_role((select auth.uid()), 'admin'::app_role)))
  AND EXISTS (
    SELECT 1 FROM public.classrooms
    WHERE classrooms.id = classroom_students.classroom_id AND classrooms.teacher_id = (select auth.uid())
  )
);

-- 9. cohorts: only own cohort (admins keep full access through the existing admin policy)
DROP POLICY IF EXISTS "Cohorts viewable by authenticated users" ON public.cohorts;
CREATE POLICY "Users view own cohort" ON public.cohorts FOR SELECT TO authenticated
USING (
  id IN (SELECT cm.cohort_id FROM public.cohort_members cm WHERE cm.user_id = (select auth.uid()))
  OR id IN (SELECT p.cohort_id FROM public.profiles p WHERE p.user_id = (select auth.uid()))
);