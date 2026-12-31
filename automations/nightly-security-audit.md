# Nightly security audit

- **Trigger:** Schedule · Daily at 02:00
- **Guards:** Usage below 60% · No late runs
- **Runs:** Flow · [Security audit](../flows/community/security-audit.dockazor-flow)
- **Mode:** Review Only
- **Where:** This Mac or SSH server

## Setup in Dockazor

1. Import [security-audit.dockazor-flow](../flows/community/security-audit.dockazor-flow) (`Flows` → `Import…`).
2. Open **New Session** → turn **Automate** on → choose **Flow** → pick **Security audit** (no goal needed).
3. Set **When** to daily at `02:00`, turn **Steps can edit files** off (`Review Only`), and set **Usage is below** to `60%`.
4. Pick different agent providers for the two parallel audit steps, then click **Create & Enable**.
