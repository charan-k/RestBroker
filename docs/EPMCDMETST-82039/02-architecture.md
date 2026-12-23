# EPMCDMETST-82039: Architecture

## Status and scope
- Stage: 02 architecture; decision: **approved**.
- Pre-step: **ready**. Story context and both paths use EPMCDMETST-82039. `docs/EPMCDMETST-82039/01-requirements.md` explicitly records approval by cHARAN at 2026-12-23T14:23:23+05:30; `pipeline-state.json` independently records requirements status and approval as `approved`, and current stage as `architecture`.
- Input: `docs/EPMCDMETST-82039/01-requirements.md`. Output: `docs/EPMCDMETST-82039/02-architecture.md`.
- The approved requirements cite Jira AC1–AC8. The API choices below are proposed architecture assumptions, **not Jira facts**; they need stakeholder confirmation.
- Repository evidence: `package.json` defines a private Node.js package and `npm test` as `node --test`; no application module or JavaScript tests were found in the repository listing. `tests/validate-story.ps1` checks later-stage artifacts and is not an architecture or application behavior test. No application code is added in this stage.

## Architecture decisions
1. **AD-1 — API and return shapes (assumption).** Provide a CommonJS module with `addTask(title)`, `listTasks(filter)`, `completeTask(id)`, and `deleteTask(id)`. `addTask` and `completeTask` return task snapshots; `deleteTask` returns `undefined`; `listTasks` returns `{ tasks, message }`, with `message: 'No tasks'` for no matches and `message: null` otherwise. Rationale: a small synchronous API accommodates the required empty array and message without introducing a UI or dependencies.
2. **AD-2 — Error convention (assumption).** Throw `ValidationError` for invalid input and `NotFoundError` with message exactly `Not Found` for an unknown valid ID. Both are `Error` subclasses with matching `name` properties, exported by the module. Validation messages may be descriptive and are not contractual beyond the error type. Rationale: named exceptions provide an unambiguous Node.js module contract; requirements do not specify throw versus return.
3. **AD-3 — Titles (assumption).** Check that a title is a string and that `title.trim()` is nonempty, but retain the original string including surrounding whitespace. Rationale: reject blank content without silently altering supplied data.
4. **AD-4 — IDs (assumption).** Allocate increasing positive safe integer Numbers starting at 1, never reuse them, and accept zero as a valid lookup ID (normally resulting in `NotFoundError`). Reject missing IDs, non-Numbers, non-integers and negative Numbers as `ValidationError`; a nonnegative integer Number not present in the store is `NotFoundError`. Rationale: sequential IDs are simple, while accepting zero respects the requirement that only negative integers are invalid. Before allocation would exceed `Number.MAX_SAFE_INTEGER`, fail without mutation with a distinct `RangeError`; never wrap or reuse an ID. Finite ID capacity is a resource limit, not a Jira-specified behavior.
5. **AD-5 — State and isolation (assumption).** Use one private, process-local store per loaded module instance, with an insertion-ordered task collection and a monotonic next-ID counter independent of deletion. Return fresh task objects and arrays so consumers cannot mutate internal state. Rationale: the simplest in-memory module meeting the constraints and preventing external state corruption. No persistence or reset API is added.

## Components and interfaces
```mermaid
flowchart LR
    C[Node.js caller] --> A[To-do module API]
    A --> V[Input validation and named errors]
    A --> S[Private in-memory ordered store and ID counter]
    S --> A
    A --> C
```

The API validates all inputs before changing state. The store holds `{ id: number, title: string, status: 'pending' | 'done' }`; IDs are unique for the lifetime of the module instance. Add appends a pending task; complete changes only the matching status and is idempotent; delete removes only the match without reordering others. List scans in insertion order, selecting `pending`, `done`, or all tasks for omitted/`undefined` filter or `all`; all other filter values raise `ValidationError`. Both an empty store and a zero-match filter return `{ tasks: [], message: 'No tasks' }`. Invalid inputs and unknown IDs leave tasks and the ID counter unchanged.

**Integrations:** none. The module uses Node.js built-ins only; there is no database, network service, or UI.

## Requirements traceability
| Requirement | Architecture coverage |
|---|---|
| FR1 / AC1 | API add and private store; AD-3, AD-4, AD-5: append pending task with unique never-reused ID. |
| FR2 / AC2 | Validation and AD-2, AD-3: throw `ValidationError` before mutation. |
| FR3 / AC3 | Ordered store and AD-1, AD-5: list snapshots containing all three fields in insertion order. |
| FR4 / AC4 | List interface and AD-1: empty `tasks` plus `No tasks`, without error. |
| FR5 / AC5 | Complete operation and AD-1: change pending to done; repeated completion returns done snapshot. |
| FR6 / AC6 | Delete operation and AD-1, AD-5: remove only requested task, preserve others and counter. |
| FR7 / AC7 | Validation and lookup; AD-2, AD-4: exact not-found message, invalid ID error, no mutation. |
| FR8 / AC8 | List interface and AD-2: supported filters and invalid-filter error. |
| Node built-ins; in-memory; module API; no UI/database | AD-1, AD-5 and integrations: local synchronous Node.js module and private volatile store. |

No requirement mapping gaps identified. AD-1–AD-5 resolve the requirements document's open questions as **proposals**, subject to approval or revision.

## Security, accessibility and testability
- **Security / OWASP Top 10:** validate types and allowed filter values at the API boundary, protect internal state with snapshots, and do not store secrets or use external services. Titles are untrusted plain text; the module does not render or encode them. Any future HTML or other output consumer must apply context-appropriate output encoding. Authentication, authorization, transport and injection defenses for a service are not applicable to this standalone in-process module; reassess if exposed externally.
- **Accessibility:** no UI is in scope. A future interface is responsible for accessible presentation and controls; do not treat module responses as a UI.
- **Testability:** design behavior tests using built-in `node:test` and `node:assert/strict`, runnable through the existing `npm test` script. Cover each AC, insertion and filtered order, empty results, blank/non-string titles, zero/negative/non-integer/missing/unknown IDs, repeated completion, deletion without ID reuse, unsupported filters, no mutation on errors, snapshot isolation, preserved whitespace and safe-ID exhaustion. Isolate module state between tests without adding a public reset API.

## Risks and mitigations
| Risk | Mitigation |
|---|---|
| Stakeholders may expect different exports, return/error conventions, title normalization or zero-ID behavior. | AD-1–AD-4 are explicit assumptions; seek confirmation before approval and revise if needed. |
| State and ID history disappear across process restarts or distinct module instances. | Document process/module-instance lifetime; persistence and cross-instance uniqueness are outside approved scope. |
| Finite safe integer IDs eventually exhaust; silent wrap would break uniqueness. | Fail without mutation before exhaustion, as in AD-4; document the capacity limitation. |
| Returning mutable task references could let callers bypass validation. | Return snapshots and test isolation. |
| Unbounded in-memory growth can exhaust process resources. | Document process-local capacity; no unrequested limits or persistence added. |

## Approval
- Decision: **approved**
- Approver: CHARAN
- Rationale: ok
- Evidence: user approval of this artifact; approved predecessor `docs/EPMCDMETST-82039/01-requirements.md` and `docs/EPMCDMETST-82039/pipeline-state.json`.
- Timestamp: 2026-12-23T14:25:36+05:30
- Next agent: Design Review Agent, **only after explicit approval**.
- Exact next action: begin the design review using this approved architecture.
