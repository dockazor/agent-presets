dockazor-flow: 1
version: 1

# Flaky test hunt

## Find the cause
id: diagnose
agent: any
level: ask
brief:
    Run the flaky test repeatedly until you reproduce the failure, then trace the real cause: wall-clock timers, sleeps, shared state, port or temp-file collisions, unawaited promises or run-order dependence. Write .dockazor/context/flow/{run}/notes/flake.md with how to reproduce it and why it fails. Change no tracked files.

## Fix it
id: fix
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/flake.md and fix the cause with explicit synchronization, isolated fixtures or controlled clocks. Never hide a flake with retries, longer sleeps or looser assertions. If the failure did not reproduce and nothing concrete was found, change nothing and say why.
way back: to diagnose, at most 2
when: the notes point to a symptom rather than a concrete source of nondeterminism

## Stress test
id: stress
agent: any
level: ask
brief:
    Run the fixed test repeatedly alone and alongside its neighbors. Inspect the diff for hidden sleeps, retries or weakened assertions. Change no files. End with a report in chat: the cause, the fix and the exact run counts and pass rates.
way back: to fix, at most 3
when: any repeated run fails, or the fix relies on sleeps, retries or weaker assertions
