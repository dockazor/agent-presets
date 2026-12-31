dockazor-flow: 1
version: 1

# Write a spec

## Study the need
id: study
agent: any
level: ask
brief:
    Trace how the codebase handles the area in the goal today. Write .dockazor/context/flow/{run}/notes/study.md with current behavior, affected modules, constraints, and evidence—keeping verified facts separate from assumptions. In chat, summarize the problem in two sentences and list up to five blocking product or scope questions with recommended defaults. Incorporate any returned answers into .dockazor/context/flow/{run}/notes/study.md. Leave tracked files unchanged.

## Confirm the problem
id: confirm
ask: Confirm the problem framing and suggested defaults, or send back corrections before drafting the spec.
way back: to study, at most 3

## Write the spec
id: write
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/study.md and write a concise (~2-page) behavior spec in the repo's spec directory, or docs/specs/ if none exists. Cover problem statement, scope, non-goals, primary flow, success and error examples, acceptance criteria, and open questions. Specify observable behavior, not implementation details. Record the spec path in .dockazor/context/flow/{run}/notes/study.md.

## Challenge it
id: challenge
agent: any
level: ask
brief:
    Review the spec named in .dockazor/context/flow/{run}/notes/study.md against the codebase. Verify every claim about current behavior, flag hidden scope, missing error states, ambiguity, or unvalidated assumptions, and check whether a smaller cut solves the problem. Leave files unchanged. Cite exact sections for any blocker; ignore minor wording. If it holds, report the path, a brief summary, explicit non-goals, and the highest-risk assumption in chat.
way back: to write, at most 2
when: the spec leaves ambiguity, misses critical error cases, or contradicts the codebase
