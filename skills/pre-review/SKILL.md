---
name: pre-review
description: Before a human review, say where to start and what's risky, citing exact diff lines.
---

# Pre-review

## Input (`.turno/input.json`)

```json
{
  "kind": "pre_review",
  "pr": { "key": "PAY/ledger#31", "title": "…" },
  "diff": [ { "path": "db/migration/V42__add_currency.sql", "ranges": [[1, 3]] } ]
}
```

## What to look for

- Migrations: `NOT NULL` without a default on existing tables, indexes built without `CONCURRENTLY`, dropped columns or data, a missing rollback.
- API and contract files: removed or renamed fields, changed types.
- Concurrency, transactions, retries without limits, swallowed errors.
- What the reviewer should read first.

## Output (`.turno/output.json`)

```json
{
  "status": "done",
  "summary": "Start with the migration: it changes an existing table.",
  "findings": [
    {
      "severity": "high",
      "title": "NOT NULL without a default on an existing table",
      "body": "Existing rows have no value, so this fails or rewrites the table. Add it nullable, backfill, then add NOT NULL.",
      "cite": { "type": "diff_line", "path": "db/migration/V42__add_currency.sql", "line": 2 }
    }
  ]
}
```

`severity` is `high`, `medium` or `low`. `cite.line` must be inside one of the input's ranges for that path. Anything else is dropped.
