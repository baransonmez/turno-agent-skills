---
name: diagnose-build
description: Read a failed build from Jenkins through its MCP tools and explain the failure, citing log lines and failing tests.
---

# Diagnose a failed build

## Input (`.turno/input.json`)

```json
{
  "kind": "build_diagnosis",
  "pr": { "key": "PAY/ledger#12", "title": "…", "branch": "feature/…" },
  "build": { "key": "ci", "name": "backend-ci #1842", "url": "https://jenkins.example.com/job/backend-ci/1842/", "commit": "9f1c2ab…" }
}
```

## How

1. With the Jenkins MCP tools, read the build at `build.url`: the end of its console log (the last 200–300 lines, where it failed) and its test report, if it has one.
2. Find the first real error, not the last line: a failing test, a compiler error, a timeout, a dependency that couldn't be downloaded, an agent that went offline.
3. Say what failed and the most likely reason, and whether it looks like the PR's change or the environment (network, agent, a test known to be unstable).
4. If the repository is in the worktree, look at the code the error points to before explaining it.
5. Never start, stop or rebuild anything.

## Output (`.turno/output.json`)

```json
{
  "status": "done",
  "summary": "PaymentGatewayIT timed out talking to the sandbox gateway; the PR's code isn't involved.",
  "log": { "first_line": 2190, "lines": ["…", "PaymentGatewayIT > retriesOnTimeout FAILED", "SocketTimeoutException: Read timed out"] },
  "failing_tests": ["com.example.payment.PaymentGatewayIT.retriesOnTimeout"],
  "findings": [
    { "severity": "high", "title": "Timeout calling the sandbox gateway",
      "body": "The test waited 30 s for the sandbox; nothing in this PR touches the gateway client.",
      "cite": { "type": "log_line", "line": 2215 } },
    { "severity": "medium", "title": "The failing test", "body": "Fails only in retriesOnTimeout.",
      "cite": { "type": "test", "name": "com.example.payment.PaymentGatewayIT.retriesOnTimeout" } }
  ]
}
```

- `log.lines` are the lines exactly as you read them, in order; `log.first_line` is the line number of the first one in the full log.
- A `log_line` cite must be inside the lines you returned; a `test` cite must be one of `failing_tests`. Anything else is dropped.

Abstain when the build can't be read or doesn't explain itself:

```json
{ "status": "abstained", "summary": "The Jenkins tools couldn't read this build." }
```
