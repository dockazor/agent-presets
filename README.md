# Dockazor Agent Presets

**Ready-to-run agent presets for [Dockazor](https://www.dockazor.com).**

[![Download Dockazor](https://img.shields.io/badge/Dockazor-Download%20for%20Mac-e2540f?style=flat-square&logo=apple&logoColor=white)](https://www.dockazor.com/download/)
[![Browse Flow Presets](https://img.shields.io/badge/Browse-dockazor.com%2Fpresets%2Fflows-0867ce?style=flat-square)](https://www.dockazor.com/presets/flows/)
[![Homebrew](https://img.shields.io/badge/brew-dockazor%2Ftap%2Fdockazor-1d1d1f?style=flat-square&logo=homebrew&logoColor=white)](https://github.com/dockazor/homebrew-tap)
[![License: MIT](https://img.shields.io/badge/License-MIT-555555?style=flat-square)](./LICENSE)

```sh
brew install --cask dockazor/tap/dockazor
```

[Browse on dockazor.com](https://www.dockazor.com/presets/flows/) · [Flow Format Spec](./SPEC.md) · [Contribute](./CONTRIBUTING.md)

---

## Flow presets

A **Flow preset** (`.dockazor-flow`) is a plain Markdown file that defines a repeatable multi-agent pass in Dockazor: each step runs in its own agent session on an isolated git worktree, with side-by-side parallel reviews, command steps, human checkpoints, and bounded way-back loops.

Every preset is provider-agnostic (`agent: any`) — choose Claude Code, Codex, OpenCode, Grok Build, Antigravity, or any installed CLI for each step when you run it, using your own sign-ins and no account.

This repository holds **21 flow presets**:
- **13 built-in flows** (`flows/official/`) — shipped inside Dockazor, organized from exploration to release.
- **8 community flows** (`flows/community/`) — extra flows for specific jobs, ready to import via **File → Import Flow…**.

**Jump to:** [Explore & spec](#explore--spec) · [Build & fix](#build--fix) · [Review & release](#review--release) · [Community flows](#community-flows) · [How to use a flow preset](#how-to-use-a-flow-preset)

---

### Explore & spec

Decide what to build and how to approach it. *(Built into Dockazor)*

#### Prototype an idea &nbsp; <sub>built in · 4 stages · 1 approval · [Overview](https://www.dockazor.com/presets/flows/prototype-an-idea/) · [View file](./flows/official/prototype-an-idea.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/prototype-an-idea.dockazor-flow)</sub>
Build three different prototypes in parallel, try them and choose the best approach.
<a href="https://www.dockazor.com/presets/flows/prototype-an-idea/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/prototype-an-idea-dark.svg"><img alt="Prototype an idea flow diagram" src="./diagrams/prototype-an-idea-light.svg"></picture></a>

#### Write a spec &nbsp; <sub>built in · 4 stages · 1 approval · [Overview](https://www.dockazor.com/presets/flows/write-a-spec/) · [View file](./flows/official/write-a-spec.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/write-a-spec.dockazor-flow)</sub>
Turn an idea into a two-page specification, checked against your existing code.
<a href="https://www.dockazor.com/presets/flows/write-a-spec/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/write-a-spec-dark.svg"><img alt="Write a spec flow diagram" src="./diagrams/write-a-spec-light.svg"></picture></a>

#### Investigate a question &nbsp; <sub>built in · 4 stages · [Overview](https://www.dockazor.com/presets/flows/investigate-a-question/) · [View file](./flows/official/investigate-a-question.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/investigate-a-question.dockazor-flow)</sub>
Research the options, test assumptions and get a recommendation.
<a href="https://www.dockazor.com/presets/flows/investigate-a-question/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/investigate-a-question-dark.svg"><img alt="Investigate a question flow diagram" src="./diagrams/investigate-a-question-light.svg"></picture></a>

#### Turn feedback into priorities &nbsp; <sub>built in · 3 stages · [Overview](https://www.dockazor.com/presets/flows/turn-feedback-into-priorities/) · [View file](./flows/official/turn-feedback-into-priorities.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/turn-feedback-into-priorities.dockazor-flow)</sub>
Gather user feedback, group it by underlying problem and rank the top five with supporting quotes.
<a href="https://www.dockazor.com/presets/flows/turn-feedback-into-priorities/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/turn-feedback-into-priorities-dark.svg"><img alt="Turn feedback into priorities flow diagram" src="./diagrams/turn-feedback-into-priorities-light.svg"></picture></a>

---

### Build & fix

Implement a feature, fix a bug or improve existing code. *(Built into Dockazor)*

#### Build a feature &nbsp; <sub>built in · 5 stages · 1 approval · [Overview](https://www.dockazor.com/presets/flows/build-a-feature/) · [View file](./flows/official/build-a-feature.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/build-a-feature.dockazor-flow)</sub>
Approve a plan, build the feature test-first and have it independently reviewed.
<a href="https://www.dockazor.com/presets/flows/build-a-feature/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/build-a-feature-dark.svg"><img alt="Build a feature flow diagram" src="./diagrams/build-a-feature-light.svg"></picture></a>

#### Fix a bug &nbsp; <sub>built in · 4 stages · [Overview](https://www.dockazor.com/presets/flows/fix-a-bug/) · [View file](./flows/official/fix-a-bug.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/fix-a-bug.dockazor-flow)</sub>
Reproduce the problem, fix its root cause and prove it stays fixed.
<a href="https://www.dockazor.com/presets/flows/fix-a-bug/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/fix-a-bug-dark.svg"><img alt="Fix a bug flow diagram" src="./diagrams/fix-a-bug-light.svg"></picture></a>

#### Make a small change &nbsp; <sub>built in · 2 stages · [Overview](https://www.dockazor.com/presets/flows/make-a-small-change/) · [View file](./flows/official/make-a-small-change.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/make-a-small-change.dockazor-flow)</sub>
Make a focused edit, update affected tests and get an independent review of the diff.
<a href="https://www.dockazor.com/presets/flows/make-a-small-change/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/make-a-small-change-dark.svg"><img alt="Make a small change flow diagram" src="./diagrams/make-a-small-change-light.svg"></picture></a>

#### Clean up old code &nbsp; <sub>built in · 3 stages · [Overview](https://www.dockazor.com/presets/flows/clean-up-old-code/) · [View file](./flows/official/clean-up-old-code.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/clean-up-old-code.dockazor-flow)</sub>
Cover existing behavior with tests, simplify the code in small commits and verify nothing changed.
<a href="https://www.dockazor.com/presets/flows/clean-up-old-code/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/clean-up-old-code-dark.svg"><img alt="Clean up old code flow diagram" src="./diagrams/clean-up-old-code-light.svg"></picture></a>

---

### Review & release

Check your work and prepare it for release. *(Built into Dockazor)*

#### Review changes &nbsp; <sub>built in · 3 stages · [Overview](https://www.dockazor.com/presets/flows/review-changes/) · [View file](./flows/official/review-changes.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/review-changes.dockazor-flow)</sub>
Get independent reviews for correctness, security and alignment with your goal.
<a href="https://www.dockazor.com/presets/flows/review-changes/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/review-changes-dark.svg"><img alt="Review changes flow diagram" src="./diagrams/review-changes-light.svg"></picture></a>

#### Resolve review comments &nbsp; <sub>built in · 3 stages · [Overview](https://www.dockazor.com/presets/flows/resolve-review-comments/) · [View file](./flows/official/resolve-review-comments.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/resolve-review-comments.dockazor-flow)</sub>
Sort unresolved pull request comments, fix valid issues and draft verified replies for each one.
<a href="https://www.dockazor.com/presets/flows/resolve-review-comments/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/resolve-review-comments-dark.svg"><img alt="Resolve review comments flow diagram" src="./diagrams/resolve-review-comments-light.svg"></picture></a>

#### Add missing tests &nbsp; <sub>built in · 3 stages · [Overview](https://www.dockazor.com/presets/flows/add-missing-tests/) · [View file](./flows/official/add-missing-tests.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/add-missing-tests.dockazor-flow)</sub>
Find the riskiest uncovered cases, write focused tests and verify each one catches real failures.
<a href="https://www.dockazor.com/presets/flows/add-missing-tests/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/add-missing-tests-dark.svg"><img alt="Add missing tests flow diagram" src="./diagrams/add-missing-tests-light.svg"></picture></a>

#### Write documentation &nbsp; <sub>built in · 2 stages · [Overview](https://www.dockazor.com/presets/flows/write-documentation/) · [View file](./flows/official/write-documentation.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/write-documentation.dockazor-flow)</sub>
Draft or update a guide from the current code, then follow every step cold to verify it.
<a href="https://www.dockazor.com/presets/flows/write-documentation/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/write-documentation-dark.svg"><img alt="Write documentation flow diagram" src="./diagrams/write-documentation-light.svg"></picture></a>

#### Prepare a release &nbsp; <sub>built in · 3 stages · [Overview](https://www.dockazor.com/presets/flows/prepare-a-release/) · [View file](./flows/official/prepare-a-release.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/official/prepare-a-release.dockazor-flow)</sub>
Run checks, plan rollout and rollback and draft release notes in parallel for a go/hold call.
<a href="https://www.dockazor.com/presets/flows/prepare-a-release/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/prepare-a-release-dark.svg"><img alt="Prepare a release flow diagram" src="./diagrams/prepare-a-release-light.svg"></picture></a>

---

### Community flows

Extra flow presets for specific jobs, ready to import via **File → Import Flow…**. [Browse community flows on dockazor.com](https://www.dockazor.com/presets/flows/?source=community) or open a pull request to add yours.

#### Security audit &nbsp; <sub>community · 3 stages · [Overview](https://www.dockazor.com/presets/flows/security-audit/) · [View file](./flows/community/security-audit.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/security-audit.dockazor-flow)</sub>
Map entry points read-only, audit auth and input handling in parallel and rank confirmed issues.
<a href="https://www.dockazor.com/presets/flows/security-audit/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/security-audit-dark.svg"><img alt="Security audit flow diagram" src="./diagrams/security-audit-light.svg"></picture></a>

#### CI failure fix &nbsp; <sub>community · 3 stages · [Overview](https://www.dockazor.com/presets/flows/ci-failure-fix/) · [View file](./flows/community/ci-failure-fix.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/ci-failure-fix.dockazor-flow)</sub>
Find the first real CI error, reproduce it locally, fix the cause and re-run the checks.
<a href="https://www.dockazor.com/presets/flows/ci-failure-fix/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/ci-failure-fix-dark.svg"><img alt="CI failure fix flow diagram" src="./diagrams/ci-failure-fix-light.svg"></picture></a>

#### Dead code cleanup &nbsp; <sub>community · 4 stages · 1 approval · [Overview](https://www.dockazor.com/presets/flows/dead-code-cleanup/) · [View file](./flows/community/dead-code-cleanup.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/dead-code-cleanup.dockazor-flow)</sub>
Find unused files and exports, confirm the list once, remove them cleanly and check the build.
<a href="https://www.dockazor.com/presets/flows/dead-code-cleanup/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/dead-code-cleanup-dark.svg"><img alt="Dead code cleanup flow diagram" src="./diagrams/dead-code-cleanup-light.svg"></picture></a>

#### Repo architecture brief &nbsp; <sub>community · 3 stages · [Overview](https://www.dockazor.com/presets/flows/repo-architecture-brief/) · [View file](./flows/community/repo-architecture-brief.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/repo-architecture-brief.dockazor-flow)</sub>
Explore an unfamiliar codebase read-only and get a one-page map of its structure and data flow.
<a href="https://www.dockazor.com/presets/flows/repo-architecture-brief/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/repo-architecture-brief-dark.svg"><img alt="Repo architecture brief flow diagram" src="./diagrams/repo-architecture-brief-light.svg"></picture></a>

#### Legacy module migration &nbsp; <sub>community · 3 stages · [Overview](https://www.dockazor.com/presets/flows/legacy-module-migration/) · [View file](./flows/community/legacy-module-migration.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/legacy-module-migration.dockazor-flow)</sub>
Lock down existing behavior, migrate callers step by step and confirm nothing broke.
<a href="https://www.dockazor.com/presets/flows/legacy-module-migration/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/legacy-module-migration-dark.svg"><img alt="Legacy module migration flow diagram" src="./diagrams/legacy-module-migration-light.svg"></picture></a>

#### TDD red-green-refactor &nbsp; <sub>community · 5 stages · 1 approval · [Overview](https://www.dockazor.com/presets/flows/tdd-red-green-refactor/) · [View file](./flows/community/tdd-red-green-refactor.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/tdd-red-green-refactor.dockazor-flow)</sub>
Write failing tests, approve the behavior once, implement to green and refactor with clean checks.
<a href="https://www.dockazor.com/presets/flows/tdd-red-green-refactor/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/tdd-red-green-refactor-dark.svg"><img alt="TDD red-green-refactor flow diagram" src="./diagrams/tdd-red-green-refactor-light.svg"></picture></a>

#### Dependency upgrade &nbsp; <sub>community · 4 stages · 1 approval · [Overview](https://www.dockazor.com/presets/flows/dependency-upgrade/) · [View file](./flows/community/dependency-upgrade.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/dependency-upgrade.dockazor-flow)</sub>
Check breaking changes and rollback steps, approve the target version, upgrade and verify callers.
<a href="https://www.dockazor.com/presets/flows/dependency-upgrade/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/dependency-upgrade-dark.svg"><img alt="Dependency upgrade flow diagram" src="./diagrams/dependency-upgrade-light.svg"></picture></a>

#### Flaky test hunt &nbsp; <sub>community · 3 stages · [Overview](https://www.dockazor.com/presets/flows/flaky-test-hunt/) · [View file](./flows/community/flaky-test-hunt.dockazor-flow) · [Download](https://raw.githubusercontent.com/dockazor/agent-presets/main/flows/community/flaky-test-hunt.dockazor-flow)</sub>
Find why a test fails intermittently, fix the timing issue properly and run it repeatedly.
<a href="https://www.dockazor.com/presets/flows/flaky-test-hunt/"><picture><source media="(prefers-color-scheme: dark)" srcset="./diagrams/flaky-test-hunt-dark.svg"><img alt="Flaky test hunt flow diagram" src="./diagrams/flaky-test-hunt-light.svg"></picture></a>

---

## How to use a flow preset

1. **Download** any `.dockazor-flow` file above (built-in flows are already included in Dockazor).
2. In Dockazor, choose **File → Import Flow…**, select the file, and inspect every step and brief before saving.
3. **Run** it on any project or git worktree and pick which coding agent handles each step. Importing alone starts nothing.

---

## Have a flow that works for you?

Export any flow directly from Dockazor (**File → Export Flow…**) — Dockazor strips accounts, blocks credentials and hidden characters, and sets safe permissions automatically. Open a PR to `flows/community/` (CI validates every file against [SPEC.md](./SPEC.md)).

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the checklist.

## License

MIT — see [LICENSE](./LICENSE).
