dockazor-flow: 1
version: 1

# Dependency upgrade

## Check impact
id: assess
agent: any
level: ask
brief:
    Check the current and requested versions, release notes, supported runtimes and local callers. Write .dockazor/context/flow/{run}/notes/upgrade.md with the proposed version, breaking changes, unknowns, checks to run and rollback steps. Summarize the version, risks and rollback path in chat. Change no tracked files.

## Approve the version
id: approve
ask: Is this the right version and rollback plan? After you approve, the flow finishes on its own.
way back: to assess, at most 2

## Upgrade
id: upgrade
agent: any
level: ask
brief:
    Apply the approved upgrade in .dockazor/context/flow/{run}/notes/upgrade.md using the project's package manager and pinning rules. Update only the approved package, required transitives, lockfile and affected callers, then run the affected builds and tests.

## Check consumers
id: consumers
agent: any
level: ask
brief:
    Inspect the manifest and lockfile diff against .dockazor/context/flow/{run}/notes/upgrade.md for unrelated churn. Confirm the resolved version, check peer constraints and exercise one real caller path. Change no files. End with a report in chat: the version resolved, what ran, what was not checked and how to roll back.
way back: to upgrade, at most 3
when: the wrong version resolved, a caller broke or unrelated packages changed
