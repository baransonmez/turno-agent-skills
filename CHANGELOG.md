# Changelog

## v1.1.0 · 2026-12-21

- New agent `diagnose-build`: explains why a pull request's build failed,
  reading Jenkins through OpenCode's Jenkins MCP (read tools only, never one
  that starts a build), citing log lines and failing tests. For teams that
  reach Jenkins only through MCP.

## v1.0.0 · 2026-12-21

The six agents Turno ships: `apply-comment`, `pre-review`, `summarize-review`,
`draft-reply`, `explain-conflict` and `plan-issue`, each with its skill and command.
