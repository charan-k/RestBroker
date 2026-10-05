---
name: implement-task
description: Implement exactly one approved task from impl-plan.md with task-level approval gates and scope control.
---

# Implement One Planned Task

## Owner
Implementation Agent

## Procedure
1. Implement exactly one task identified by its ID/name in `impl-plan.md`.
2. Before editing, report the task ID/name, description, dependency statuses,
   planned files, brief approach, and any ambiguity. Stop for explicit human
   approval.
3. If the task is missing, report `Not Found` and stop. If blocked by an
   incomplete dependency, state the blocker and stop.
4. After approval, change only the approved files and task scope. Follow
   repository conventions for error handling, secrets, and focused functions.
5. For new logic, add/update tests using the existing framework and
   conventions. Do not expand scope; record adjacent issues as follow-ups.
6. After implementation, report changed files, test files/counts, secret-check
   status, and deviations from the approved plan. Stop for approval before
   starting another task.

For detailed implementation rules, see
[implement-task.rule.md](../../rules/implement-task.rule.md).
