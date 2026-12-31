dockazor-flow: 1
version: 1

# TDD red-green-refactor

## Write failing tests
id: red
agent: any
level: ask
brief:
    Turn the goal into focused, deterministic tests at the smallest public interface covering the happy path and at least one failure case. Run them and check that each fails because the behavior is missing, not because of a mistake in the test. Do not change product code. Record the command and output in .dockazor/context/flow/{run}/notes/tdd.md and summarize the cases in chat.

## Approve the tests
id: approve
ask: Do these failing tests describe the behavior you want? After you approve, the flow finishes on its own.
way back: to red, at most 2

## Make tests pass
id: green
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/tdd.md and write the smallest clean code that makes the new tests and their neighbors pass. Do not weaken or alter the approved assertions. Commit your work.

## Refactor
id: refactor
agent: any
level: ask
brief:
    Remove duplication or awkward structure introduced in the previous step while keeping all tests green and public behavior identical. Keep commits focused.

## Check the tests
id: audit
agent: any
level: ask
brief:
    Compare the run's commits with .dockazor/context/flow/{run}/notes/tdd.md and try one nearby edge case. Check that no approved assertion was weakened, skipped or mocked away, and run the affected suite. Change no files. End with a report in chat: what was built, what ran and any gap left.
way back: to green, at most 3
when: an approved test was weakened, a failure case was skipped or a nearby edge case breaks
