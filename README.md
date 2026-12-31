# Dockazor Agent Presets

**Ready-to-run Flows and Automations for [Dockazor](https://www.dockazor.com).**

[![Download Dockazor](https://img.shields.io/badge/Dockazor-Download%20for%20Mac-e2540f?style=flat-square&logo=apple&logoColor=white)](https://www.dockazor.com/download/)
[![Browse Presets](https://img.shields.io/badge/Browse-dockazor.com%2Fpresets%2Fflows-0867ce?style=flat-square)](https://www.dockazor.com/presets/flows/)
[![Homebrew](https://img.shields.io/badge/brew-dockazor%2Ftap%2Fdockazor-1d1d1f?style=flat-square&logo=homebrew&logoColor=white)](https://github.com/dockazor/homebrew-tap)
[![License: MIT](https://img.shields.io/badge/License-MIT-555555?style=flat-square)](./LICENSE)

This repository holds two kinds of Dockazor presets under one roof:
- **Flows (`.dockazor-flow`):** plain-Markdown multi-step pipelines — agent steps, side-by-side parallel reviews, commands, human checkpoints, and bounded way-back loops.
- **Automations (`automations/`):** schedules and triggers (quiet repo, new commits, GitHub PR/label/CI) with built-in working hours, usage-limit caps, and a fresh git worktree per editing run.

Every preset works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, or any CLI — using your own sign-ins and no account. Choose an agent for each step when you run the flow.

```sh
brew install --cask dockazor/tap/dockazor
```

Import any `.dockazor-flow` via **File → Import Flow…** in Dockazor · [Browse on dockazor.com](https://www.dockazor.com/presets/flows/) · [Flow Format Spec](./SPEC.md) · [Contribute](./CONTRIBUTING.md)

**Jump to:** [Automations](#automations) · [Decide what to build](#decide-what-to-build) · [Build & fix](#build--fix) · [Check & release](#check--release)

---

## Automations

Ready-to-configure Dockazor Automations pairing real triggers and usage guards with Flows or Solo sessions.

### Nightly security audit &nbsp; <sub>[Setup guide](./automations/nightly-security-audit.md) · runs [Security audit](./flows/community/security-audit.dockazor-flow)</sub>
Run parallel auth and input-safety audits overnight only when usage stays below 60%.
<a href="./automations/nightly-security-audit.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-nightly-security-audit-dark.svg"><img alt="Nightly security audit automation diagram" src="./diagrams/automation-nightly-security-audit-light.svg"></picture></a>

### Idle test coverage &nbsp; <sub>[Setup guide](./automations/idle-test-coverage.md) · runs [Add missing tests](./flows/official/add-missing-tests.dockazor-flow)</sub>
After 30 quiet minutes during working hours, add deterministic tests in a fresh worktree.
<a href="./automations/idle-test-coverage.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-idle-test-coverage-dark.svg"><img alt="Idle test coverage automation diagram" src="./diagrams/automation-idle-test-coverage-light.svg"></picture></a>

### CI failure diagnosis &nbsp; <sub>[Setup guide](./automations/ci-failure-diagnosis.md)</sub>
When a GitHub CI check fails, diagnose the exact root cause in Review Only mode without touching files.
<a href="./automations/ci-failure-diagnosis.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-ci-failure-diagnosis-dark.svg"><img alt="CI failure diagnosis automation diagram" src="./diagrams/automation-ci-failure-diagnosis-light.svg"></picture></a>

### Commit API contract check &nbsp; <sub>[Setup guide](./automations/commit-api-contract-check.md) · runs [API contract sync](./flows/community/api-contract-sync.dockazor-flow)</sub>
On new commits, check server routes, client types, tests, and docs for drift in a new worktree.
<a href="./automations/commit-api-contract-check.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-commit-api-contract-check-dark.svg"><img alt="Commit API contract check automation diagram" src="./diagrams/automation-commit-api-contract-check-light.svg"></picture></a>

### Weekly dead code sweep &nbsp; <sub>[Setup guide](./automations/weekly-dead-code-sweep.md) · runs [Dead code cleanup](./flows/community/dead-code-cleanup.dockazor-flow)</sub>
Every Sunday morning, inventory verified unused code and pause at Approve deletions before removing anything.
<a href="./automations/weekly-dead-code-sweep.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-weekly-dead-code-sweep-dark.svg"><img alt="Weekly dead code sweep automation diagram" src="./diagrams/automation-weekly-dead-code-sweep-light.svg"></picture></a>

### Pull request cross-agent review &nbsp; <sub>[Setup guide](./automations/pr-cross-agent-review.md) · runs [Review changes](./flows/official/review-changes.dockazor-flow)</sub>
On pull requests, run parallel intent, correctness, and security reviews in Review Only mode.
<a href="./automations/pr-cross-agent-review.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-pr-cross-agent-review-dark.svg"><img alt="Pull request cross-agent review automation diagram" src="./diagrams/automation-pr-cross-agent-review-light.svg"></picture></a>

### Issue label triage &nbsp; <sub>[Setup guide](./automations/issue-label-triage.md)</sub>
When an issue gets labeled, trace affected files and summarize repro steps in Review Only mode.
<a href="./automations/issue-label-triage.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-issue-label-triage-dark.svg"><img alt="Issue label triage automation diagram" src="./diagrams/automation-issue-label-triage-light.svg"></picture></a>

### Commit release-notes digest &nbsp; <sub>[Setup guide](./automations/commit-release-notes-digest.md) · runs [Changelog from commits](./flows/community/changelog-from-commits.dockazor-flow)</sub>
On new commits to main, draft fact-checked user-visible release notes without editing files.
<a href="./automations/commit-release-notes-digest.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-commit-release-notes-digest-dark.svg"><img alt="Commit release-notes digest automation diagram" src="./diagrams/automation-commit-release-notes-digest-light.svg"></picture></a>

---

## Decide what to build

### Prototype an idea &nbsp; <sub>built into Dockazor · asks you once · [View file](./flows/official/prototype-an-idea.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/prototype-an-idea.dockazor-flow)</sub>
Give it an idea in a sentence or two; get three working versions to compare and a recommendation.
<a href="./flows/official/prototype-an-idea.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/prototype-an-idea-dark.svg"><img alt="Prototype an idea flow diagram" src="./diagrams/prototype-an-idea-light.svg"></picture></a>

### Write a spec &nbsp; <sub>built into Dockazor · asks you once · [View file](./flows/official/write-a-spec.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/write-a-spec.dockazor-flow)</sub>
Give it a problem or feature request; get a two-page spec checked against the product.
<a href="./flows/official/write-a-spec.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/write-a-spec-dark.svg"><img alt="Write a spec flow diagram" src="./diagrams/write-a-spec-light.svg"></picture></a>

### Investigate a question &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/investigate-a-question.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/investigate-a-question.dockazor-flow)</sub>
Give it a technical or product question; get one recommendation with its evidence and costs.
<a href="./flows/official/investigate-a-question.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/investigate-a-question-dark.svg"><img alt="Investigate a question flow diagram" src="./diagrams/investigate-a-question-light.svg"></picture></a>

### Turn feedback into priorities &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/turn-feedback-into-priorities.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/turn-feedback-into-priorities.dockazor-flow)</sub>
Give it files or a connected feedback tool; get the top five problems ranked with exact quotes.
<a href="./flows/official/turn-feedback-into-priorities.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/turn-feedback-into-priorities-dark.svg"><img alt="Turn feedback into priorities flow diagram" src="./diagrams/turn-feedback-into-priorities-light.svg"></picture></a>

### Spike and design doc &nbsp; <sub>community · [View file](./flows/community/spike-and-design-doc.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/spike-and-design-doc.dockazor-flow)</sub>
Frame constraints, explore minimalist vs. clean-slate approaches in parallel, compare tradeoffs, then write the plan.
<a href="./flows/community/spike-and-design-doc.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/spike-and-design-doc-dark.svg"><img alt="Spike and design doc flow diagram" src="./diagrams/spike-and-design-doc-light.svg"></picture></a>

### Repo architecture brief &nbsp; <sub>community · `goal: optional` · [View file](./flows/community/repo-architecture-brief.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/repo-architecture-brief.dockazor-flow)</sub>
Read-only onboarding map: scope the repo, explore modules and data flow side by side, and summarize in one page.
<a href="./flows/community/repo-architecture-brief.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/repo-architecture-brief-dark.svg"><img alt="Repo architecture brief flow diagram" src="./diagrams/repo-architecture-brief-light.svg"></picture></a>

---

## Build & fix

### Build a feature &nbsp; <sub>built into Dockazor · asks you once · [View file](./flows/official/build-a-feature.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/build-a-feature.dockazor-flow)</sub>
Plan once for your approval, write failing tests, build, and run parallel behavior and integration reviews.
<a href="./flows/official/build-a-feature.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/build-a-feature-dark.svg"><img alt="Build a feature flow diagram" src="./diagrams/build-a-feature-light.svg"></picture></a>

### Fix a bug &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/fix-a-bug.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/fix-a-bug.dockazor-flow)</sub>
Reproduce locally, write a failing test, fix the root cause, and verify on the final commit.
<a href="./flows/official/fix-a-bug.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/fix-a-bug-dark.svg"><img alt="Fix a bug flow diagram" src="./diagrams/fix-a-bug-light.svg"></picture></a>

### Make a small change &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/make-a-small-change.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/make-a-small-change.dockazor-flow)</sub>
Make that exact change and nothing else, then review the commits and affected tests.
<a href="./flows/official/make-a-small-change.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/make-a-small-change-dark.svg"><img alt="Make a small change flow diagram" src="./diagrams/make-a-small-change-light.svg"></picture></a>

### Clean up old code &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/clean-up-old-code.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/clean-up-old-code.dockazor-flow)</sub>
Pin today’s behavior with tests, simplify in small commits, and prove behavior stayed identical.
<a href="./flows/official/clean-up-old-code.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/clean-up-old-code-dark.svg"><img alt="Clean up old code flow diagram" src="./diagrams/clean-up-old-code-light.svg"></picture></a>

### Cross-provider PR gauntlet &nbsp; <sub>community · [View file](./flows/community/cross-provider-pr-gauntlet.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/cross-provider-pr-gauntlet.dockazor-flow)</sub>
Plan, build, then run independent correctness and security reviews side by side before sign-off.
<a href="./flows/community/cross-provider-pr-gauntlet.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/cross-provider-pr-gauntlet-dark.svg"><img alt="Cross-provider PR gauntlet flow diagram" src="./diagrams/cross-provider-pr-gauntlet-light.svg"></picture></a>

### TDD red-green-refactor &nbsp; <sub>community · [View file](./flows/community/tdd-red-green-refactor.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/tdd-red-green-refactor.dockazor-flow)</sub>
Write failing tests first, confirm the spec, implement minimally, refactor cleanly, and audit assertions.
<a href="./flows/community/tdd-red-green-refactor.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/tdd-red-green-refactor-dark.svg"><img alt="TDD red-green-refactor flow diagram" src="./diagrams/tdd-red-green-refactor-light.svg"></picture></a>

### Flaky test hunt &nbsp; <sub>community · [View file](./flows/community/flaky-test-hunt.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/flaky-test-hunt.dockazor-flow)</sub>
Isolate real nondeterminism, fix deterministically without sleeps or retries, and stress-verify across repeated runs.
<a href="./flows/community/flaky-test-hunt.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/flaky-test-hunt-dark.svg"><img alt="Flaky test hunt flow diagram" src="./diagrams/flaky-test-hunt-light.svg"></picture></a>

### Incident root cause &nbsp; <sub>community · [View file](./flows/community/incident-root-cause.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/incident-root-cause.dockazor-flow)</sub>
Isolate root cause, ship minimal hotfix with regression test, check blast radius, and draft a blameless post-mortem.
<a href="./flows/community/incident-root-cause.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/incident-root-cause-dark.svg"><img alt="Incident root cause flow diagram" src="./diagrams/incident-root-cause-light.svg"></picture></a>

### Legacy module migration &nbsp; <sub>community · [View file](./flows/community/legacy-module-migration.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/legacy-module-migration.dockazor-flow)</sub>
Lock down existing behavior, migrate incrementally, then run parallel parity and caller-cleanup reviews.
<a href="./flows/community/legacy-module-migration.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/legacy-module-migration-dark.svg"><img alt="Legacy module migration flow diagram" src="./diagrams/legacy-module-migration-light.svg"></picture></a>

### Database migration check &nbsp; <sub>community · [View file](./flows/community/database-migration-check.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/database-migration-check.dockazor-flow)</sub>
Plan table lock impact and rollback steps, approve deploy ordering, implement with tests, and review migration safety.
<a href="./flows/community/database-migration-check.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/database-migration-check-dark.svg"><img alt="Database migration check flow diagram" src="./diagrams/database-migration-check-light.svg"></picture></a>

### Dead code cleanup &nbsp; <sub>community · `goal: optional` · [View file](./flows/community/dead-code-cleanup.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/dead-code-cleanup.dockazor-flow)</sub>
Inventory verified unused code with proof, approve deletions, remove cleanly, and verify no caller broke.
<a href="./flows/community/dead-code-cleanup.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/dead-code-cleanup-dark.svg"><img alt="Dead code cleanup flow diagram" src="./diagrams/dead-code-cleanup-light.svg"></picture></a>

### Error message polish &nbsp; <sub>community · `goal: optional` · [View file](./flows/community/error-message-polish.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/error-message-polish.dockazor-flow)</sub>
Audit user-facing error paths for leaked internals or dead ends, rewrite with clear next steps, and review copy.
<a href="./flows/community/error-message-polish.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/error-message-polish-dark.svg"><img alt="Error message polish flow diagram" src="./diagrams/error-message-polish-light.svg"></picture></a>

### UI state completeness &nbsp; <sub>community · [View file](./flows/community/ui-state-completeness.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/ui-state-completeness.dockazor-flow)</sub>
Audit loading, empty, error, keyboard, dark-mode, and narrow states, implement missing states, and verify recovery.
<a href="./flows/community/ui-state-completeness.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/ui-state-completeness-dark.svg"><img alt="UI state completeness flow diagram" src="./diagrams/ui-state-completeness-light.svg"></picture></a>

---

## Check & release

### Review changes &nbsp; <sub>built into Dockazor · finishes on its own · `goal: optional` · [View file](./flows/official/review-changes.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/review-changes.dockazor-flow)</sub>
Inspect commits in parallel for intent, correctness, and security, then drop false positives and report confirmed problems only.
<a href="./flows/official/review-changes.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/review-changes-dark.svg"><img alt="Review changes flow diagram" src="./diagrams/review-changes-light.svg"></picture></a>

### Resolve review comments &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/resolve-review-comments.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/resolve-review-comments.dockazor-flow)</sub>
Sort unresolved comments, fix every valid one, and draft verified replies for those left unchanged.
<a href="./flows/official/resolve-review-comments.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/resolve-review-comments-dark.svg"><img alt="Resolve review comments flow diagram" src="./diagrams/resolve-review-comments-light.svg"></picture></a>

### Add missing tests &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/add-missing-tests.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/add-missing-tests.dockazor-flow)</sub>
Rank the riskiest uncovered cases, write public-boundary tests, and challenge each test by injecting its bug in a temp copy.
<a href="./flows/official/add-missing-tests.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/add-missing-tests-dark.svg"><img alt="Add missing tests flow diagram" src="./diagrams/add-missing-tests-light.svg"></picture></a>

### Write documentation &nbsp; <sub>built into Dockazor · finishes on its own · [View file](./flows/official/write-documentation.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/write-documentation.dockazor-flow)</sub>
Write the guide from the current code, then follow it cold as a first-time reader in a temporary folder.
<a href="./flows/official/write-documentation.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/write-documentation-dark.svg"><img alt="Write documentation flow diagram" src="./diagrams/write-documentation-light.svg"></picture></a>

### Prepare a release &nbsp; <sub>built into Dockazor · finishes on its own · `goal: optional` · [View file](./flows/official/prepare-a-release.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/prepare-a-release.dockazor-flow)</sub>
Run checks, plan rollout and rollback, and write release notes in parallel for an evidence-backed Go or Hold call.
<a href="./flows/official/prepare-a-release.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/prepare-a-release-dark.svg"><img alt="Prepare a release flow diagram" src="./diagrams/prepare-a-release-light.svg"></picture></a>

### Security audit &nbsp; <sub>community · `goal: optional` · [View file](./flows/community/security-audit.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/security-audit.dockazor-flow)</sub>
Read-only attack-surface map, parallel auth and input-safety audits, and verified severity-ranked triage.
<a href="./flows/community/security-audit.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/security-audit-dark.svg"><img alt="Security audit flow diagram" src="./diagrams/security-audit-light.svg"></picture></a>

### PR review triage &nbsp; <sub>community · [View file](./flows/community/pr-review-triage.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/pr-review-triage.dockazor-flow)</sub>
Group review comments into must-fix vs. push-back, apply approved fixes, draft replies, and verify nothing was missed.
<a href="./flows/community/pr-review-triage.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/pr-review-triage-dark.svg"><img alt="PR review triage flow diagram" src="./diagrams/pr-review-triage-light.svg"></picture></a>

### API contract sync &nbsp; <sub>community · [View file](./flows/community/api-contract-sync.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/api-contract-sync.dockazor-flow)</sub>
Audit route and schema drift, align server, client types, tests, and docs together, then verify full parity.
<a href="./flows/community/api-contract-sync.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/api-contract-sync-dark.svg"><img alt="API contract sync flow diagram" src="./diagrams/api-contract-sync-light.svg"></picture></a>

### Changelog from commits &nbsp; <sub>community · `goal: optional` · [View file](./flows/community/changelog-from-commits.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/changelog-from-commits.dockazor-flow)</sub>
Group user-visible changes from a commit range, fact-check every bullet against the real diff, and approve.
<a href="./flows/community/changelog-from-commits.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/changelog-from-commits-dark.svg"><img alt="Changelog from commits flow diagram" src="./diagrams/changelog-from-commits-light.svg"></picture></a>

---

## Submit your flow or automation

Export any flow directly from Dockazor (**File → Export Flow…**) — Dockazor strips accounts, blocks credentials and hidden characters, and sets safe permissions automatically. Open a PR to `flows/community/` or `automations/` (CI validates every file against [SPEC.md](./SPEC.md)).

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the checklist.

## License

MIT — see [LICENSE](./LICENSE).
