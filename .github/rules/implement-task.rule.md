# Implement One Planned Task

- Implement exactly one task identified by its ID/name in `impl-plan.md`.
- Before editing, report the task ID/name, its description, dependency statuses,
  planned files, a brief approach, and any ambiguity. Stop for explicit human
  approval.
- If the task is missing, report `Not Found` and stop. If it is blocked by an
  incomplete dependency, state the blocker and stop.
- After approval, change only the approved files and task scope. Follow
  repository conventions for error handling, secrets, and focused functions.
- For new logic, add or update tests using the existing framework and
  conventions. Do not expand scope; record adjacent issues as follow-ups.
- After implementation, report changed files, test files/counts, secret-check
  status, and deviations from the approved plan. Then stop for approval before
  starting another task.
