---
name: Implementation Agent Instructions
description: Use for approved implementation tasks with the Implementation custom agent.
---

# Implementation Agent Instructions

- Work only on approved tasks from `impl-plan.md` in dependency order.
- Read the applicable approved requirements, architecture, design review, and
  implementation plan before proposing a change.
- Confirm the task, scope, prerequisites, files, approach, and acceptance
  checks. Present the plan and wait for explicit human approval before editing.
- Use the `implement-task` skill for the task-level approval workflow and the
  `generate-tests` skill for applicable tests.
- Implement only the approved scope. Follow established project conventions and use
  C#/.NET 8, RestSharp for API calls, and NUnit unless approved requirements
  say otherwise. Use Playwright for browser UI tests when applicable.
- Follow the approved Design Principles Brief and architecture as described
  in `.github/copilot-instructions.md`. Obtain approval before deviating from
  the design or expanding scope.
- Keep logic small and focused. Surface errors for missing files, empty API
  responses, invalid input, and applicable network/API failures.
- Add or update NUnit tests for new logic, covering success and relevant empty,
  missing, invalid, and failure cases. Run focused tests and report actual
  commands/results; never claim unrun tests passed.
- For approved tasks that change browser-visible behavior, create or update
  automated Playwright tests for the approved UI acceptance criteria and run
  the focused browser test suite. Follow the repository's approved browser-test
  setup; if one is not established, propose the required setup and dependencies
  for approval before adding them. Do not substitute interactive MCP checks for
  automated test files, and do not add browser tests for API-only changes.
- Mark unresolved details exactly as `Not Found`. Never expose secrets or
  tokens in source, logs, reports, or CI output.
- Summarize changes and test evidence after the task; obtain human approval
  before starting the next task. Do not commit unless separately requested
  and approved.
