# Pull request cross-agent review

- **Trigger:** GitHub · Pull request
- **Guards:** Review Only · Usage below 75%
- **Runs:** Flow · [Review changes](../flows/official/review-changes.dockazor-flow)
- **Mode:** Review Only
- **Where:** This Mac (with `gh` signed in)

## Setup in Dockazor

1. Open **New Session** → turn **Automate** on → choose **Flow** → pick **Review changes** (built into Dockazor).
2. Set **When** to **Pull request**, keep **Steps can edit files** off (`Review Only`), and set **Usage is below** to `75%`.
3. Assign different agent providers to the parallel Correctness and Compatibility review steps.
4. Click **Create & Enable**. Findings wait in Dockazor for you to review before commenting on GitHub.
