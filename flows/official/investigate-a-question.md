dockazor-flow: 1
version: 1

# Investigate a question

## Frame the question
id: frame
agent: any
level: ask
brief:
    Write .dockazor/context/flow/{run}/notes/question.md with the decision to make, evaluation criteria, repo constraints, and candidate options including keeping the status quo. Document any assumptions made when interpreting the goal. Leave tracked files unchanged.

## Research
id: research
brief:
    Read .dockazor/context/flow/{run}/notes/question.md and evaluate every candidate option, including failure modes and operational tradeoffs. Cite file paths, line numbers, or primary URLs (with dates where relevant) for every claim, and mark anything unverified. Leave tracked files unchanged.

### Inside the project
id: inside
agent: any
level: ask
brief:
    Inspect the codebase, git history, and internal docs for current implementation, blast radius per option, and prior attempts. Write .dockazor/context/flow/{run}/notes/inside.md.

### Outside the project
id: outside
agent: any
level: ask
brief:
    Check official docs, known limits, benchmarks, pricing, and ecosystem tradeoffs. If web access is unavailable, state so explicitly rather than citing memory as verified fact. Write .dockazor/context/flow/{run}/notes/outside.md.

## Recommend
id: recommend
agent: any
level: ask
brief:
    Synthesize .dockazor/context/flow/{run}/notes/question.md, .dockazor/context/flow/{run}/notes/inside.md, and .dockazor/context/flow/{run}/notes/outside.md. Resolve contradictions against primary sources; run a quick throwaway spike in a temp directory outside the worktree if an empirical check settles it. Write .dockazor/context/flow/{run}/notes/answer.md with one recommendation, tradeoffs, runner-up, confidence level, and what would reverse the call. Leave tracked files unchanged.

## Challenge it
id: challenge
agent: any
level: ask
brief:
    Red-team .dockazor/context/flow/{run}/notes/answer.md: verify the deciding sources directly, reproduce any spike, and test whether a stronger option was dismissed. Leave tracked files unchanged. If the call holds, report the recommendation first in chat with cited evidence, option comparison, open risks, and next step.
way back: to recommend, at most 2
when: a deciding claim lacks a source or fails verification, or the evidence favors another option
