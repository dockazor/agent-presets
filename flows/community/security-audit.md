dockazor-flow: 1
version: 1
goal: optional

# Security audit

## Map the surface
id: map
agent: any
level: ask
brief:
    Find the trust boundaries, entry points, external inputs, shell or subprocess calls, file access, auth checks and secret handling in the goal, or across the project if no goal was given. Write .dockazor/context/flow/{run}/notes/surface.md with the surfaces to audit. Change no tracked files.

## Audit
id: audit
brief:
    Audit only the surfaces in .dockazor/context/flow/{run}/notes/surface.md. Report real problems, not theoretical checklists. For each give severity, file and line, how it can be reached or exploited, and a fix. Change no tracked files. Write your own note even when you find nothing.

### Access and auth
id: auth
agent: any
level: ask
brief:
    Check authentication, authorization, privilege boundaries, session handling and workspace or tenant isolation. Write .dockazor/context/flow/{run}/notes/audit-auth.md.

### Input and execution
id: input
agent: any
level: ask
brief:
    Check shell execution, path traversal, deserialization, injection, SSRF and secrets leaked in logs or errors. Write .dockazor/context/flow/{run}/notes/audit-input.md.

## Confirm findings
id: confirm
agent: any
level: ask
brief:
    Read .dockazor/context/flow/{run}/notes/surface.md, .dockazor/context/flow/{run}/notes/audit-auth.md and .dockazor/context/flow/{run}/notes/audit-input.md. Try to disprove each finding against the code, drop false positives and merge duplicates. Change no tracked files. End with a report in chat: confirmed problems worst first with concrete fixes, open questions and what was not checked. Say plainly if none held up.
