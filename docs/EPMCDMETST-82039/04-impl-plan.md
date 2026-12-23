# EPMCDMETST-82039: Implementation plan

## Status and pre-step
- Stage: 04 implementation planner; pre-step: **ready**; plan decision: **approved**.
- Story context: `docs/EPMCDMETST-82039/`; input: `docs/EPMCDMETST-82039/03-design-review.md`; output: `docs/EPMCDMETST-82039/04-impl-plan.md`. The requirements record Jira intake for this key, and `pipeline-state.json` exists with the same story ID and current stage `implementation-planner`.
- The stage 03 artifact records **approved**, approver charan, 2026-12-23T14:27:11+05:30. State independently records `design-review` status and approval `approved`, matching artifact, approver, timestamp and history. Stage 04 follows stage 03 in the configured sequence.
- The review's “ok” approved the review, not the consumer contract, ID lifetime or testability choices. DR-1–DR-3 were subsequently confirmed separately below.
- Scope: local workspace only; stages 01–07 do not require GitHub. No application code or later-stage execution is part of stage 04.

## Pre-implementation decision gate
Before any stage 05 implementation, the plan must be explicitly approved and the following decisions resolved or explicitly accepted by the appropriate stakeholders, with evidence recorded:
1. **DR-2:** Confirm or change the proposed CommonJS exports, return shapes and thrown error types, exact not-found message, whitespace preservation, zero-ID behavior, and the per-loaded-module-instance ID lifetime and restart behavior. Approval of the review or this plan alone is not confirmation of these conventions.
2. **DR-1:** Agree on an internal exhaustion test seam that cannot mutate or reset the production instance. The proposed separate store factory with an initial counter is a candidate, not an accepted decision.
3. **DR-3:** Agree on a supported Node version/range compatible with `node --test` and an isolation/concurrency approach. Record the chosen runtime and verification environment.

Record decision makers, rationale and evidence locally in the appropriate artifact. If a decision changes approved requirements or architecture, revise and reapprove affected artifacts and this plan before implementation; do not silently substitute assumptions. If a decision cannot be obtained, implementation remains blocked.

### Recorded stakeholder decisions
- On 2026-12-23T14:30:34+05:30, Charan separately confirmed the proposed CommonJS exports, results, thrown errors, preserved title whitespace, zero-ID lookup, and per-module-instance IDs that reset on restart (DR-2).
- Charan agreed to the proposed separately testable internal store factory, unable to access or reset the production instance (DR-1).
- Charan agreed to Node.js 24 and stateful test isolation using fresh module instances or subprocesses with controlled concurrency (DR-3). The observed local runtime is v24.19.0.
- Evidence: explicit responses to the plan decision form. Rationale: "Ok". These choices confirm, rather than change, the approved architecture.

## Planned file layout
Paths below are proposed, subject to the decision gate and approved architecture:
- `src/todo.js`: public synchronous CommonJS module and private production instance.
- `src/internal/todo-store.js`: internal factory/store and counter seam, only if the DR-1 approach is agreed; not exported by the public module. A separately imported factory must not access the production instance.
- `tests/todo.test.js`: built-in Node behavioral and isolation tests, including acceptance and security cases.
- `tests/todo-store.test.js`: internal exhaustion tests if the factory seam is agreed.
- `package.json` and/or `README.md`: document the agreed Node support and local test commands; change an `engines` declaration only if agreed and in scope. Reconcile README's missing `tests/validate-story.test.js` claim without claiming that tests exist.
- `docs/EPMCDMETST-82039/05-implementation-summary.md`: stage 05 task/file trace, deviations, exact commands and results, acceptance status, unexecuted checks, risks and pending approval.
- `docs/EPMCDMETST-82039/06-code-review.md`: stage 06 coverage, findings, security review, checks, risks and approval.
- `docs/EPMCDMETST-82039/07-verification-report.md`: stage 07 approval chain, traceability, validation results, open risks, readiness and approval.
- `docs/EPMCDMETST-82039/pipeline-state.json`: update only under the applicable approval/post-step hooks; no approval or history entry is invented.

## Ordered tasks
Each task has a verifiable outcome; execute only after its prerequisites and the pre-implementation gate are satisfied.

| Task | Dependencies | Coverage | Work and completion evidence |
|---|---|---|---|
| T1 | Decision gate | DR-1, DR-3; FR1/AC1; Node built-ins and in-memory constraints | Create isolated private ordered store and monotonic counter with the agreed non-public test seam; production starts at 1 and exposes no reset or production-store access. Verify independent instances, final safe allocation, subsequent `RangeError`, and unchanged state/counter after failure. |
| T2 | T1 | FR1–FR2 / AC1–AC2; DR-2 | Implement add and boundary validation per the confirmed contract. Test pending status, original title as agreed, blank/non-string rejection without mutation and increasing IDs. |
| T3 | T2 | FR3–FR4, FR8 / AC3–AC4, AC8; DR-2 | Implement ordered filtered list with fresh snapshots and the confirmed result shape. Test empty and no-match responses, all supported filters, rejected filters, order and snapshot mutation isolation. |
| T4 | T2 | FR1, FR5–FR7 / AC1, AC5–AC7; DR-2 | Implement complete and delete with validation, lookup and agreed errors. Test idempotent completion, deletion preserving others and ID non-reuse after deletion, unknown and invalid IDs including zero, missing, negative, non-integer and non-number, exact `Not Found`, and no state or counter mutation on failure. |
| T5 | T3, T4 | FR1–FR8 / AC1–AC8; DR-3 | Complete end-to-end public API coverage with built-in `node:test` and `node:assert/strict`. Isolate state using the agreed fresh-instance or subprocess strategy with explicit concurrency controls; run on the agreed Node runtime and record version, command and results. |
| T6 | T5 | DR-3, DR-4; Node built-ins, no UI/database constraints | Document supported runtime, local usage and tests; correct README's absent validation-test claim. Run separate behavioral, security and applicable pipeline checks below; record evidence and limitations in `05-implementation-summary.md`. Do not treat structural validation as behavioral or approval proof. |

No finding is left unassigned: DR-1 to T1; DR-2 to the decision gate and T2–T4; DR-3 to the gate and T1/T5/T6; DR-4 to T6.

## Dependency diagram
```mermaid
flowchart LR
    G[Decision gate and plan approval] --> T1
    T1 --> T2
    T2 --> T3
    T2 --> T4
    T3 --> T5
    T4 --> T5
    T5 --> T6
```
The graph is acyclic.

## Validation strategy
- **Unit:** On the agreed Node runtime, run `npm test` locally. Test final safe ID and exhaustion with the agreed internal seam, independent instances, snapshot isolation, counter preservation, errors, filters and idempotence. Record runtime, commands, results and any unexecuted cases; use no external test dependencies.
- **Acceptance:** Map explicit tests to AC1–AC8: add/non-reuse; invalid titles; ordered fields; both empty cases; repeated complete; selective delete; invalid/unknown IDs and unchanged state; all valid/invalid filters. Confirm actual result/error shapes and ID lifetime against recorded stakeholder decisions.
- **Security:** Test boundary validation and that mutating returned arrays/objects cannot alter the store; verify invalid or unknown operations do not mutate tasks or consume IDs. Check no public reset/production store access, no `eval`/`innerHTML` or inline handlers with user data, and no secret or external-service dependency. Titles are untrusted plain text; future rendering needs context-specific encoding. No UI accessibility claim is made.
- **Pipeline:** Independently inspect the approval chain and artifact contents. At stage 07, after stage 06 is approved, run `./tests/validate-story.ps1 -JiraId EPMCDMETST-82039` and `npm test` locally. The script checks files 01–06 and `code-review.approval` only; it does not verify behavior or the full approval chain. Before stage 06 approval, its failure for missing artifacts or approval is expected and must not be reported as a successful validation. Stage 07 reports Pass only if both required commands succeed, otherwise Fail; record unavailable tools or checks as not executed.
- **Stage 04 evidence:** pre-step and documentary traceability were checked; no application, test, or pipeline validation commands were run in this planning stage.

## Risks, mitigations and exclusions
| Risk | Mitigation |
|---|---|
| DR-2 contract or ID lifetime disagrees with consumer expectations; restart loses state and ID history. | Obtain explicit confirmation; revise and reapprove affected artifacts if needed. No cross-instance uniqueness is assumed to be confirmed. |
| DR-1 exhaustion behavior is unreachable by ordinary tests, or seam exposes production state. | Agree on an isolated internal factory or equivalent; exercise boundary and unchanged state/counter; no public reset. |
| DR-3 unsupported runtime or shared test state causes failure or nondeterminism. | Agree and document version and isolation/concurrency strategy; run on that runtime. |
| DR-4 structural validator is mistaken for acceptance evidence; README claims a missing test file. | Run behavioral tests and inspect approvals separately; reconcile the README claim in T6. |
| Unbounded in-memory growth exhausts resources. | Document limitation; reassess limits if exposed as a service rather than inventing limits here. |

Out of scope: UI and accessibility implementation, database or persistence, network service, cross-instance uniqueness unless requirements are revised, public reset, unrelated hook changes, GitHub/PR activity during stages 01–07, and application implementation during this planning stage.

## Approval
- Decision: **approved**
- Approver: Charan
- Rationale: Ok
- Evidence: explicit user approval; approved `docs/EPMCDMETST-82039/03-design-review.md` and corresponding stage 03 record in `docs/EPMCDMETST-82039/pipeline-state.json`.
- Timestamp: 2026-12-23T14:30:34+05:30
- Next agent: Implementation Agent (`05-implementation.agent.md`), only after plan approval and the pre-implementation decision gate.
- Exact next action: begin implementation using the confirmed decisions and approved plan.
