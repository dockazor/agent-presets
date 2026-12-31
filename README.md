# Dockazor Flows

**Runnable, plain-Markdown multi-agent workflows for [Dockazor](https://www.dockazor.com).**

[![Validate flows](https://github.com/dockazor/flows/actions/workflows/validate.yml/badge.svg)](https://github.com/dockazor/flows/actions/workflows/validate.yml)
[![Download Dockazor](https://img.shields.io/badge/Dockazor-Download%20for%20Mac-e2540f?style=flat-square&logo=apple&logoColor=white)](https://www.dockazor.com/download/)
[![Homebrew](https://img.shields.io/badge/brew-dockazor%2Ftap%2Fdockazor-1d1d1f?style=flat-square&logo=homebrew&logoColor=white)](https://github.com/dockazor/homebrew-tap)
[![License: MIT](https://img.shields.io/badge/License-MIT-555555?style=flat-square)](./LICENSE)

A `.dockazor-flow` file describes an engineering process as steps: **agent steps**, **side-by-side parallel blocks**, **commands**, **human checkpoints**, and **way-back loops** that return work to an earlier step when a review or check finds a problem.

Because every flow is plain Markdown, you can read every brief right here on GitHub before you run it—and import any flow into Dockazor with one file, no cloud account, and every agent starting at `Ask Me` permissions.

---

## Use a flow in 30 seconds

1. Install [Dockazor](https://www.dockazor.com/download/) (macOS 14.4+, Apple silicon, no sign-up):
   ```sh
   brew install --cask dockazor/tap/dockazor
   ```
2. Download any `.dockazor-flow` file below.
3. Open Dockazor → **Flows** (`⌃⌘L`) → **Import…** and select the file.
4. Pick which agent runs each step when you launch it—for example, **Claude Code** on Plan & Build and **Codex** on Review (or any mix of Claude Code, Codex, OpenCode, Grok Build, Antigravity, or your own CLI agent).

---

## Community Flows

High-signal workflows built for real multi-agent engineering. Every flow uses `agent: any` so you can pair any providers at run time.

| Flow | What it does | Steps | File |
|---|---|---|---|
| **Cross-provider PR gauntlet** | Plan, build, then run two independent reviews side by side (correctness + security) with automatic way-backs before sign-off | 4 | [cross-provider-pr-gauntlet.dockazor-flow](./flows/community/cross-provider-pr-gauntlet.dockazor-flow) |
| **TDD red-green-refactor** | Write failing tests first, human confirms spec, minimal implementation, refactor, then independent assertion audit | 6 | [tdd-red-green-refactor.dockazor-flow](./flows/community/tdd-red-green-refactor.dockazor-flow) |
| **Security audit** | Read-only attack-surface map, parallel Auth & Input/Execution audits, and false-positive triage (`goal: optional`) | 4 | [security-audit.dockazor-flow](./flows/community/security-audit.dockazor-flow) |
| **PR review triage** | Group PR comments into Must Fix / Clarify / Push Back, apply fixes, draft replies, and verify nothing was missed | 5 | [pr-review-triage.dockazor-flow](./flows/community/pr-review-triage.dockazor-flow) |
| **Legacy module migration** | Pin existing behavior with characterization tests, migrate incrementally, then run parallel parity & caller checks | 5 | [legacy-module-migration.dockazor-flow](./flows/community/legacy-module-migration.dockazor-flow) |
| **Flaky test hunt** | Diagnose real nondeterminism, fix deterministically without sleeps or retries, and stress-verify across repeated runs | 5 | [flaky-test-hunt.dockazor-flow](./flows/community/flaky-test-hunt.dockazor-flow) |
| **Database migration check** | Plan schema + lock/rollback impact, confirm strategy, implement with tests, and run an independent rollout safety review | 5 | [database-migration-check.dockazor-flow](./flows/community/database-migration-check.dockazor-flow) |
| **API contract sync** | Audit route/schema drift, sync server + client + tests + docs together, and independently verify full parity | 4 | [api-contract-sync.dockazor-flow](./flows/community/api-contract-sync.dockazor-flow) |
| **Incident root cause** | Isolate trigger vs. root cause, confirm diagnosis, ship minimal hotfix + regression test, check blast radius, draft post-mortem | 6 | [incident-root-cause.dockazor-flow](./flows/community/incident-root-cause.dockazor-flow) |
| **Dead code cleanup** | Inventory verified unused code with proof, approve deletion list, remove cleanly, and verify no dynamic callers broke (`goal: optional`) | 5 | [dead-code-cleanup.dockazor-flow](./flows/community/dead-code-cleanup.dockazor-flow) |
| **Error message polish** | Audit user-facing errors for leaked internals or dead ends, rewrite with clear next steps + tests, and review tone (`goal: optional`) | 4 | [error-message-polish.dockazor-flow](./flows/community/error-message-polish.dockazor-flow) |
| **Repo architecture brief** | Read-only onboarding map: scope, parallel Module & Data-Flow exploration, and a 1-page codebase brief (`goal: optional`) | 4 | [repo-architecture-brief.dockazor-flow](./flows/community/repo-architecture-brief.dockazor-flow) |
| **UI state completeness** | Audit loading, empty, error, keyboard, dark-mode, and narrow states, implement approved gaps, and verify recovery | 5 | [ui-state-completeness.dockazor-flow](./flows/community/ui-state-completeness.dockazor-flow) |
| **Changelog from commits** | Group user-visible changes from a commit range, fact-check every bullet against the actual diff, and review before publishing | 3 | [changelog-from-commits.dockazor-flow](./flows/community/changelog-from-commits.dockazor-flow) |
| **Spike and design doc** | Frame constraints, explore minimalist vs. clean-slate approaches side by side, compare tradeoffs, choose a direction, and plan | 6 | [spike-and-design-doc.dockazor-flow](./flows/community/spike-and-design-doc.dockazor-flow) |

---

## Official Shipped Flows

These twelve flows come built into Dockazor. They are published here so you can read, diff, reference, or fork them as a starting point for your own process.

| Flow | Steps | File |
|---|---|---|
| **Pass** | Plan → Plan check → Build → Side-by-side Reviews → Your check | [pass.dockazor-flow](./flows/official/pass.dockazor-flow) |
| **Small fix** | Build → Review → Your check | [small-fix.dockazor-flow](./flows/official/small-fix.dockazor-flow) |
| **Bug fix** | Reproduce → Confirm failure → Repair → Verify → Accept fix | [bug-fix.dockazor-flow](./flows/official/bug-fix.dockazor-flow) |
| **Feature delivery** | Define scope → Approve scope → Implement → Independent reviews → Accept feature | [feature-delivery.dockazor-flow](./flows/official/feature-delivery.dockazor-flow) |
| **Safe refactor** | Capture behavior → Restructure → Compare behavior → Accept refactor | [safe-refactor.dockazor-flow](./flows/official/safe-refactor.dockazor-flow) |
| **Performance tuning** | Measure baseline → Confirm benchmark → Optimize → Remeasure → Accept tradeoff | [performance-tuning.dockazor-flow](./flows/official/performance-tuning.dockazor-flow) |
| **Test coverage** | Map gaps → Add tests → Challenge tests → Accept coverage | [test-coverage.dockazor-flow](./flows/official/test-coverage.dockazor-flow) |
| **Dependency upgrade** | Assess impact → Approve version → Upgrade → Check consumers → Accept upgrade | [dependency-upgrade.dockazor-flow](./flows/official/dependency-upgrade.dockazor-flow) |
| **Accessibility pass** | Audit journey → Remove barriers → Replay journey → Accept experience | [accessibility-pass.dockazor-flow](./flows/official/accessibility-pass.dockazor-flow) |
| **Documentation** | Write guide → Follow guide → Editorial review → Accept guide | [documentation.dockazor-flow](./flows/official/documentation.dockazor-flow) |
| **Code review** | Set review range → Confirm range → Parallel Inspect → Validate findings → Review findings | [code-review.dockazor-flow](./flows/official/code-review.dockazor-flow) |
| **Release readiness** | Identify candidate → Confirm candidate → Run checks → Assess rollout → Recommend decision → Accept assessment | [release-readiness.dockazor-flow](./flows/official/release-readiness.dockazor-flow) |

---

## Contribute a flow

Have a multi-agent workflow that catches real bugs or saves your team hours? Open a pull request—CI validates every `.dockazor-flow` file automatically.

- Read the format specification: [SPEC.md](./SPEC.md)
- Read contribution guidelines: [CONTRIBUTING.md](./CONTRIBUTING.md)
- Validate locally before opening a PR:
  ```sh
  node scripts/validate.mjs
  ```

### Show the badge in your own repo

If you keep `.dockazor-flow` files in your repository, you can link back with:

```markdown
[![Dockazor Flow](https://img.shields.io/badge/Dockazor-.dockazor--flow-e2540f?style=flat-square)](https://github.com/dockazor/flows)
```
