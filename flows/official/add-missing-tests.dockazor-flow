dockazor-flow: 1
version: 1

# Add missing tests

## Find gaps
id: gaps
agent: any
level: ask
brief:
    Compare the behavior in scope against existing test coverage. Write .dockazor/context/flow/{run}/notes/gaps.md listing up to ten highest-impact uncovered cases, worst first, including failure modes and boundary inputs. For each, specify input, expected outcome, and the regression the test must catch. Leave tracked files unchanged.

## Add tests
id: add
agent: any
level: ask
brief:
    Implement tests for .dockazor/context/flow/{run}/notes/gaps.md at the smallest meaningful public boundary using local fixtures and deterministic clocks. Leave production code unchanged and run tests both isolated and alongside neighbors. If a test exposes a real bug, do not commit a failing test or weaken assertions—log the repro in .dockazor/context/flow/{run}/notes/bugs.md.

## Challenge tests
id: challenge
agent: any
level: ask
brief:
    Mutation-check each case in .dockazor/context/flow/{run}/notes/gaps.md by introducing its target defect in a temp copy outside the worktree to confirm the test fails. Flag over-mocked assertions and run tests repeatedly and in alternate orders where supported. Leave files unchanged. Report newly covered paths, any bugs logged in .dockazor/context/flow/{run}/notes/bugs.md, and remaining gaps in chat.
way back: to add, at most 3
when: a test misses its target mutation, flakes across runs, or depends on execution order
