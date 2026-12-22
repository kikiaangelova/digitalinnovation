-- The app reads challenges only through the generate-challenge and submit-challenge
-- backend functions, which hide the model reasoning until a learner has answered.
-- Direct table reads by every signed-in user exposed correct_reasoning up front.
DROP POLICY IF EXISTS "Challenges viewable by authenticated" ON public.challenges;
-- Admin access stays through the existing "Admins manage challenges" policy.