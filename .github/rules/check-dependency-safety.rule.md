# Check Dependency Safety

- Inspect dependency manifests that apply to this repository. For each
  dependency, report its current version, known vulnerability status, and
  recommended action, including the minimum safe version when verified.
- Do not describe a package as safe without evidence. If vulnerability data is
  unavailable, mark its status `Not Found`.
- If no applicable manifest exists, state that dependency scanning could not
  be performed; do not report an all-clear.
- Make no file changes. Dependency updates require a separate
  human-approved implementation task.
- Return a table with columns: Package | Current Version | Status |
  Recommended Action, and provide a PASS/FAIL/PARTIAL conclusion for the
  Dependency Safety review checklist.
