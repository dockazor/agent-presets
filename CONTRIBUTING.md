# Contributing a Flow

Thank you for sharing a workflow with the Dockazor community. Every flow in this repository should be something an engineer genuinely runs on real repositories—clear, scoped, and free of fluff.

## What makes a great `.dockazor-flow`

- **Distinct role per step:** Give each agent one clear job and explicit boundaries (for example, *review only—leave tracked files unchanged*).
- **Clean handoffs:** Pass notes between steps in `.dockazor/context/flow/{run}/notes/<name>.md` so artifacts stay out of the git diff. Give parallel (`###`) agents separate filenames.
- **Portable by default:** Use `agent: any` and `level: ask` so anyone can pair Claude Code, Codex, OpenCode, Grok Build, Antigravity, or any other CLI when they run your flow.
- **Real way-back triggers:** Write concrete `when:` conditions (what observable failure sends work back) instead of vague wording.
- **Human decision at the end (or before risky edits):** Include a clear human checkpoint before destructive steps or final sign-off.
- **No secrets or machine paths:** Never include tokens, internal URLs, company names, or personal `/Users/...` paths.

## How to add a flow

1. Export your flow from Dockazor (**Flows → right-click → Export…**) or write it following [SPEC.md](./SPEC.md).
2. Save it under `flows/community/<kebab-case-name>.dockazor-flow`.
3. Add a row to the **Community Flows** table in [README.md](./README.md) with a one-line description.
4. Validate locally with Node 22+:
   ```sh
   node scripts/validate.mjs
   ```
5. Open a pull request describing what problem the flow solves and what agent pairing you like to run it with.
