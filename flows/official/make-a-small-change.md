dockazor-flow: 1
version: 1

# Make a small change

## Make the change
id: change
agent: any
level: ask
brief:
    Implement only the scoped change requested in the goal, matching surrounding conventions. Add or update focused tests when behavior changes and run the relevant checks. If the change requires broader architectural work, stop without editing and report the actual scope.

## Review
id: review
agent: any
level: ask
brief:
    Audit the run's diff against the goal for bugs, missing edge cases, regressions, or unrelated edits, and run affected tests. Leave files unchanged. Cite exact file and line numbers for every finding, and summarize the diff, checks run, and anything not verified in chat.
way back: to change, at most 3
when: the diff has a defect, misses part of the goal, introduces risk, or expands beyond scope
