dockazor-flow: 1
version: 1

# Prototype an idea

## Frame the idea
id: frame
agent: any
level: ask
brief:
    Write .dockazor/context/flow/{run}/notes/idea.md with the target user, core task, key question to answer, and three structurally distinct approaches (A, B, C — not cosmetic variants). Assign each a subfolder under prototypes/<slug>/ sharing the same clearly marked fixture data. Leave tracked files unchanged.

## Build versions
id: build
brief:
    Read .dockazor/context/flow/{run}/notes/idea.md and implement only your assigned approach inside its folder under prototypes/. Make the primary flow work end to end and stub external services, auth, and persistence. Match existing UI conventions where present, add a README.md with run instructions and stubs, and apply any review feedback for your variant. Leave tracked product files untouched.

### Version A
id: version-a
agent: any
level: ask
brief:
    Implement approach A.

### Version B
id: version-b
agent: any
level: ask
brief:
    Implement approach B.

### Version C
id: version-c
agent: any
level: ask
brief:
    Implement approach C.

## Try them
id: try
agent: any
level: ask
brief:
    Run each prototype from its README.md and exercise the target task in .dockazor/context/flow/{run}/notes/idea.md. Leave files unchanged. Compare them in chat: launch steps, strengths, friction points, stubbed boundaries, and engineering cost to productionize. Recommend one approach or a hybrid.
way back: to build, at most 2
when: a prototype fails to launch, the core task breaks, or two approaches are functionally identical

## Choose
id: choose
ask: Does one prototype answer the question? Approve to finish, or send back feedback to iterate or combine approaches.
way back: to build, at most 3
