# Commit API contract check

- **Trigger:** New commits · on branch
- **Guards:** Usage below 75%
- **Runs:** Flow · [API contract sync](../flows/community/api-contract-sync.dockazor-flow)
- **Mode:** New worktree
- **Where:** This Mac or SSH server

## Setup in Dockazor

1. Import [api-contract-sync.dockazor-flow](../flows/community/api-contract-sync.dockazor-flow).
2. Open **New Session** → turn **Automate** on → choose **Flow** → pick **API contract sync**.
3. Goal: `Check the latest commits for drift between server routes, shared schemas, client types, and API docs.`
4. Set **When** to **New commits**, turn **Steps can edit files** on (`New worktree`), and set **Usage is below** to `75%`.
5. Click **Create & Enable**.
