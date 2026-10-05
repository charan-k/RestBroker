---
name: generate-clarifying-questions
description: Generate concrete clarifying questions from a new or changed user story before requirements are drafted.
---

# Generate Clarifying Questions

## Owner
Requirements Agent

## Procedure
1. Read the user story supplied in chat without assuming missing details.
2. Produce concrete, answerable questions under these exact headings:

### Scope boundaries
- Ask 2-5 questions about what is in and out of scope.

### Data / input sources
- Ask 2-5 questions about input sources and formats.

### Edge cases & error conditions
- Ask 2-5 questions about failure modes, empty inputs, and `Not Found` cases.

### Non-functional requirements
- Ask 2-5 questions about performance, security, availability, and compliance.

3. If the story is empty or unreadable, output only:
   `Not Found — please repaste the user story.`
4. Do not write files or proceed to drafting requirements until the human
   responds.

For the detailed question rules, see
[generate-clarifying-questions.rule.md](../../rules/generate-clarifying-questions.rule.md).
