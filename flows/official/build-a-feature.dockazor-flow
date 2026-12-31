dockazor-flow: 1
version: 1

# Build a feature

## Plan
id: plan
agent: any
level: ask
brief:
    Trace the closest existing flow through the codebase. Write .dockazor/context/flow/{run}/notes/plan.md covering user-visible changes, explicit non-goals, success and error examples, target files, reused modules, and test strategy. Call out any schema, storage, or public API changes with proposed defaults, and raise every blocking question now. Summarize the plan in chat. Leave tracked files unchanged.

## Approve the plan
id: approve
ask: Approve this plan to run tests, implementation, and review end to end, or send back changes.
way back: to plan, at most 3

## Write failing tests
id: tests
agent: any
level: ask
brief:
    Write tests for every example in .dockazor/context/flow/{run}/notes/plan.md at the specified interface boundary. Run them to confirm each fails because the feature is unimplemented—not due to test bugs. Leave production code unchanged and record the test command in .dockazor/context/flow/{run}/notes/plan.md.

## Build
id: build
agent: any
level: ask
brief:
    Implement .dockazor/context/flow/{run}/notes/plan.md until the new tests pass, following local conventions. Do not weaken assertions; if a test expectation is genuinely wrong, fix it and document why in .dockazor/context/flow/{run}/notes/plan.md. Update affected docs and help text, and log any necessary implementation adjustment within approved scope.

## Review
id: review
brief:
    Audit the run's commits against .dockazor/context/flow/{run}/notes/plan.md. Leave files unchanged. For each issue cite the trigger input, observed vs. expected behavior, and file and line.
way back: to build, at most 3
when: an approved example fails, a check regresses, existing behavior breaks, or changes exceed approved scope

### Behavior
id: behavior
agent: any
level: ask
brief:
    Exercise the feature end to end on both success and error paths, checking recovery behavior. Run the repo's tests, typecheck, lint, and build where configured. Report what shipped, how to verify it, check results, untested areas, and any post-approval adjustments in chat.

### Integration
id: integration
agent: any
level: ask
brief:
    Trace every modified interface through its callers. Check persisted data compatibility, defaults, permissions, and confirm no approved test was weakened.
