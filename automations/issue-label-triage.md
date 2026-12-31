# Issue label triage

- **Trigger:** GitHub · Label added
- **Guards:** Review Only · Forks excluded
- **Runs:** Solo · Repro & scope brief
- **Mode:** Review Only
- **Where:** This Mac (with `gh` signed in)

## Setup in Dockazor

1. Open **New Session** → turn **Automate** on → choose **Solo** on your GitHub-backed project.
2. Set **When** to **Label** (for example `triage` or `bug`) and keep permissions on **Review Only**.
3. Prompt:
   > Read the issue and trace the affected code paths. Report whether the bug reproduces, which files it touches, any missing context we should ask the reporter, and a short fix outline. Leave tracked files unchanged.
4. Click **Create & Enable**.
