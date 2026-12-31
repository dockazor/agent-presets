# Weekly dead code sweep

- **Trigger:** Schedule · Sunday 09:00
- **Guards:** Usage below 60% · No late runs
- **Runs:** Flow · [Dead code cleanup](../flows/community/dead-code-cleanup.dockazor-flow)
- **Mode:** New worktree
- **Where:** This Mac or SSH server

## Setup in Dockazor

1. Import [dead-code-cleanup.dockazor-flow](../flows/community/dead-code-cleanup.dockazor-flow).
2. Open **New Session** → turn **Automate** on → choose **Flow** → pick **Dead code cleanup** (no goal needed).
3. Set **When** to weekly on Sunday at `09:00`, turn **Steps can edit files** on (`New worktree`), and set **Usage is below** to `60%`.
4. The flow pauses at **Approve deletions** before removing anything, so you review the inventory first.
