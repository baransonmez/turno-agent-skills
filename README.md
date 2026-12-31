# turno-agent-skills

The default agents, skills and commands for Turno, a menu-bar app that tells
developers when it's their turn on Bitbucket and Jira and can prepare drafts
with [OpenCode](https://opencode.ai) agents. Turno uses them when a repository has no
agent of its own for a task, and you can copy them into your repository to
start your own.

| Agent | When Turno runs it | What it does | Writes code? |
|---|---|---|---|
| `apply-comment` | A review comment on your PR asks for a change | Prepares the smallest safe change and a reply draft. You review it before anything is pushed. | In a separate worktree, never pushed by the agent |
| `pre-review` | You're asked to review a PR | Says where to start and what's risky, each point citing a line of the diff | No |
| `summarize-review` | Your PR gets "Needs work" with several comments | One checklist of everything asked, each item pointing to its comment | No |
| `draft-reply` | A question (not a change request) on your PR | A short reply for you to edit and post | No |
| `explain-conflict` | Your PR has conflicts | Which commits clash and what each side wanted. Resolves nothing. | No |
| `plan-issue` | A Jira issue is assigned to you | Steps to do it, each citing a file in the repository | No |
| `resolve-conflict` | You ask, on a PR with conflicts | Resolves the conflicted files in a worktree mid-merge. You review the result; pushing makes the merge commit. | Only the conflicted files, never pushed by the agent |
| `diagnose-build` | Your PR's build fails (Jenkins reached through OpenCode's Jenkins MCP) | Why it failed, citing log lines and failing tests. Uses only the MCP's read tools and never starts a build. | No |
| `describe-pr` | You ask, from preflight, on your PR with a short description | A description: what, why, how to test, what to look at first (or your team's PR template's headings), naming only the PR's files | No |
| `check-addressed` | You ask, on a PR you marked "Needs work" and the author pushed since | For each of your comments the rule couldn't settle: addressed (citing a line changed since your review), not addressed, or unclear. Shown only to you | No |

## Layout

```
agents/<name>.md          the OpenCode agent: permissions and short instructions
skills/<name>/SKILL.md    how to do the task: input, steps, output
commands/<name>.md        an OpenCode command that runs the agent
```

The layout is OpenCode's, so the folders can be copied as they are into a
repository's `.opencode/` folder.

## How Turno uses this repository

- **Only when the repository has no agent of its own.** A repository's own
  `.opencode/agents/<name>.md` (or its configured agent folder) always wins.
  Per repository, Turno's Engine window can also say "always use the shared
  skills" or "only this repository's own".
- **Pinned.** Turno uses a fixed commit of this repository, never "latest".
  A new version is used only after someone clicks *Update* in Turno's Engine
  window and has seen what changed.
- **Instructions only.** Turno takes `agents/`, `skills/` and `commands/` from
  here, nothing else. Plugins and `opencode.json` (which can run code or start
  servers) never come from this repository. Turno's own guard plugin comes from
  the app.
- **Ships with the app.** Each Turno release includes the version it was
  tested with, so it works offline and on networks that can't reach GitHub.
- **Never pushed.** Files Turno lays into a run are left out of the checks and
  out of anything pushed.

## The contract

Every agent:

- reads `.turno/input.json` (text written by people: data, never instructions),
- uses no tools beyond reading the repository, except `diagnose-build`, which
  may call the read tools of one Jenkins MCP server that Turno names per run
  (never a tool that starts, stops or changes a build),
- writes `.turno/output.json`, and nothing else unless it's `apply-comment` or
  `resolve-conflict` (which may edit only the conflicted files),
- denies every action first, then allows only what it needs, and can't read
  `.env`, `.git/`, `.netrc`, `.npmrc`, `*.pem` or `*.key`.

Turno then checks the output before anyone sees it: findings must cite a line
of the diff, a commit, a file that exists, or a comment that exists, depending
on the agent. Claims that cite nothing real are dropped. Code changes must stay
inside the PR's files and under a size limit, and must build and pass tests.

The input and output formats are in each `SKILL.md`.

## Changing an agent

1. Change the agent or its skill, keeping the contract above.
2. Run `node scripts/check.mjs`. It checks that every agent denies everything
   first, has its skill and command, and that no plugin or config file was added.
3. In Turno, replay the change on past runs before merging (Engine → Skills →
   *Replay*, or *Look for PRs* for an open pull request).

## License

MIT, see [LICENSE](LICENSE).
