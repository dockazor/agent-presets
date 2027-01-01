dockazor-flow: 1
version: 1
goal: optional

# Review changes

## Set the range
id: range
agent: any
level: ask
brief:
    Resolve the commit range to audit from the goal, defaulting to the current branch since its merge-base with main. Write .dockazor/context/flow/{run}/notes/range.md with full base and head SHAs, touched areas, and intended behavior. Report the chosen range in chat. Leave tracked files unchanged.

## Inspect
id: inspect
brief:
    Audit only the commit range in .dockazor/context/flow/{run}/notes/range.md. Report newly introduced defects, not pre-existing tech debt. For each finding provide severity, file and line, trigger input, impact, and verification steps; keep open questions separate from confirmed bugs. Leave tracked files unchanged and write your note even if clean.

### Intent and tests
id: intent
agent: any
level: ask
brief:
    Verify the diff matches its stated intent without unrelated churn. Run affected tests and flag missing coverage for changed paths. Write .dockazor/context/flow/{run}/notes/intent.md.

### Correctness
id: correctness
agent: any
level: ask
brief:
    Inspect control flow, state transitions, error handling, boundary conditions, persisted data, and downstream callers. Write .dockazor/context/flow/{run}/notes/correctness.md.

### Security
id: security
agent: any
level: ask
brief:
    Audit untrusted input, auth and permissions, secret handling, filesystem and network boundaries, and new dependencies, with concrete reachability paths. Write .dockazor/context/flow/{run}/notes/security.md.

## Confirm findings
id: confirm
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/range.md, .dockazor/context/flow/{run}/notes/intent.md, .dockazor/context/flow/{run}/notes/correctness.md, and .dockazor/context/flow/{run}/notes/security.md. Try to disprove each finding directly against the code, drop false positives, and deduplicate. Leave tracked files unchanged. Report merge readiness, confirmed issues by severity with suggested fixes and tests, open questions, and unreviewed areas in chat.
