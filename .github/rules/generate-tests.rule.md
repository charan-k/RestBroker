# Generate Tests

- Work on tests for one target file/module. Do not modify production code.
- Detect the existing language, test framework, test layout, naming conventions,
  and test command from repository files.
- If no framework can be detected, report
  `Not Found — please specify which framework to use` and stop. Do not add a
  framework without approval.
- If the target file is missing or empty, report `Not Found` and stop.
- Identify publicly reachable, testable behavior. If no testable behavior
  exists, explain why and do not create placeholder tests.
- Cover applicable happy paths, empty/missing inputs, boundary values,
  `Not Found` data, invalid input, failures, and integration behavior.
- For approved browser-visible requirements, create or update automated
  Playwright coverage using the approved browser-test setup. If no setup is
  established, request approval for the needed setup and dependencies before
  adding them; do not substitute interactive MCP checks for test files.
- Follow existing test naming and folder conventions. Do not mock away the
  condition a test claims to verify. Give each test a descriptive name.
- Before changing tests, follow the Implementation agent's approval gate.
- Report changed test paths, test counts, covered scenarios, and uncovered
  scenarios with reasons. Mark unreachable scenarios `Not Found`.
