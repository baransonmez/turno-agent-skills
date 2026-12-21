---
name: explain-conflict
description: Explain a merge conflict: which commits clash, what each side wanted, and who to ask. Resolve nothing.
---

# Explain a conflict

## Input (`.turno/input.json`)

```json
{
  "kind": "conflict_explanation",
  "pr": { "key": "PAY/ledger#12", "branch": "feature/…" },
  "target_branch": "main",
  "conflicts": [
    {
      "path": "src/…/Sync.java",
      "ranges": [[2, 6]],
      "ours":   [["9f1c2ab…", "Deniz", "Read the timeout from config"]],
      "theirs": [["4be77c1…", "Murat", "Raise the timeout to 60 s"]]
    }
  ]
}
```

The files contain the conflict markers; read them.

## How

- For each conflict: what the PR's side changed, what the target branch changed, and why they clash.
- Say who wrote the other side, so the author knows who to ask. Don't pick a winner unless one side clearly includes the other.
- Never resolve the conflict and never edit files.

## Output (`.turno/output.json`)

```json
{
  "status": "done",
  "summary": "One conflict in Sync.java: both sides changed the timeout.",
  "findings": [
    { "severity": "medium", "title": "Both sides changed the timeout",
      "body": "Your branch reads it from config; main raised the hard-coded value to 60 s (Murat). Keeping config and setting its default to 60 s keeps both.",
      "cite": { "type": "diff_line", "path": "src/…/Sync.java", "line": 3 } },
    { "severity": "low", "title": "The other side", "body": "Raised to 60 s for the batch jobs.", "cite": { "type": "commit", "id": "4be77c1" } }
  ]
}
```

A `diff_line` must be inside a conflict range of that file; a `commit` must be one of the listed commits. Anything else is dropped.
