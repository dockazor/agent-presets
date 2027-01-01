dockazor-flow: 1
version: 1

# Legacy module migration

## Pin behavior
id: baseline
agent: any
level: ask
brief:
    Find every caller and observable behavior of the old module named in the goal. Run its tests, and add characterization tests for outputs, side effects and error cases that lack coverage. Do not change product code. Write .dockazor/context/flow/{run}/notes/migration.md with the caller list, baseline commands and the migration steps in order.

## Migrate
id: migrate
agent: any
level: ask
brief:
    First check the safety net: break a behavior in .dockazor/context/flow/{run}/notes/migration.md in a temporary copy outside the worktree and see that a test fails. If none does, change nothing and send it back. Then replace the old module step by step in small green commits, updating callers and removing dead legacy code as you go. Do not weaken the baseline tests.
way back: to baseline, at most 2
when: breaking a behavior that callers rely on makes no baseline test fail

## Check parity
id: parity
brief:
    Compare the run's commits against .dockazor/context/flow/{run}/notes/migration.md. Change no files. Give exact file and line numbers for any mismatch, broken caller or leftover legacy code.
way back: to migrate, at most 3
when: behavior diverges from the baseline, a caller breaks, a test was weakened or dead legacy code stayed behind

### Behavior
id: behavior
agent: any
level: ask
brief:
    Rerun the baseline commands and check return values, edge cases, error paths and performance against the old module. End with a report in chat: what moved, what ran and what was not checked.

### Callers and cleanup
id: callers
agent: any
level: ask
brief:
    Trace every caller, config entry, test fixture and doc reference to confirm everything points to the new module and no orphaned legacy files remain.
