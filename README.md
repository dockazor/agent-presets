# Dockazor Agent Presets

**Ready-to-run Flows and Automations for [Dockazor](https://www.dockazor.com).**

[![Download Dockazor](https://img.shields.io/badge/Dockazor-Download%20for%20Mac-e2540f?style=flat-square&logo=apple&logoColor=white)](https://www.dockazor.com/download/)
[![Homebrew](https://img.shields.io/badge/brew-dockazor%2Ftap%2Fdockazor-1d1d1f?style=flat-square&logo=homebrew&logoColor=white)](https://github.com/dockazor/homebrew-tap)
[![License: MIT](https://img.shields.io/badge/License-MIT-555555?style=flat-square)](./LICENSE)

This repository holds two kinds of Dockazor presets under one roof:
- **Flows (`.dockazor-flow`):** plain-Markdown multi-step pipelines—agent steps, side-by-side parallel reviews, commands, human checkpoints, and bounded way-back loops.
- **Automations (`automations/`):** schedules and triggers (quiet repo, new commits, GitHub PR/label/CI) with built-in working hours, usage-limit caps, and a fresh git worktree per editing run.

Every preset works with Claude Code, Codex, OpenCode, Grok Build, Antigravity, or any CLI—using your own sign-ins and no account. Click any diagram below to inspect it before running.

```sh
brew install --cask dockazor/tap/dockazor
```

Import any `.dockazor-flow` via **Flows** (`⌃⌘L`) → **Import…** · [Flow Format Spec](./SPEC.md) · [Contribute](./CONTRIBUTING.md)

**Jump to:** [Automations](#automations) · [Flows: Build & Ship](#build--ship) · [Review, Security & Triage](#review-security--triage) · [Debug, Test & Performance](#debug-test--performance) · [Refactor, Migrate & Docs](#refactor-migrate--docs)

---

## Automations

Ready-to-configure Dockazor Automations pairing real triggers and usage guards with Flows or Solo sessions.

### Nightly security audit &nbsp; <sub>[Setup guide](./automations/nightly-security-audit.md) · runs [Security audit](./flows/community/security-audit.dockazor-flow)</sub>
Run parallel auth and input-safety audits overnight only when usage stays below 60%.
<a href="./automations/nightly-security-audit.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-nightly-security-audit-dark.svg"><img alt="Nightly security audit automation diagram" src="./diagrams/automation-nightly-security-audit-light.svg"></picture></a>

### Idle test coverage &nbsp; <sub>[Setup guide](./automations/idle-test-coverage.md) · runs [Test coverage](./flows/official/test-coverage.dockazor-flow)</sub>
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

### Pull request cross-agent review &nbsp; <sub>[Setup guide](./automations/pr-cross-agent-review.md) · runs [Code review](./flows/official/code-review.dockazor-flow)</sub>
On pull requests, run parallel correctness and compatibility reviews in Review Only mode.
<a href="./automations/pr-cross-agent-review.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-pr-cross-agent-review-dark.svg"><img alt="Pull request cross-agent review automation diagram" src="./diagrams/automation-pr-cross-agent-review-light.svg"></picture></a>

### Issue label triage &nbsp; <sub>[Setup guide](./automations/issue-label-triage.md)</sub>
When an issue gets labeled, trace affected files and summarize repro steps in Review Only mode.
<a href="./automations/issue-label-triage.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-issue-label-triage-dark.svg"><img alt="Issue label triage automation diagram" src="./diagrams/automation-issue-label-triage-light.svg"></picture></a>

### Commit release-notes digest &nbsp; <sub>[Setup guide](./automations/commit-release-notes-digest.md) · runs [Changelog from commits](./flows/community/changelog-from-commits.dockazor-flow)</sub>
On new commits to main, draft fact-checked user-visible release notes without editing files.
<a href="./automations/commit-release-notes-digest.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/automation-commit-release-notes-digest-dark.svg"><img alt="Commit release-notes digest automation diagram" src="./diagrams/automation-commit-release-notes-digest-light.svg"></picture></a>

---

## Build & Ship

### Cross-provider PR gauntlet &nbsp; <sub>[View file](./flows/community/cross-provider-pr-gauntlet.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/cross-provider-pr-gauntlet.dockazor-flow)</sub>
Plan, build, then run independent correctness and security reviews side by side before sign-off.
<a href="./flows/community/cross-provider-pr-gauntlet.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/cross-provider-pr-gauntlet-dark.svg"><img alt="Cross-provider PR gauntlet flow diagram" src="./diagrams/cross-provider-pr-gauntlet-light.svg"></picture></a>

### Pass &nbsp; <sub>built into Dockazor · [View file](./flows/official/pass.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/pass.dockazor-flow)</sub>
Plan, check the plan against the code, build commit by commit, run two reviews side by side, then sign off.
<a href="./flows/official/pass.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/pass-dark.svg"><img alt="Pass flow diagram" src="./diagrams/pass-light.svg"></picture></a>

### Feature delivery &nbsp; <sub>built into Dockazor · [View file](./flows/official/feature-delivery.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/feature-delivery.dockazor-flow)</sub>
Approve explicit scope and examples up front, implement, then verify behavior and integration side by side.
<a href="./flows/official/feature-delivery.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/feature-delivery-dark.svg"><img alt="Feature delivery flow diagram" src="./diagrams/feature-delivery-light.svg"></picture></a>

### Small fix &nbsp; <sub>built into Dockazor · [View file](./flows/official/small-fix.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/small-fix.dockazor-flow)</sub>
Fastest path for tightly scoped edits: build, independent review with way-backs, and your check.
<a href="./flows/official/small-fix.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/small-fix-dark.svg"><img alt="Small fix flow diagram" src="./diagrams/small-fix-light.svg"></picture></a>

### Spike and design doc &nbsp; <sub>[View file](./flows/community/spike-and-design-doc.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/spike-and-design-doc.dockazor-flow)</sub>
Frame constraints, explore minimalist vs. clean-slate approaches in parallel, compare tradeoffs, then write the plan.
<a href="./flows/community/spike-and-design-doc.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/spike-and-design-doc-dark.svg"><img alt="Spike and design doc flow diagram" src="./diagrams/spike-and-design-doc-light.svg"></picture></a>

### Release readiness &nbsp; <sub>built into Dockazor · [View file](./flows/official/release-readiness.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/release-readiness.dockazor-flow)</sub>
Rehearse a release candidate: confirm range, run local checks, assess rollout and rollback, and recommend go/hold.
<a href="./flows/official/release-readiness.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/release-readiness-dark.svg"><img alt="Release readiness flow diagram" src="./diagrams/release-readiness-light.svg"></picture></a>

---

## Review, Security & Triage

### Code review &nbsp; <sub>built into Dockazor · [View file](./flows/official/code-review.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/code-review.dockazor-flow)</sub>
Confirm commit range, run parallel correctness and compatibility reviews, and filter out false positives before reporting.
<a href="./flows/official/code-review.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/code-review-dark.svg"><img alt="Code review flow diagram" src="./diagrams/code-review-light.svg"></picture></a>

### Security audit &nbsp; <sub>`goal: optional` · [View file](./flows/community/security-audit.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/security-audit.dockazor-flow)</sub>
Read-only attack-surface map, parallel auth and input-safety audits, and verified severity-ranked triage.
<a href="./flows/community/security-audit.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/security-audit-dark.svg"><img alt="Security audit flow diagram" src="./diagrams/security-audit-light.svg"></picture></a>

### PR review triage &nbsp; <sub>[View file](./flows/community/pr-review-triage.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/pr-review-triage.dockazor-flow)</sub>
Group review comments into must-fix vs. push-back, apply approved fixes, draft replies, and verify nothing was missed.
<a href="./flows/community/pr-review-triage.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/pr-review-triage-dark.svg"><img alt="PR review triage flow diagram" src="./diagrams/pr-review-triage-light.svg"></picture></a>

### API contract sync &nbsp; <sub>[View file](./flows/community/api-contract-sync.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/api-contract-sync.dockazor-flow)</sub>
Audit route and schema drift, align server, client types, tests, and docs together, then verify full parity.
<a href="./flows/community/api-contract-sync.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/api-contract-sync-dark.svg"><img alt="API contract sync flow diagram" src="./diagrams/api-contract-sync-light.svg"></picture></a>

### Accessibility pass &nbsp; <sub>built into Dockazor · [View file](./flows/official/accessibility-pass.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/accessibility-pass.dockazor-flow)</sub>
Audit keyboard navigation, focus, and accessible state, remove confirmed barriers, and replay the journey keyboard-only.
<a href="./flows/official/accessibility-pass.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/accessibility-pass-dark.svg"><img alt="Accessibility pass flow diagram" src="./diagrams/accessibility-pass-light.svg"></picture></a>

---

## Debug, Test & Performance

### TDD red-green-refactor &nbsp; <sub>[View file](./flows/community/tdd-red-green-refactor.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/tdd-red-green-refactor.dockazor-flow)</sub>
Write failing tests first, confirm the spec, implement minimally, refactor cleanly, and audit that no assertion was weakened.
<a href="./flows/community/tdd-red-green-refactor.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/tdd-red-green-refactor-dark.svg"><img alt="TDD red-green-refactor flow diagram" src="./diagrams/tdd-red-green-refactor-light.svg"></picture></a>

### Bug fix &nbsp; <sub>built into Dockazor · [View file](./flows/official/bug-fix.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/bug-fix.dockazor-flow)</sub>
Reproduce with a minimal example first, confirm the failure, add a regression test + fix, then independently verify.
<a href="./flows/official/bug-fix.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/bug-fix-dark.svg"><img alt="Bug fix flow diagram" src="./diagrams/bug-fix-light.svg"></picture></a>

### Flaky test hunt &nbsp; <sub>[View file](./flows/community/flaky-test-hunt.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/flaky-test-hunt.dockazor-flow)</sub>
Isolate real nondeterminism, fix deterministically without sleeps or retries, and stress-verify across repeated runs.
<a href="./flows/community/flaky-test-hunt.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/flaky-test-hunt-dark.svg"><img alt="Flaky test hunt flow diagram" src="./diagrams/flaky-test-hunt-light.svg"></picture></a>

### Incident root cause &nbsp; <sub>[View file](./flows/community/incident-root-cause.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/incident-root-cause.dockazor-flow)</sub>
Separate trigger from root cause, ship minimal hotfix + regression test, check blast radius, and draft a blameless post-mortem.
<a href="./flows/community/incident-root-cause.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/incident-root-cause-dark.svg"><img alt="Incident root cause flow diagram" src="./diagrams/incident-root-cause-light.svg"></picture></a>

### Test coverage &nbsp; <sub>built into Dockazor · [View file](./flows/official/test-coverage.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/test-coverage.dockazor-flow)</sub>
Rank high-impact uncovered cases, add deterministic boundary tests, and challenge assertions against plausible defects.
<a href="./flows/official/test-coverage.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/test-coverage-dark.svg"><img alt="Test coverage flow diagram" src="./diagrams/test-coverage-light.svg"></picture></a>

### Performance tuning &nbsp; <sub>built into Dockazor · [View file](./flows/official/performance-tuning.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/performance-tuning.dockazor-flow)</sub>
Measure baseline medians first, optimize one variable at a time, and remeasure to separate real gains from noise.
<a href="./flows/official/performance-tuning.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/performance-tuning-dark.svg"><img alt="Performance tuning flow diagram" src="./diagrams/performance-tuning-light.svg"></picture></a>

---

## Refactor, Migrate & Docs

### Safe refactor &nbsp; <sub>built into Dockazor · [View file](./flows/official/safe-refactor.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/safe-refactor.dockazor-flow)</sub>
Pin observable behavior with characterization tests, restructure cleanly, then verify callers and outputs stayed identical.
<a href="./flows/official/safe-refactor.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/safe-refactor-dark.svg"><img alt="Safe refactor flow diagram" src="./diagrams/safe-refactor-light.svg"></picture></a>

### Legacy module migration &nbsp; <sub>[View file](./flows/community/legacy-module-migration.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/legacy-module-migration.dockazor-flow)</sub>
Lock down existing behavior, migrate incrementally, then run parallel behavioral-parity and caller-cleanup reviews.
<a href="./flows/community/legacy-module-migration.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/legacy-module-migration-dark.svg"><img alt="Legacy module migration flow diagram" src="./diagrams/legacy-module-migration-light.svg"></picture></a>

### Database migration check &nbsp; <sub>[View file](./flows/community/database-migration-check.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/database-migration-check.dockazor-flow)</sub>
Plan lock impact and rollback strategy, approve deploy ordering, implement with populated-data tests, and review safety.
<a href="./flows/community/database-migration-check.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/database-migration-check-dark.svg"><img alt="Database migration check flow diagram" src="./diagrams/database-migration-check-light.svg"></picture></a>

### Dependency upgrade &nbsp; <sub>built into Dockazor · [View file](./flows/official/dependency-upgrade.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/dependency-upgrade.dockazor-flow)</sub>
Assess breaking changes and rollback steps, approve target version, upgrade cleanly, and inspect lockfile churn and consumers.
<a href="./flows/official/dependency-upgrade.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/dependency-upgrade-dark.svg"><img alt="Dependency upgrade flow diagram" src="./diagrams/dependency-upgrade-light.svg"></picture></a>

### Dead code cleanup &nbsp; <sub>`goal: optional` · [View file](./flows/community/dead-code-cleanup.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/dead-code-cleanup.dockazor-flow)</sub>
Inventory unused symbols with reference proof, approve deletions, remove cleanly, and verify no dynamic callers broke.
<a href="./flows/community/dead-code-cleanup.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/dead-code-cleanup-dark.svg"><img alt="Dead code cleanup flow diagram" src="./diagrams/dead-code-cleanup-light.svg"></picture></a>

### Error message polish &nbsp; <sub>`goal: optional` · [View file](./flows/community/error-message-polish.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/error-message-polish.dockazor-flow)</sub>
Audit error paths for leaked internals or dead ends, rewrite with clear next steps + tests, and review copy.
<a href="./flows/community/error-message-polish.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/error-message-polish-dark.svg"><img alt="Error message polish flow diagram" src="./diagrams/error-message-polish-light.svg"></picture></a>

### UI state completeness &nbsp; <sub>[View file](./flows/community/ui-state-completeness.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/ui-state-completeness.dockazor-flow)</sub>
Audit loading, empty, error, keyboard, dark-mode, and narrow-viewport states, implement approved gaps, and verify recovery.
<a href="./flows/community/ui-state-completeness.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/ui-state-completeness-dark.svg"><img alt="UI state completeness flow diagram" src="./diagrams/ui-state-completeness-light.svg"></picture></a>

### Repo architecture brief &nbsp; <sub>`goal: optional` · [View file](./flows/community/repo-architecture-brief.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/repo-architecture-brief.dockazor-flow)</sub>
Read-only onboarding map: scope the repo, explore modules and data flow side by side, and synthesize a 1-page brief.
<a href="./flows/community/repo-architecture-brief.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/repo-architecture-brief-dark.svg"><img alt="Repo architecture brief flow diagram" src="./diagrams/repo-architecture-brief-light.svg"></picture></a>

### Documentation &nbsp; <sub>built into Dockazor · [View file](./flows/official/documentation.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/documentation.dockazor-flow)</sub>
Update the canonical guide, walk through it cold as a first-time reader in a temp directory, and run editorial review.
<a href="./flows/official/documentation.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/documentation-dark.svg"><img alt="Documentation flow diagram" src="./diagrams/documentation-light.svg"></picture></a>

### Changelog from commits &nbsp; <sub>[View file](./flows/community/changelog-from-commits.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/changelog-from-commits.dockazor-flow)</sub>
Group user-visible changes from a commit range, fact-check every bullet against the actual diff, and approve before publishing.
<a href="./flows/community/changelog-from-commits.dockazor-flow"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/changelog-from-commits-dark.svg"><img alt="Changelog from commits flow diagram" src="./diagrams/changelog-from-commits-light.svg"></picture></a>

---

## Contribute a flow

Open a pull request with your `.dockazor-flow` under `flows/community/`—CI validates the format and checks that diagrams match automatically.

```sh
node scripts/render-diagrams.mjs
node scripts/validate.mjs
```

- Format specification: [SPEC.md](./SPEC.md)
- Contribution guide: [CONTRIBUTING.md](./CONTRIBUTING.md)

### Badge for your own repo

```markdown
[![Dockazor Flow](https://img.shields.io/badge/Dockazor-.dockazor--flow-e2540f?style=flat-square)](https://github.com/dockazor/agent-presets)
```
