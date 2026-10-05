---
name: generate-changelog
description: Create a Keep a Changelog entry from actual changes in the current pull request diff.
---

# Generate Changelog

## Owner
PR Agent

## Procedure
1. Inspect the actual diff and identify meaningful user-visible changes.
2. Use applicable Keep a Changelog headings: `### Added`, `### Changed`,
   and `### Fixed`.
3. Include only changes supported by the diff. Do not add generic statements.
4. If no meaningful change is present, state that no entry is warranted.
5. Present the proposed entry; do not edit `CHANGELOG.md` until the human
   approves it.

For detailed entry rules, see
[generate-changelog.rule.md](../../rules/generate-changelog.rule.md).
