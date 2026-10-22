# Workspace Engineering Principles

These principles apply to all repository agents when planning, designing,
changing, or reviewing code. Phase-specific instructions continue to control
scope and human-approval gates.

## Pre-story Codebase Baseline

Before handing a new story to Requirements, the SDLC orchestrator performs a
read-only repository baseline review. First read the story source
(Jira-provided summary, description, acceptance criteria, and relevant
comments, or the specified local document) to identify likely affected areas.
Also inspect relevant approved repository artifacts. Do not draft requirements
or make design decisions as part of this review.

Inspect the repository and available CI evidence for each area below:

1. **Coding standards configuration:** `.editorconfig`, analyzers, nullable
   settings, warnings-as-errors, and relevant build/project configuration.
2. **Naming and test conventions:** examples from relevant production and
   test files, test framework, organization, and naming patterns.
3. **Existing SOLID concerns:** evidence-based observations in relevant code;
   distinguish confirmed design issues from risks or unavailable information.
4. **Design patterns:** patterns actually present in relevant code/tests and
   their locations; do not infer a pattern from names alone.
5. **Configuration and secrets handling:** configuration sources, secret
   boundaries, and evidence of safe handling. Never display secret values.
6. **Error handling and logging:** observed handling and logging conventions,
   including notable gaps only when supported by evidence.
7. **Dependency health:** manifests/lockfiles, known vulnerability or audit
   evidence, and dependency update policy if present. Do not claim a security
   scan ran unless it did.
8. **CI status:** relevant workflow configuration and latest accessible
   run/commit. If run status cannot be verified, report `Not Found`.
9. **Baseline test counts:** suite(s), exact command and actual passed,
   failed, skipped, and total counts. Prefer trustworthy existing CI evidence.
   Run tests only when safe and not capable of mutating external services or
   data; otherwise report `Not Found`.
10. **Known technical debt:** existing TODO/FIXME markers, documented debt,
    or concrete relevant code findings. Do not label speculation as known
    debt.

Prepare `codebase-baseline.md` as a table with exactly these columns:
**Area**, **Finding**, **Evidence (file path)**, **Status**. Include one row
for each required area and use repository-relative evidence paths with line
references when available. Use only these statuses:

- `PASS`: inspection for the stated scope is complete and no issue was
  identified in the evidence; this is not a claim that the entire repository
  is defect-free.
- `PARTIAL`: an issue or limitation was identified, or the evidence supports
  only part of the assessment; explain it in Finding.
- `Not Found`: evidence is unavailable or the item could not be verified.

For CI runs, test output, and dependency-audit evidence, name the workflow/run,
command, or report in Finding and cite the relevant configuration/report path
when one exists. Never fabricate paths, results, test counts, vulnerabilities,
or debt. Do not include secret values or credentials. Do not modify code,
tests, configuration, packages, or dependencies, and do not fix findings.

Present the report through the normal approval gate. Approval allows the
Requirements phase to start; it does not approve code changes or accept risks
unless the human explicitly records that acceptance. On edit/revise, update
the read-only findings and present the report through the same gate. Write
the approved baseline artifact only after approval and verify it against the
approved report.

Mark missing formal standards `Not Found`; do not invent standards, block a
story solely because no style configuration exists, or add analyzers or
formatting configuration without approval.

## Phase 2: Design Principles Brief

The Architecture proposal for `architecture.md` must include a **Design
Principles Brief** based on approved requirements and relevant repository
context:

- Briefly assess each SOLID principle—Single Responsibility, Open/Closed,
  Liskov Substitution, Interface Segregation, and Dependency Inversion—as
  relevant, not relevant, or `Not Found`, with a concise story-specific reason.
- For each selected design pattern, state the problem it solves, where it
  applies, the requirement it supports, and a reasonable alternative.
- Note considered patterns that are intentionally not used when that
  decision affects the design. Explain when no additional pattern is
  warranted; do not produce a catalog of unrelated patterns.
- Explain relevant trade-offs and link decisions to confirmed requirements.

This brief is part of the Architecture proposal and its existing approval
gate. Do not treat this instruction as approval of a design or code change.
Prefer the simplest design that meets the requirements; never force a pattern
or abstraction to demonstrate SOLID.

## Phase 3: Design Review

Assess the approved brief and architecture for concrete SOLID/design risks:
responsibility conflicts, unjustified abstraction or patterns, unaddressed
tight coupling, and effects on testability or maintainability. Cite evidence
and propose a practical mitigation for each finding. Treat a finding as
critical only when it blocks a stated requirement or materially prevents
testability or maintainability. Record when no material issue is found.

## Phase 4: Implementation Planning

For each implementation task, identify the relevant approved principle or
pattern, or write `None`. Order tasks so a required abstraction or component
is established before dependent work. Do not create tasks solely to add a
pattern.

## Phase 5: Implementation

Follow the approved architecture and Design Principles Brief. Keep
responsibilities focused and use abstractions only where the approved design
calls for them. If implementation requires a different principle, pattern, or
design, stop and present the deviation for approval before changing scope or
architecture.

## Phase 6: Code Review

Check implementation against the approved brief and architecture. Report
deviations with concrete evidence and a proposed correction; an unapproved
deviation is a finding. Include relevant findings within the existing review
categories, especially Correctness, Code Clarity, and DRY Principle. Do not
flag code merely for not using a named pattern.

## General coding and review standards

- Keep changes focused, preserve existing behavior, and follow nearby naming,
  formatting, structure, and dependency conventions.
- Prefer clear code and existing helpers over duplication or needless
  abstractions. Apply SOLID as design guidance, not a checklist detached from
  the actual requirements.
- Preserve type safety and handle errors explicitly. Add or update focused
  tests for changed behavior, including relevant edge and failure cases.
- Run configured formatters, analyzers, and tests; report exact commands and
  actual results. Never claim an unrun check passed.
- Reviews must cite concrete evidence and must not silently modify code.
