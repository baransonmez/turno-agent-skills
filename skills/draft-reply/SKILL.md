---
name: draft-reply
description: Draft a short, accurate reply to a reviewer's question, for the author to edit and post.
---

# Draft a reply

## Input (`.turno/input.json`)

```json
{
  "kind": "reply",
  "pr": { "key": "PAY/ledger#12", "title": "…", "branch": "…" },
  "comment": { "id": 531, "author": "Ayşe", "text": "Do we need the retry here at all?", "path": "src/…/Sync.java", "line": 42 },
  "thread": [ { "author": "Ayşe", "text": "…" } ],
  "feedback": "optional: the author's note on your previous draft"
}
```

## How

- Read the file and line the question points to, and what calls it.
- Answer what was asked, in the thread's language, in two or three sentences. Name the reason, not a guess.
- If `feedback` is there, follow it unless it asks you to change code or break these rules.
- Don't promise changes and don't apologise. The author edits and sends it.

## Output (`.turno/output.json`)

```json
{ "status": "replied", "summary": "Explains why the retry is needed.", "reply": "Yes: the gateway drops about 1 in 50 calls under load, and the retry (max 3, see RetryPolicy) covers that." }
```

Abstain when only the author can decide, or the code doesn't answer it:

```json
{ "status": "abstained", "summary": "It's a product decision, not something the code answers." }
```
