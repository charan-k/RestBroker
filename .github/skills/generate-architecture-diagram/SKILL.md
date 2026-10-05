---
name: generate-architecture-diagram
description: Create the Mermaid component diagram for an approved architecture proposal based on requirements.md.
---

# Generate Architecture Diagram

## Owner
Architecture Agent

## Procedure
1. Read the approved `requirements.md`; treat it as read-only input.
2. Produce a Mermaid component diagram showing major components/modules,
   data-flow direction, and external systems/APIs involved.
3. Include a short legend explaining each node.
4. If requirements are missing or empty, report `Not Found` and stop.
5. If requirements conflict, identify the conflict rather than choosing an
   interpretation silently.
6. Insert the approved diagram under Component Diagram in `architecture.md`.
   Do not change unrelated sections.

For detailed diagram rules, see
[generate-architecture-diagram.rule.md](../../rules/generate-architecture-diagram.rule.md).
