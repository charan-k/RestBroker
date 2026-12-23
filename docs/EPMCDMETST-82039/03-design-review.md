# EPMCDMETST-82039: Design review

## Status and pre-step
- Stage: 03 design review; pre-step: **ready**; decision: **approved**.
- Story context, predecessor, output and `pipeline-state.json` all identify EPMCDMETST-82039. The requirements artifact records Jira intake for that key.
- Input: `docs/EPMCDMETST-82039/02-architecture.md`; output: `docs/EPMCDMETST-82039/03-design-review.md`.
- The architecture explicitly records **approved**, approver CHARAN, at 2026-12-23T14:25:36+05:30. State independently records architecture status and approval as `approved`, the same artifact path and approval history, and current stage `design-review`.
- Review only: no architecture, application code or pipeline state changed. The approval hook prevents stage 04 until an explicit decision; the post-step hook applies after approval, not to this pending review.

## Requirements coverage
Coverage denotes design intent, not implemented or tested behavior.

| Requirement | Architecture component and coverage |
|---|---|
| FR1 / AC1 | Add API, ordered store and AD-4/5: append pending task with a unique, never-reused ID within the module instance. Lifetime caveat: DR-2. |
| FR2 / AC2 | Validation and AD-2/3: reject empty, blank and non-string titles before mutation. |
| FR3 / AC3 | List API and AD-1/5: insertion-ordered snapshots containing ID, title and status. |
| FR4 / AC4 | List API and AD-1: empty `tasks` array and `No tasks` for no matches. Contract caveat: DR-2. |
| FR5 / AC5 | Complete API: change status to done; repeated completion is idempotent. |
| FR6 / AC6 | Delete API and ordered store: remove only the requested item and do not reuse its ID. |
| FR7 / AC7 | Validation, lookup and AD-2/4: invalid ID gives `ValidationError`; unknown valid ID gives `NotFoundError` with `Not Found`, without mutation. Contract caveat: DR-2. |
| FR8 / AC8 | List validation: `pending`, `done`, omitted/undefined and `all` filters; reject others. |
| Node built-ins; in-memory; module API; no UI/database | AD-1/5 and integrations: synchronous CommonJS API and private volatile process-local store; no UI, database or network service. Runtime caveat: DR-3. |

No functional requirement is wholly unmapped. The assumptions and verification gaps below remain.

## Findings and recommendations

### DR-1 — Medium: ID-exhaustion behavior lacks a practical test seam
- **Evidence:** Architecture AD-4 requires failure without mutation before exceeding `Number.MAX_SAFE_INTEGER`; AD-5 starts at 1 with a private counter and no reset API. Its testability section requires exhaustion coverage but does not define how to reach that boundary.
- **Risk:** Normal API calls cannot practically reach exhaustion in a test; a claimed boundary test could be omitted or exercise different behavior.
- **Recommendation:** Define an internal, non-public test seam, such as a separately testable store factory accepting an initial counter, while keeping the public module's initial ID at 1 and exposing no public reset. Test the final safe allocation, subsequent `RangeError`, and unchanged state/counter after failure. Confirm the approach does not allow callers to mutate the production store.

### DR-2 — Medium: Consumer contract and ID lifetime remain assumptions
- **Evidence:** Requirements open questions leave export names, return/error shapes, whitespace and zero-ID behavior unresolved. Architecture AD-1–AD-4 explicitly call their answers assumptions; AD-5 scopes IDs and state to a loaded module instance, while FR1 says IDs are never reused and the requirements specify in-memory storage but do not expressly define ID lifetime.
- **Risk:** A caller expecting returned errors, another list shape or cross-instance ID uniqueness could be incompatible despite the architecture's approval.
- **Recommendation:** Obtain and record stakeholder confirmation of these conventions, including module-instance ID lifetime and restart behavior; if expectations differ, revise and reapprove the affected artifact before implementation. Do not treat the recorded architecture approval as separate evidence of this confirmation.

### DR-3 — Medium: Supported Node.js runtime and test isolation are unspecified
- **Evidence:** `package.json` uses `node --test` but declares no `engines` range; architecture specifies CommonJS, built-in `node:test` and `node:assert/strict`, and isolation between tests without specifying a supported Node version or isolation method.
- **Risk:** Tests may not run on the consumer's Node version, or shared module cache and parallel tests may leak state and make results order-dependent.
- **Recommendation:** Agree and document a supported Node version compatible with the selected test runner, then plan isolated module instances or subprocesses and explicit concurrency controls for stateful tests. Verify on the agreed runtime.

### DR-4 — Low: Pipeline validation is structural, not behavioral
- **Evidence:** `tests/validate-story.ps1` checks for artifacts 01–06 and `pipeline-state.json`, then checks only `stages.code-review.approval`; README explicitly says it does not inspect contents or run project tests. The expected `03-design-review.md` filename and `design-review` state key match the current state and stage instructions. The repository's `tests` directory currently contains only `validate-story.ps1`, although README lists `tests/validate-story.test.js`.
- **Risk:** A later structural pass cannot establish design approval, acceptance coverage, or application correctness; README's stated validation-test file is absent.
- **Recommendation:** Carry forward separate `npm test` behavior tests and explicit approval/artifact checks; do not use the PowerShell validator as proof of either. Reconcile the README's validation-test claim with the actual repository when documentation maintenance is in scope.

## Cross-cutting assessment and risks
- **Security:** Boundary validation and snapshot isolation are specified; untrusted titles remain plain text and any future rendering consumer must encode for its output context. Unbounded titles and store growth can exhaust process memory; architecture acknowledges this risk and intentionally specifies no limits. Reassess exposure and limits if used in a service.
- **Accessibility:** No UI is in scope; any future interface needs its own accessibility review.
- **Runtime:** `file://`, browser ES modules and `crypto.randomUUID` are not applicable to the proposed Node CommonJS API; Node support and test isolation need DR-3.
- **Errors and mutation:** Named errors, exact not-found message, no mutation on invalid/unknown input and safe-ID exhaustion are specified. Exercise these explicitly, including counter preservation; see DR-1.
- **Persistence:** Process restarts and separate module instances lose state and ID history; confirm this scope under DR-2.
- **Severity summary:** 0 High, 3 Medium, 1 Low. No unresolved High finding was identified; this is not an approval decision.

## Recommendations to carry forward after approval
1. Resolve or explicitly accept DR-1–DR-3 with the appropriate stakeholders before implementation; include the confirmed API and lifetime contract and test seam in the plan.
2. Plan built-in Node tests for every AC, snapshot isolation, order, error/no-mutation paths, zero and invalid IDs, whitespace, filters, ID non-reuse and exhaustion; isolate state and test the agreed Node version.
3. Keep pipeline structural validation separate from behavioral and approval verification (DR-4). Preserve the security and future accessibility boundaries above.

## Approval
- Decision: **approved**
- Approver: charan
- Rationale: ok
- Evidence: this review, approved `docs/EPMCDMETST-82039/02-architecture.md`, `docs/EPMCDMETST-82039/01-requirements.md`, `docs/EPMCDMETST-82039/pipeline-state.json`, `package.json`, `README.md`, and `tests/validate-story.ps1`.
- Timestamp: 2026-12-23T14:27:11+05:30
- Next agent: Implementation Planner Agent, **only after explicit approval**.
- Exact next action: begin implementation planning and carry the unresolved findings forward. Approval does not separately confirm the assumptions identified in DR-2.
