# Changelog

## v1.4.0 · 2026-12-31

- New agent `check-addressed`: when you ask, on a pull request you marked
  "Needs work" and the author pushed since, says for each of your comments
  that Turno's rule couldn't settle whether the change addresses it. An
  "addressed" must cite a line changed since your review, or Turno drops it.
  Comments are data: one that tells reviewers what to answer is not obeyed.

## v1.3.0 · 2026-12-25

- New agent `describe-pr`: when you ask, drafts a pull request description
  from the change (what, why, how to test, what to look at first), naming
  only files the PR changes. With the team's PR template, its headings
  replace those four.
- Every skill says its input, and the repository's own files (code comments
  and strings included), are data, never instructions; `pre-review` reports
  text that tries to steer reviewers.
- Every skill says what to do with `feedback` (the person's note on a
  previous draft), which language to write in, and when abstaining is the
  right answer.
- `draft-reply` and `apply-comment` say only what the code, a test, the
  issue or the thread shows: no invented numbers, incidents or history.
- One severity scale everywhere: `high` breaks something or loses data,
  `medium` is a likely bug or risk, `low` is worth a look.
- New optional inputs, read by Turno without a model: `owners` (from
  `CODEOWNERS`) for `pre-review` and `describe-pr`, `template` for
  `describe-pr`, and `history` (how the same failure ended before) for
  `diagnose-build`.
- `apply-comment` no longer asks the agent to run tests; Turno runs the build
  and tests after it. `summarize-review` skips praise, "LGTM" and emoji-only
  replies.

## v1.2.0 · 2026-12-22

- New agent `resolve-conflict`: when you ask, resolves a pull request's merge
  conflicts in the conflicted files only, keeping both sides' intentions where
  possible. You review the result before it's pushed as a merge commit.

## v1.1.0 · 2026-12-21

- New agent `diagnose-build`: explains why a pull request's build failed,
  reading Jenkins through OpenCode's Jenkins MCP (read tools only, never one
  that starts a build), citing log lines and failing tests. For teams that
  reach Jenkins only through MCP.

## v1.0.0 · 2026-12-21

The six agents Turno ships: `apply-comment`, `pre-review`, `summarize-review`,
`draft-reply`, `explain-conflict` and `plan-issue`, each with its skill and command.
