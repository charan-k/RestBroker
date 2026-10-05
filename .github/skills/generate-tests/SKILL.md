---
name: generate-tests
description: Generate or update focused tests for a target file using the repository's existing test framework and conventions.
---

# Generate Tests

## Owner
Implementation Agent; reused by Verification Agent

## Procedure
1. Work on tests for one target file/module. Do not modify production code.
2. Detect the existing language, test framework, test layout, naming
   conventions, and test command from repository files.
3. If no framework can be detected, report
   `Not Found — please specify which framework to use` and stop. Do not add a
   framework without approval.
4. If the target file is missing or empty, report `Not Found` and stop.
5. Identify publicly reachable, testable behavior. If none exists, explain why
   and do not create placeholder tests.
6. Cover applicable happy paths, empty/missing inputs, boundary values,
   `Not Found` data, invalid input, failures, and integration behavior.
   For approved browser-visible requirements, create or update automated
   Playwright coverage using the approved browser-test setup. If no setup is
   established, request approval for the needed setup and dependencies before
   adding them; do not substitute interactive MCP checks for test files.
7. Follow existing test naming and folder conventions. Do not mock away the
   condition a test claims to verify. Give each test a descriptive name.
8. Obtain human approval before modifying test files.
9. Report changed test paths, test counts, covered scenarios, and uncovered
   scenarios with reasons. Mark unreachable scenarios `Not Found`.

For detailed test rules, see
[generate-tests.rule.md](../../rules/generate-tests.rule.md).
