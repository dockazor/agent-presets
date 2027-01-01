dockazor-flow: 1
version: 1
goal: optional

# Prepare a release

## Find the candidate
id: candidate
agent: any
level: ask
brief:
    Identify the candidate commit and previous release tag from the goal, defaulting to HEAD and the latest release tag. Write .dockazor/context/flow/{run}/notes/candidate.md with full SHAs, commit delta, target platforms, and required release checks. State the range in chat. Leave tracked files unchanged.

## Prepare
id: prepare
brief:
    Work strictly from the range in .dockazor/context/flow/{run}/notes/candidate.md. Leave tracked files unchanged. Never tag, push, publish, or deploy.

### Run checks
id: checks
agent: any
level: ask
brief:
    Execute the repo's required tests, build, and release checks on the candidate commit, plus a local upgrade test against prior-version state where feasible. Write .dockazor/context/flow/{run}/notes/checks.md with commands, pass/fail results, failure excerpts, and skipped checks with reasons.

### Plan the rollout
id: rollout
agent: any
level: ask
brief:
    Inspect migrations, config changes, and backward-compatibility risks. Write .dockazor/context/flow/{run}/notes/rollout.md with deploy steps, post-release verification, rollback triggers, rollback procedure, and irreversible steps.

### Write release notes
id: notes
agent: any
level: ask
brief:
    Draft user-facing release notes in .dockazor/context/flow/{run}/notes/release-notes.md following prior release conventions: new capabilities, bug fixes, and required migration actions. Exclude internal refactors and claim only what the commit range ships.

## Recommend
id: recommend
agent: any
level: ask
brief:
    Audit .dockazor/context/flow/{run}/notes/candidate.md, .dockazor/context/flow/{run}/notes/checks.md, .dockazor/context/flow/{run}/notes/rollout.md, and .dockazor/context/flow/{run}/notes/release-notes.md. Confirm all checks ran against the candidate SHA and every release-note claim matches the diff. Leave tracked files unchanged. Lead your chat report with Go or Hold and rationale, followed by blockers, skipped checks, rollback steps, and final release notes. Recommend Hold if any required check failed or did not run.
way back: to prepare, at most 2
when: a check ran on the wrong commit, a release note is inaccurate, or the rollback plan is missing
