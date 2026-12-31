# `.dockazor-flow` Format Specification (`dockazor-flow: 1`)

A `.dockazor-flow` file is a single UTF-8 (no BOM) plain-text file representing one portable [Dockazor](https://www.dockazor.com/flows/) flow. It is designed to be human-readable in any editor or GitHub diff, deterministic to serialize, and safe to share without accounts or external registries.

## File structure

```markdown
dockazor-flow: 1
version: 1
goal: optional

# Flow Name

## Step Name
id: step-id
agent: any
level: ask
brief:
    Indented four spaces on every non-empty line.
    Blank lines inside a brief stay empty.
way back: to earlier-step-id, at most 2
when: condition in plain language (up to 200 characters)
```

### Header

1. Line 1 MUST be `dockazor-flow: 1` (the sharing format version).
2. Line 2 MUST be `version: 1` (the flow schema version).
3. Optional line 3: `goal: optional` allows starting a run without supplying a goal (useful for standalone audits or cleanup flows). Omit this line when a run requires a goal.
4. Blank line, then `# <Flow Name>` (single line, at most 60 characters).

### Step kinds

Every top-level node begins with `## <Step Name>` and has a unique `id:` matching `/^[a-z0-9][a-z0-9-]{0,39}$/`. The first node MUST be a single agent step (not a Side by Side block, command, or human check).

#### 1. Agent step

```markdown
## Build
id: build
agent: any
level: ask
brief:
    Implement the approved plan in small commits and run the relevant tests.
way back: to plan, at most 2
when: the plan is impossible against the current code
```

- `agent:` — `any` (recommended for shared flows so each user chooses their preferred provider at run time) or a built-in Dockazor agent ID.
- `level:` — MUST be `ask` in shared `.dockazor-flow` files. Permissions never elevate on import.
- `account:` — NEVER permitted in shared `.dockazor-flow` files.
- `brief:` — Optional multi-line block. Each line is indented with 4 spaces (empty lines between paragraphs remain empty). Maximum 20,000 characters per brief; maximum 1 MB for the whole file.
- `way back:` + `when:` — Optional return edge to an earlier step (`to <id>, at most <1..99>`). `when:` is required when an agent step has a `way back:`.

#### 2. Side by Side block (`group`)

Two or more agent steps that start in parallel; the next top-level step waits for all of them to finish.

```markdown
## Reviews
id: reviews
brief:
    Shared instructions given to every agent in this block before its own brief.
way back: to build, at most 3
when: any reviewer finds a defect or missing edge case

### Correctness
id: review-correctness
agent: any
level: ask
brief:
    Specific focus for reviewer 1.

### Security
id: review-security
agent: any
level: ask
brief:
    Specific focus for reviewer 2.
```

- Members use `### <Name>` headings and CANNOT define their own `way back:`; the parent `##` block owns the way back.
- A block MUST contain at least two `###` members.

#### 3. Command step

Runs a program directly (never via a shell) in the worktree; exit code 0 passes.

```markdown
## Run tests
id: test
run: pnpm test
way back: to build, at most 2
```

- `run:` — Command and arguments (single line).
- `way back:` — Optional (`to <id>, at most <1..99>`). MUST NOT include `when:` (exit code decides).

#### 4. Human check (`approval`)

Pauses the flow and asks the developer before proceeding.

```markdown
## Approve changes
id: accept
ask: Does the change satisfy the goal and pass review?
way back: to build, at most 2
```

- `ask:` — Single-line question shown to the user.
- `way back:` — Optional (`to <id>, at most <1..99>`). MUST NOT include `when:` (the human chooses Approve or Send Back).

## Handoff conventions

- Store inter-step notes under `.dockazor/context/flow/{run}/notes/<name>.md`. Dockazor replaces `{run}` at runtime and keeps `.dockazor/context/` out of git diffs.
- In a Side by Side block, give each member its own note filename so parallel agents never overwrite each other.

## Safety & portability rules

Shared `.dockazor-flow` files are rejected on export and import if they contain:
- Credentials or secret-shaped tokens (private keys, bearer tokens, passwords in URLs, known API key prefixes).
- Hidden/invisible Unicode control characters or stray carriage returns.
- Account bindings or permission levels other than `ask`.
- Crossing or forward `way back:` loops (a way back may only point to an earlier step, and loops may not cross).
- Files larger than 1 MB or non-canonical formatting.

Avoid referencing personal home directory paths (for example `/Users/name/...` or `~/...`) so your flow works cleanly on any machine.
