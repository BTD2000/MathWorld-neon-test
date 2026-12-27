-- Restrict authenticated users to submitting suggestion content only.
-- Review state and approval metadata must be writable only by trusted review
-- paths (for example, the SECURITY DEFINER review_problem_suggestion RPC).

REVOKE INSERT ON TABLE public.problem_suggestions FROM authenticated;

GRANT INSERT (
  title,
  statement,
  difficulty,
  topic,
  source,
  proposer,
  tags,
  proposer_note,
  see_also,
  suggested_by
) ON TABLE public.problem_suggestions TO authenticated;
