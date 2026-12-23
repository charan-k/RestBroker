# EPMCDMETST-82039: Requirements

## Metadata
- Jira: [EPMCDMETST-82039](https://jiraeu.epam.com/browse/EPMCDMETST-82039)
- Type: Story; status: Open; priority: Low.
- Stage: requirements; decision: approved.

## User story
As a user managing daily tasks, I want to add, view, complete and delete to-do items, so that I can track what is pending and what is done.

## Context
Jira describes a Node.js module API for an in-memory to-do list. There is no UI or database.

## Functional requirements
| ID | Requirement | Source |
|---|---|---|
| FR1 | Add tasks with a unique, never-reused integer ID, a title and `pending` status. | Jira AC1 |
| FR2 | Reject empty, whitespace-only or non-string titles with `ValidationError`, without changing the list. | Jira AC2 |
| FR3 | List tasks in insertion order, with `id`, `title` and `status`. | Jira AC3 |
| FR4 | Return an empty array and `No tasks`, without error, when the list or filtered result is empty. | Jira AC4 |
| FR5 | Mark a pending task `done`; completing it again leaves it `done` without error. | Jira AC5 |
| FR6 | Delete the requested task without changing other tasks. | Jira AC6 |
| FR7 | For complete or delete, return `NotFoundError` with message `Not Found` for an unknown ID; return `ValidationError` for a non-integer, negative or missing ID. Leave the list unchanged. | Jira AC7 |
| FR8 | Support `done`, `pending`, no filter and `all`; reject unsupported filters with `ValidationError`. | Jira AC8 |

## Acceptance criteria
- **AC1:** Adding `Buy milk` to an empty list yields one pending task with a unique integer ID and that title; IDs are never reused after deletion.
- **AC2:** Empty, whitespace-only and non-string titles return `ValidationError` and do not change the list.
- **AC3:** Listing pending and done tasks returns every task in insertion order with `id`, `title` and `status`.
- **AC4:** An empty list or a filter with no matches returns an empty array and `No tasks`, without error.
- **AC5:** Completing a pending task changes its status to `done`; repeating the operation does not error or change that status.
- **AC6:** Deleting an existing task removes it while leaving the others unchanged.
- **AC7:** An unknown ID returns `NotFoundError` with `Not Found`; a non-integer, negative or missing ID returns `ValidationError`. Neither case changes the list.
- **AC8:** `done` and `pending` return only matching tasks; no filter or `all` returns all tasks; unsupported filters return `ValidationError`.

## Non-functional constraints
- Use only Node.js built-in modules.
- Keep tasks in memory; no database.
- Expose a module API; no UI.

## Assumptions
- The three constraints above are identified as assumptions in Jira; they are retained as scope constraints for this requirements draft.
- No additional requirements are inferred from absent Jira labels, links or comments.

## Open questions
- What module export names and return shapes should the API use, including how the empty array and message are returned together?
- Should errors be thrown or returned as values, and what shape should `ValidationError` have?
- Should non-empty titles retain surrounding whitespace? Is integer ID `0` valid, or only positive integers?

## Dependencies
- No linked dependencies were included in the Jira response.
- Node.js built-in modules only, as specified by Jira.

## Risks
- Unresolved API and error conventions can lead to incompatible implementations despite satisfying the stated behavior.
- In-memory state does not persist across process restarts.

## Evidence
- Jira MCP returned the story and AC1-AC8; its comments list was empty.
- Intake confirmed the story before creating its pipeline state. Requirements is the first lifecycle stage; no preceding stage approval is required.

## Approval
- Decision: approved
- Approver: cHARAN
- Rationale: OK
- Evidence: user approval of this requirements artifact and Jira EPMCDMETST-82039.
- Timestamp: 2026-12-23T14:23:23+05:30
- Next agent after approval: Architecture Agent.
