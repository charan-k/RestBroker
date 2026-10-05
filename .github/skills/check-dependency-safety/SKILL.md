---
name: check-dependency-safety
description: Review applicable dependency manifests for known vulnerabilities during the Code Review phase.
---

# Check Dependency Safety

## Owner
Code Review Agent

## Procedure
1. Inspect dependency manifests that apply to this repository and identify
   each dependency and current version.
2. Verify vulnerability status and, when confirmed, recommend the minimum
   safe version and action.
3. Do not describe a package as safe without evidence. Mark unavailable
   vulnerability data `Not Found`.
4. If no applicable manifest exists, state that scanning could not be
   performed; do not report an all-clear.
5. Make no file changes. Dependency updates require a separate
   human-approved implementation task.
6. Report a table with columns Package, Current Version, Status, Recommended
   Action, plus a PASS/FAIL/PARTIAL Dependency Safety conclusion.

For detailed scan/report rules, see
[check-dependency-safety.rule.md](../../rules/check-dependency-safety.rule.md).
