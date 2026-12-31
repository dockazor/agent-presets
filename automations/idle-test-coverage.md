# Idle test coverage

- **Trigger:** Quiet project · 30 min idle
- **Guards:** Working hours · Usage below 70%
- **Runs:** Flow · [Add missing tests](../flows/official/add-missing-tests.dockazor-flow)
- **Mode:** New worktree
- **Where:** This Mac or SSH server

## Setup in Dockazor

1. Open **New Session** → turn **Automate** on → choose **Flow** → pick **Add missing tests** (built into Dockazor).
2. Goal: `Find the highest-impact uncovered edge cases in recently changed modules and add deterministic tests.`
3. Set **When** to **Quiet project** (`30 minutes`), enable **Working hours**, turn **Steps can edit files** on (`New worktree`), and set **Usage is below** to `70%`.
4. Click **Create & Enable**. Each run lands in its own worktree for you to inspect when you come back.
