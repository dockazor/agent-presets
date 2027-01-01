dockazor-flow: 1
version: 1

# Clean up old code

## Capture behavior
id: capture
agent: any
level: ask
brief:
    Inspect the target code, its callers, and git history to understand existing invariants and edge cases. Run current tests and add characterization tests for uncovered behavior, error paths, and side effects—recording actual behavior even where quirky. Write .dockazor/context/flow/{run}/notes/cleanup.md with callers, baseline commands, suspected bugs to defer, and ordered simplification steps. Leave production code unchanged.

## Clean up
id: cleanup
agent: any
level: ask
brief:
    Verify the safety net first by mutating key behaviors from .dockazor/context/flow/{run}/notes/cleanup.md in a temp copy outside the worktree to confirm baseline tests fail; if they pass, stop and send it back. Apply the planned simplifications in small green commits, removing dead code, duplication, and indirection while preserving public APIs, storage formats, ordering, and errors. Keep characterization tests intact and leave unrelated bugs for a separate fix.
way back: to capture, at most 2
when: mutating caller-visible behavior fails to break any characterization test

## Compare
id: compare
agent: any
level: ask
brief:
    Re-run baseline commands from .dockazor/context/flow/{run}/notes/cleanup.md, inspect callers, and spot-check an edge case outside the suite. Verify the result is genuinely simpler. Leave files unchanged. Report simplifications, removed code, parity evidence, deferred bugs, and unchecked areas in chat.
way back: to cleanup, at most 3
when: observable behavior changed, a characterization test was weakened, a caller broke, or complexity did not decrease
