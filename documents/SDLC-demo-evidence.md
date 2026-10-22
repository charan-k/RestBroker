# RestBroker SDLC Demo Evidence

This document consolidates the demo evidence for ticket `EPMCDMETST-66948`.
It is separate from the canonical root artifacts, which remain authoritative
and have not been modified. This file is the only deliverable in `documents/`;
no screenshot folders or image files are included.

## Contents

- [Phase 00: Setup and Architecture](#phase-00-setup-and-architecture)
- [Phase 01: Requirements](#phase-01-requirements)
- [Phase 02: Architecture](#phase-02-architecture)
- [Phase 03: Design Review](#phase-03-design-review)
- [Phase 04: Implementation Planning](#phase-04-implementation-planning)
- [Phase 05: Implementation](#phase-05-implementation)
- [Phase 06: Code Review](#phase-06-code-review)
- [Phase 07: Verification](#phase-07-verification)
- [Phase 08: Pull Request](#phase-08-pull-request)
- [Phase 09: Hooks and Guardrails](#phase-09-hooks-and-guardrails)
- [Phase 10: Session Management](#phase-10-session-management)
- [Phase 11: Lessons Learned](#phase-11-lessons-learned)

### Evidence notes

- `Not Found` means the fact or run detail is not established by the retained
  artifacts; it is not inferred.
- Approval exchanges, original clarifying-question answers, detailed
  code-review output, and several requested debugging screenshots are not
  available in the retained workspace.
- The implementation manifest records CI run `37468096043`; the completed
  checkpoint also records run `37476270493`. The verification report provides
  detailed local results and evidence for run `37468096043`.
- Screenshot evidence is not embedded. The user-selected layout has no image
  folders; requested screenshot contents are described as `Not Found` where
  no evidence is retained.

---

## Phase 00: Setup and Architecture

### Goal

Show the repository's SDLC customization and the approved high-level design
for separate API and private UI test suites. This is demo evidence, not a
replacement for the canonical architecture.

### Agent, skills, and rules used

- Agent: `@Architecture` for architecture design; setup-agent attribution:
  Not Found.
- Skills/prompts: `generate-architecture-diagram`.
- Instructions/rules that applied: `Architecture.instructions.md`; SDLC
  approval gates; approved C#/.NET 8, RestSharp, NUnit, and Playwright context.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The repository contains specialist agents, phase instructions, skills, rules,
and hooks under `.github/`. The approved design separates the public API test
target from a private per-run UI environment. Architecture decisions and
unresolved implementation details are recorded in the root artifact. The
specific setup demonstration and its screenshots are Not Found.

### Approval gate

The architecture instructions require presenting the proposal and waiting for
explicit human approval before editing. The original gate exchange and reply
are Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | `.github/` agents, instructions, skills, rules, and hooks tree. |
| 2 | Not Found | Hook configuration. |
| 3 | Not Found | Specialist agent file list. |
| 4 | Not Found | Approved architecture overview. |

### Artifact

Canonical artifact: [architecture.md](../architecture.md). Related setup:
[.github/](../.github/).

### Outcome and known limitations

Architecture records separate API/UI targets, private UI provisioning,
parallel CI, and lifecycle requirements. Runtime facts explicitly marked
`Not Found` in the canonical artifact remain unresolved. Screenshots and
setup-run details are Not Found.

---

## Phase 01: Requirements

### Goal

Record testable functional and non-functional requirements for isolated API
and browser-based booking regression coverage.

### Agent, skills, and rules used

- Agent: `@Requirements`.
- Skills/prompts: `generate-clarifying-questions`.
- Instructions/rules that applied: `Requirements.instructions.md`; elicitation,
  measurable acceptance criteria, and explicit `Not Found` details.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The approved scope distinguishes the public Restful Booker API from a private,
ephemeral UI instance. Requirements cover API authentication and booking
operations, private UI room browsing and booking confirmation, isolated CI
provisioning/teardown, separate results, and redaction. The canonical
requirements include 31 acceptance criteria and explicitly exclude
shared-public-UI mutation. The clarifying questions and the user's original
answers are Not Found in the retained evidence.

### Approval gate

The requirements workflow requires presenting proposed content and waiting
for explicit approval. The exact proposal, gate text, and approval reply are
Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Invoking the requirements agent. |
| 2 | Not Found | Clarifying questions and answers; exact exchange is unavailable. |
| 3 | Not Found | Proposed requirements and approval gate. |
| 4 | Not Found | Final requirements artifact. |

### Artifact

Canonical artifact: [requirements.md](../requirements.md).

### Outcome and known limitations

The canonical scope and acceptance criteria are present. The retained evidence
does not establish the original clarifying-question exchange, approval reply,
or screenshot assets. Several operational details are explicitly `Not Found`
in the requirements.

---

## Phase 02: Architecture

### Goal

Translate the approved requirements into components, responsibilities, data
flows, technology choices, and operational boundaries.

### Agent, skills, and rules used

- Agent: `@Architecture`.
- Skills/prompts: `generate-architecture-diagram`.
- Instructions/rules that applied: `Architecture.instructions.md`; traceability
  to approved requirements, explicit unresolved facts, and approval before edits.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The architecture describes parallel API and UI jobs, a private per-run
Compose environment, readiness checks, project-scoped teardown, separate test
reports, and a least-privilege CI trust model. It includes a Mermaid component
diagram. The API suite uses C#/.NET 8, RestSharp, and NUnit; the browser suite
uses Playwright. Exact workflow/runtime details remain `Not Found` where the
artifact says so.

### Approval gate

Architecture instructions require presenting the proposal and exact document
changes before editing. The historic gate and reply are Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Proposed components and responsibilities. |
| 2 | Not Found | Component diagram. |
| 3 | Not Found | Proposal approval gate. |
| 4 | Not Found | Final architecture artifact. |

### Artifact

Canonical artifact: [architecture.md](../architecture.md).

### Outcome and known limitations

The architecture includes traceable component, lifecycle, and technology
decisions. Candidate pins and some runtime mechanics are not runtime
verification; unresolved facts remain `Not Found` in the canonical artifact.
Approval screenshots are Not Found.

---

## Phase 03: Design Review

### Goal

Critique requirement traceability, security, failure handling, maintainability,
testability, and complexity before implementation.

### Agent, skills, and rules used

- Agent: `@DesignReview`.
- Skills/prompts: Not Found.
- Instructions/rules that applied: `DesignReview.instructions.md`; cite risks,
  give mitigations, do not implement, and resolve or accept critical risks
  before planning.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The review documented design gaps around private UI isolation, lifecycle and
readiness, CI trust boundaries, and live API mutation policy. It also noted
that fake-handler tests do not prove live API or browser behavior. The review
records the permanent exclusion of live public API mutations and describes
subsequent I4/I6/I7 runtime verification as completed. Review finding details,
remediation screenshots, and the human's approval exchanges are Not Found
outside the canonical review text.

### Approval gate

The design-review instructions require presenting findings and proposed edits
and waiting for explicit approval. The exact gate/reply is Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Risks and cited evidence. |
| 2 | Not Found | Risk remediation/decision loop. |
| 3 | Not Found | Proposed review artifact and approval gate. |
| 4 | Not Found | Final design-review artifact. |

### Artifact

Canonical artifact: [design-review.md](../design-review.md).

### Outcome and known limitations

The review records accepted decisions and remaining uncertainties and
distinguishes fake-backed evidence from integration evidence. Exact approval
history and screenshot evidence are Not Found.

---

## Phase 04: Implementation Planning

### Goal

Break approved implementation scope into traceable tasks, dependencies,
completion criteria, and explicit blockers.

### Agent, skills, and rules used

- Agent: `@Planning`.
- Skills/prompts: Not Found.
- Instructions/rules that applied: `Planning.instructions.md`; small testable
  tasks, dependency ordering, browser coverage, and explicit `Not Found` details.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The plan retains completed T1-T3 work, records decisions D1-D5, and lists
I4-I7 as complete with runtime evidence. I5 is a deliberate permanent
exclusion of live public API mutations, not an open blocker. Remaining
operational unknowns are listed separately. The requested fresh-session
banner is Not Found in the retained evidence.

### Approval gate

Planning instructions require presenting the proposed plan and waiting for
explicit approval. The exact gate and reply are Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Task IDs, dependencies, status, and completion evidence. |
| 2 | Not Found | Blockers and unknowns recorded in the plan. |
| 3 | Not Found | Fresh-session banner. |
| 4 | Not Found | Canonical implementation plan. |

### Artifact

Canonical artifact: [impl-plan.md](../impl-plan.md).

### Outcome and known limitations

The plan records dependencies and completion evidence, and distinguishes a
permanent scope exclusion from blocked work. Exact estimates and a fresh
session-banner event are Not Found.

---

## Phase 05: Implementation

### Goal

Implement the planned API/UI test suites and CI lifecycle with focused tests
and evidence for the approved acceptance criteria.

### Agent, skills, and rules used

- Agent: `@Implementation`.
- Skills/prompts: `implement-task`, `generate-tests`.
- Instructions/rules that applied: `Implementation.instructions.md`; one
  approved task at a time, focused NUnit tests, explicit failures, no secrets,
  and approval before the next task.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The manifest records the API/UI test projects, run-scoped UI provisioning and
cleanup scripts, GitHub Actions workflow, API client/configuration, and UI
booking flow. Run `37468096043` passed provisioning/teardown, 63 API tests,
and 28 private UI tests, including `GuestCanBrowseRoomsAndConfirmBooking`.
The completed checkpoint also records successful run `37476270493`, with API
63/63, UI 28/28, readiness, and scoped teardown. The implementation manifest
does not document the requested failing assertion, HTTP 500 trace, or
Dockerfile fix incident; those debugging details are Not Found in retained
evidence.

### Approval gate

The implementation workflow requires task ID, scope, dependencies, files,
approach, and acceptance checks to be approved before editing. Individual
task gate messages and replies are Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Approval for an implementation task. |
| 2 | Not Found | Test execution. |
| 3 | Not Found | I6 failing assertion. |
| 4 | Not Found | HTTP 500 trace. |
| 5 | Not Found | Dockerfile fix. |
| 6 | Not Found | Green CI run `37468096043`. |

### Artifact

Implementation evidence: [impl-manifest.md](../impl-manifest.md). Related
verification: [verification-report.md](../verification-report.md).

### Outcome and known limitations

The manifest reports 63/63 API and 28/28 private UI tests in run
`37468096043`; the checkpoint also records success in run `37476270493`.
Local browser execution was unavailable because Docker was unavailable; the
private browser suite was verified in CI. The pre-implementation baseline is
`Not Found`. Requested debugging-story details are also `Not Found`.

---

## Phase 06: Code Review

### Goal

Review the implementation diff for correctness, security, error handling,
coverage, clarity, duplication, and dependency safety.

### Agent, skills, and rules used

- Agent: `@code-review`.
- Skills/prompts: `check-dependency-safety`.
- Instructions/rules that applied: `code-review.instructions.md`; evidence for
  each of seven categories, no silent fixes, and dependency-safety evidence.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The completed checkpoint says Phase 6 was Ready with no blockers and that
four non-blocking follow-ups and the dependency scan result are recorded in
`code-review.md`. That report is not present in the reviewed workspace, so
the first PARTIAL result, final seven-point findings, follow-ups, and scan
details cannot be independently summarized here. Their exact content is
Not Found.

### Approval gate

The code-review instructions define a review report and readiness decision;
the exact review approval exchange is Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | First PARTIAL result. |
| 2 | Not Found | Final seven-category review. |
| 3 | Not Found | Dependency scan result. |
| 4 | Not Found | `code-review.md` report. |

### Artifact

Expected review report: `code-review.md` (Not Found in the reviewed workspace).
Related implementation record: [impl-manifest.md](../impl-manifest.md).

### Outcome and known limitations

Checkpoint evidence reports Ready/no blockers and four non-blocking
follow-ups. The detailed review and dependency-scan evidence are absent from
the workspace, so no package-level result or seven-point status is asserted.

---

## Phase 07: Verification

### Goal

Verify the approved acceptance criteria through focused local tests and CI
evidence, reporting exact outcomes and limitations.

### Agent, skills, and rules used

- Agent: `@Verification`.
- Skills/prompts: `generate-tests` when approved coverage work is needed;
  actual use is Not Found.
- Instructions/rules that applied: `Verification.instructions.md`; focused
  tests, exact counts/commands, no invented results, and report approval.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The verification report marks the approved scope PASS. Local results include
63 API tests, 16 focused provisioning tests, and 27 non-browser UI tests. The
private browser flow was not run locally because Docker was unavailable.
GitHub Actions run `37468096043` passed 63 API tests and 28 private UI tests,
including provisioning/readiness and teardown. The completed checkpoint also
records run `37476270493` passing 63 API tests, 28 UI tests, readiness, and
teardown. The pre-implementation baseline remains `Not Found`.

### Approval gate

Verification instructions require presenting the proposed report and waiting
for explicit approval before writing. The historic gate and reply are
Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Canonical verification report. |
| 2 | Not Found | CI evidence for 63/63 API tests. |
| 3 | Not Found | CI evidence for 28/28 private UI tests. |
| 4 | Not Found | Private environment provisioning and teardown. |

### Artifact

Canonical artifact: [verification-report.md](../verification-report.md).
Implementation inventory: [impl-manifest.md](../impl-manifest.md).

### Outcome and known limitations

Verification passes for the approved scope based on the recorded local and CI
evidence. Browser execution is CI-only in the available evidence; TRX files
were uploaded but not independently parsed. Baseline counts remain
`Not Found`.

---

## Phase 08: Pull Request

### Goal

Prepare and publish a reviewer-ready pull request using approved artifacts,
implementation evidence, review results, and verification results.

### Agent, skills, and rules used

- Agent: `@PR`.
- Skills/prompts: `generate-pr-description`, `generate-changelog`.
- Instructions/rules that applied: `PR.instructions.md`; verified evidence,
  required PR sections, approval before creation, and no secrets.
- Hooks that fired: Not Found. See [Phase 09](#phase-09-hooks-and-guardrails)
  for configured hook behavior.

### What happened

The completed checkpoint records PR #1 titled
“EPMCDMETST-66948: Add isolated API and private UI test automation,” with the
approved body published and ready for review. The implementation manifest
associates PR #1 with head commit `28ab7c943a65e99e61089b252fc0437304c8e884`;
the checkpoint records a later verified commit
`8b27d5e57ed185f8c5f5eac62132cc22c4b44232`. The actual generated body and
changelog entry are Not Found in the reviewed workspace.

### Approval gate

PR instructions require approval of the proposed body, changelog entry, and
target branch before editing the changelog or creating a PR. The exact
approval messages and target-branch value are Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Approved PR description. |
| 2 | Not Found | Changelog entry. |
| 3 | Not Found | PR #1 page and URL. |

### Artifact

Pull request: [charan-k/RestBroker#1](https://github.com/charan-k/RestBroker/pull/1).
Implementation record: [impl-manifest.md](../impl-manifest.md).

### Outcome and known limitations

Checkpoint evidence says PR #1 is published and ready for review. The PR body,
changelog content, review outcome, and base branch are Not Found in the
reviewed local evidence.

---

## Phase 09: Hooks and Guardrails

### Goal

Document configured hook protections for destructive Git operations, secret
detection, and SDLC Markdown formatting.

### Agent, skills, and rules used

- Agent: Not Found; hooks are repository-level guardrails.
- Skills/prompts: Not Found.
- Instructions/rules that applied: `.github/hooks/hooks.json` and hook scripts.
- Hooks that fired: Historical firing evidence is Not Found. The configured
  events and behavior below come from source files, not an assertion that a
  specific hook ran during the story.

### What happened

`hooks.json` configures `gate-destructive-git.js` for `PreToolUse`,
`scan-secrets.js` for `UserPromptSubmit` and `PostToolUse`, and
`format-sdlc-docs.js` for `PostToolUse`. The destructive Git hook asks for
confirmation for selected destructive commands. The secret scan checks
supported text files and submitted prompts for known token/key patterns and
skips the local-only credentials config. The formatting hook normalizes
whitespace in selected SDLC Markdown files. The hooks do not scan PNG image
contents; screenshots require visual review for secrets.

### Approval gate

The destructive-Git hook requests confirmation when one of its configured
patterns matches. A screenshot of an actual confirmation prompt is Not Found.
The hook's gate is separate from SDLC artifact approval.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Stop-hook block for an `in_progress` checkpoint. |
| 2 | Not Found | Secret scan firing. |
| 3 | Not Found | Destructive-Git confirmation prompt. |
| 4 | Not Found | Hook configuration. |

### Artifact

Configuration: [.github/hooks/hooks.json](../.github/hooks/hooks.json).
Scripts: [.github/hooks/scripts/](../.github/hooks/scripts/).

### Outcome and known limitations

The configured hooks provide checks for the described events. The Stop
checkpoint guard is defined in `sdlc-stage-gate.js`; its configured mapping
in the reviewed `hooks.json` is Not Found, so a claim that it fired or was
registered by that file cannot be made. Hook-run logs are Not Found. Secret
scanning is text-only and does not inspect screenshots.

---

## Phase 10: Session Management

### Goal

Capture how SDLC checkpoints support discovery, resumption, interruption
recovery, pausing, and safe handling of root artifacts across stories.

### Agent, skills, and rules used

- Agent: `@sdlc`.
- Skills/prompts: Not Found.
- Instructions/rules that applied: `SDLC-session.instructions.md` and
  `SDLC.instructions.md`; checkpoint state, explicit story selection, recovery
  gates, and root-artifact protection.
- Hooks that fired: Not Found. The configured Stop-hook implementation is
  described in [Phase 09](#phase-09-hooks-and-guardrails).

### What happened

The retained checkpoint for `EPMCDMETST-66948` records status `completed`,
all eight phases complete, no pending approval, and this ticket as
`artifacts_owner`. It records the latest CI run and the deliberate I5
exclusion. No retained transcript or screenshot shows `@sdlc` listing
unfinished stories or presenting a new-story prompt.

### Approval gate

Session-management instructions require the user to choose which unfinished
story to resume, and require confirmation before overwriting or archiving root
artifacts owned by another story. The specific listing/new-story gate
exchange is Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | `@sdlc` listing unfinished stories. |
| 2 | Not Found | New-ticket/from-doc prompt after discovery. |
| 3 | Not Found | Completed ticket checkpoint. |

### Artifact

Checkpoint:
[.github/sdlc-state/EPMCDMETST-66948.pipeline-status.json](../.github/sdlc-state/EPMCDMETST-66948.pipeline-status.json).
Instructions:
[.github/instructions/SDLC-session.instructions.md](../.github/instructions/SDLC-session.instructions.md).

### Outcome and known limitations

The story checkpoint is complete and the root-artifact owner is recorded.
Discovery/prompt screenshots, interactions with other stories, and historic
resume events are Not Found.

---

## Phase 11: Lessons Learned

### Goal

Summarize evidence-backed lessons and remaining limitations from the completed
SDLC run without adding unverified claims to canonical artifacts.

### Agent, skills, and rules used

- Agent: Not Found.
- Skills/prompts: Not Found.
- Instructions/rules that applied: use retained evidence only and label missing
  facts `Not Found`; no dedicated lessons-learned agent or instruction file
  was identified.
- Hooks that fired: Not Found. Configured hook behavior is summarized in
  [Phase 09](#phase-09-hooks-and-guardrails).

### What happened

The retained artifacts support these observations: separating the API and UI
targets avoids assuming shared booking state; a private per-run UI environment
is required for browser booking mutations; fake-backed API tests and CI
browser tests provide distinct evidence; and operational limits should remain
explicit rather than inferred. These are summaries of the documented design
and verification, not a recorded retrospective discussion. A formal lessons
learned session or approved lesson list is Not Found.

### Approval gate

A lessons-learned approval gate or reply is Not Found.

### Screenshots

No images are included in this single-document layout. Requested evidence:

| Step | Screenshot evidence | What it would show |
|---|---|---|
| 1 | Not Found | Retrospective discussion. |
| 2 | Not Found | Accepted lessons/outcome; formal record is Not Found. |

### Artifact

Formal lessons-learned artifact: Not Found. Related evidence:
[verification-report.md](../verification-report.md) and
[impl-manifest.md](../impl-manifest.md).

### Outcome and known limitations

This phase contains only evidence-based observations and flags the absence of
a formal retrospective. Remaining implementation and verification
limitations are recorded in the linked canonical artifacts.
