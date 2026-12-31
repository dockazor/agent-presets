# Commit release-notes digest

- **Trigger:** New commits · on main
- **Guards:** Review Only
- **Runs:** Flow · [Changelog from commits](../flows/community/changelog-from-commits.dockazor-flow)
- **Mode:** Review Only
- **Where:** This Mac or SSH server

## Setup in Dockazor

1. Import [changelog-from-commits.dockazor-flow](../flows/community/changelog-from-commits.dockazor-flow).
2. Open **New Session** → turn **Automate** on → choose **Flow** → pick **Changelog from commits**.
3. Goal: `Draft user-visible release notes for commits since the latest tag and fact-check each bullet against the diff.`
4. Set **When** to **New commits** and keep **Steps can edit files** off (`Review Only`).
5. Click **Create & Enable**.
