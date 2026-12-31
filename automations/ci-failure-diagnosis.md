# CI failure diagnosis

- **Trigger:** GitHub · CI check fails
- **Guards:** Review Only · Forks excluded
- **Runs:** Solo · Root-cause brief
- **Mode:** Review Only
- **Where:** This Mac (with `gh` signed in)

## Setup in Dockazor

1. Open **New Session** → turn **Automate** on → choose **Solo** on your GitHub-backed project.
2. Set **When** to **CI** failure and keep permissions on **Review Only**.
3. Prompt:
   > Inspect the failing CI check and the commits on this branch. Trace the failure to the exact file, line, and cause. Summarize what broke and the smallest safe fix in chat. Leave tracked files unchanged.
4. Click **Create & Enable**.
