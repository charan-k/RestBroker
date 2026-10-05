---
name: generate-pr-description
description: Assemble a reviewer-ready pull request description from verified SDLC artifacts and implementation evidence.
---

# Generate Pull Request Description

## Owner
PR Agent

## Procedure
1. Read relevant approved artifacts, implementation manifest, code-review
   result, verification report, and current diff.
2. Produce exactly these sections:
   - Summary
   - Changes Made
   - Test Evidence
   - Known Limitations
   - Reviewer Checklist
3. Use verified evidence only. Mark unavailable facts `Not Found`; never
   invent changes, links, ticket details, or test results.
4. If required artifacts or verification evidence are missing, report the
   missing items and do not present the description as ready for PR.
5. Present the complete draft for human approval before it is used to create
   a pull request.

For detailed content rules, see
[generate-pr-description.rule.md](../../rules/generate-pr-description.rule.md).
