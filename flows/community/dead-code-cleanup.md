dockazor-flow: 1
version: 1
goal: optional

# Dead code cleanup

## Find unused code
id: inventory
agent: any
level: ask
brief:
    Scan the area in the goal, or the whole project if no goal was given, for unused exports, unreachable branches, orphaned tests, stale flags and dead files. Check that nothing reaches each candidate dynamically, by string or from config. Write .dockazor/context/flow/{run}/notes/dead-code.md with each candidate, its file and line, and why it is safe to delete. Summarize the list in chat. Change no tracked files.

## Approve deletions
id: approve
ask: Are these files and symbols safe to remove? After you approve, the flow finishes on its own.
way back: to inventory, at most 2

## Remove it
id: delete
agent: any
level: ask
brief:
    Remove only the approved items in .dockazor/context/flow/{run}/notes/dead-code.md along with their dead tests, imports and docs. Commit in small pieces and run type checks, lint and tests.

## Verify
id: verify
agent: any
level: ask
brief:
    Review the deletion commits and run the project's tests and build. Check that no entry point, script, config or dynamic caller broke and no half-deleted remnants stayed behind. Change no files. End with a report in chat: what was removed, what ran and what was not checked.
way back: to delete, at most 3
when: a live caller broke, a check failed or remnants of a removed feature were left behind
