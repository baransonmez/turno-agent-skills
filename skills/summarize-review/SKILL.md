---
name: summarize-review
description: Turn every open comment of a "Needs work" review into one checklist for the author.
---

# Summarize a review

## Input (`.turno/input.json`)

```json
{
  "kind": "checklist",
  "pr": { "key": "PAY/ledger#12", "title": "…" },
  "comments": [ { "id": 501, "author": "Ayşe", "text": "…", "path": "…", "line": 42 } ]
}
```

## What to do

- One entry per thing the author has to do or answer. Merge duplicates.
- Phrase each as an action: "Rename `x` to `attempts`", "Answer: do we need the retry?".
- Skip comments from bots and CI.

## Output (`.turno/output.json`)

```json
{
  "status": "done",
  "summary": "Three things before re-review.",
  "checklist": [ { "text": "Extract the timeout into config", "comment_id": 530 } ]
}
```

Every `comment_id` must be one of the input's comment ids. Entries pointing elsewhere are dropped.
