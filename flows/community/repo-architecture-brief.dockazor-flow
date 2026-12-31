dockazor-flow: 1
version: 1
goal: optional

# Repo architecture brief

## Scope the repo
id: scope
agent: any
level: ask
brief:
    Check the project layout, manifests, languages and the area named in the goal, or the main app if no goal was given. Write a short orientation note in .dockazor/context/flow/{run}/notes/scope.md. Change no tracked files.

## Explore
id: explore
brief:
    Read .dockazor/context/flow/{run}/notes/scope.md and inspect the code directly. Cite exact file paths and symbols for every claim. Change no tracked files.

### Entrypoints and modules
id: modules
agent: any
level: ask
brief:
    Map top-level packages, build and test commands, runtime entrypoints and module boundaries. Write .dockazor/context/flow/{run}/notes/arch-modules.md.

### State and data flow
id: data-flow
agent: any
level: ask
brief:
    Trace how requests, events, persisted state and external boundaries move through the system end to end. Write .dockazor/context/flow/{run}/notes/arch-data.md.

## Write the brief
id: synthesize
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/scope.md, .dockazor/context/flow/{run}/notes/arch-modules.md and .dockazor/context/flow/{run}/notes/arch-data.md. Spot-check the main claims against the files they cite. Change no tracked files. End with a one-page map in chat: key folders, core invariants, end-to-end data flow and where common changes live.
