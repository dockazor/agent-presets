dockazor-flow: 1
version: 1

# Fix a bug

## Reproduce
id: reproduce
agent: any
level: ask
brief:
    Trace the reported failure to a concrete input and code path, and reduce it to a minimal local repro. Write .dockazor/context/flow/{run}/notes/bug.md with setup, steps, expected vs. actual output, and likely root cause. Record any assumptions made from the report; if unreproducible, log what was tried and what evidence is missing. Leave tracked files unchanged.

## Write a failing test
id: test
agent: any
level: ask
brief:
    Run the repro in .dockazor/context/flow/{run}/notes/bug.md and confirm it matches the reported failure. Turn it into a focused test that fails for that exact cause without fixing production code, and add the test command to .dockazor/context/flow/{run}/notes/bug.md. If unreproducible with no viable leads left, skip writing a test and state why.
way back: to reproduce, at most 2
when: the repro demonstrates a different bug than reported, or an obvious reproduction path was skipped

## Fix
id: fix
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/bug.md and fix the root cause—not the symptom—until the new test passes. Do not weaken assertions. Check for the same root cause nearby and run affected suites. If no failing test exists, leave code unchanged and explain why.

## Verify
id: verify
agent: any
level: ask
brief:
    Replay the repro from .dockazor/context/flow/{run}/notes/bug.md on the final commit alongside a nearby valid case. Check the diff for weakened tests or swallowed errors and run affected suites. Leave files unchanged. Report root cause, fix, verification output, and unchecked areas in chat.
way back: to fix, at most 3
when: the bug persists, a nearby case regresses, or the regression test was weakened
