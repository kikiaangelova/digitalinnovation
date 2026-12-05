DROP POLICY IF EXISTS "Users view own cohort" ON public.cohorts;
CREATE POLICY "Users view own cohort" ON public.cohorts FOR SELECT TO authenticated
USING (
  id IN (SELECT p.cohort_id FROM public.profiles p WHERE p.user_id = (select auth.uid()))
);