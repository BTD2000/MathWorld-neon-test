-- Restrict authenticated writes to fields used by the MathWorld frontend.
-- System-managed identifiers, timestamps, and authorization fields remain protected.

-- Profiles: users may edit only their username. Role changes must go through
-- the trusted role-management path.
REVOKE INSERT, UPDATE ON TABLE public.profiles FROM authenticated;
REVOKE UPDATE (id, username, created_at, role)
  ON TABLE public.profiles FROM authenticated;
GRANT UPDATE (username) ON TABLE public.profiles TO authenticated;

-- Problems: retain the fields used by authorized problem creation/editing.
-- RLS remains responsible for restricting these operations to admin/host
-- for INSERT and moderator/admin/host for UPDATE.
REVOKE INSERT, UPDATE ON TABLE public.problems FROM authenticated;
REVOKE INSERT (
  id, title, statement, difficulty, created_at, topic, source,
  proposer, tags, proposer_note, see_also
), UPDATE (
  id, title, statement, difficulty, created_at, topic, source,
  proposer, tags, proposer_note, see_also
) ON TABLE public.problems FROM authenticated;

GRANT INSERT (
  title, statement, difficulty, topic, source,
  proposer, tags, proposer_note, see_also
) ON TABLE public.problems TO authenticated;
GRANT UPDATE (
  title, statement, difficulty, topic, source,
  proposer, tags, proposer_note, see_also
) ON TABLE public.problems TO authenticated;

-- Solutions: users may submit solutions and edit only their content/visibility.
-- user_id is assigned by its database default and protected by RLS.
REVOKE INSERT, UPDATE ON TABLE public.solutions FROM authenticated;
REVOKE INSERT (
  id, problem_id, user_id, content, is_public, created_at, updated_at
), UPDATE (
  id, problem_id, user_id, content, is_public, created_at, updated_at
) ON TABLE public.solutions FROM authenticated;

GRANT INSERT (problem_id, content, is_public)
  ON TABLE public.solutions TO authenticated;
GRANT UPDATE (content, is_public)
  ON TABLE public.solutions TO authenticated;
