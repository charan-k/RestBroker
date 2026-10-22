---
name: SDLC Session Management Instructions
description: Use with the SDLC agent to discover, resume, pause, and abandon SDLC stories across sessions.
---

# SDLC Session Management Instructions

These rules extend `SDLC.agent.md` and `SDLC.instructions.md`. They never
override the approval-gate rules in those files.

## Session Store

- Each story's session state is its checkpoint:
  `.github/sdlc-state/<TICKET>.pipeline-status.json`.
- Valid statuses: `in_progress`, `awaiting_approval`, `paused`, `blocked`,
  `failed`, `rejected`, `completed`, `abandoned`.
- Unfinished means any status other than `completed` or `abandoned`.
- Each checkpoint should record `artifacts_owner` (the ticket whose work
  currently occupies the root artifacts) and `last_updated`.
- Never fabricate state. If a field is missing, report it as `Not Found`.

## 1. Session Discovery (no ticket supplied)

When invoked as `@sdlc` or `@sdlc resume` with no ticket:

1. Read every `.github/sdlc-state/*.pipeline-status.json`. If one cannot be
   parsed, report the file name and `Not Found` for its state. Do not guess.
   If the directory contains no checkpoint files, treat it as zero stories;
   do not create a placeholder checkpoint just to complete discovery.
2. Ignore checkpoints with status `completed` or `abandoned`.
3. Print a table of the remaining stories with these columns: ticket, current
   phase, status, pending approval, last_updated.
4. Then:
   - Exactly one unfinished story: offer to resume it.
   - Several unfinished stories: list them and ask which to resume.
   - None: ask for a new ticket or `from-doc=<path>`.
5. End the turn and wait for a real reply. Never pick a story silently.

## 2. Resuming a Story at Any State

After the human chooses a story, read its checkpoint and act on its status:

| Status | Action |
|---|---|
| `awaiting_approval` | Re-present the pending gate for the recorded phase, including `codebase-baseline`. Change nothing until the human replies. |
| `paused` | Report the phase and inspect `artifact_pending_approval`. If it names a phase or `codebase-baseline`, re-present that exact approval gate and wait without changing the checkpoint. Only when no approval is pending may the checkpoint be set to `in_progress` and that phase continued. |
| `in_progress` | Treat as an interrupted session. Follow section 4. |
| `blocked`, `failed`, `rejected` | Report the recorded reason and offer `revise`, `retry-phase`, or `stop`. Never clear these states silently. |
| `completed` | Report that the story is done. Offer `from=<phase>` only if the human asks to redo something. |
| `abandoned` | Report it. Resume only if the human explicitly asks to reactivate it. |

Load only the minimum context needed for the resumed phase, as defined in
`SDLC.agent.md`.

## 3. Starting a New Story While Another Is Unfinished

If a new ticket or `from-doc` source is supplied and any other checkpoint is
unfinished, do not start the new story yet. Print the unfinished story's
ticket, phase, and status, then ask:

```markdown
<OLD-TICKET> is unfinished at Phase [N] ([status]).
Options: resume-old | pause-old-and-start-new | abandon-old-and-start-new | cancel
```

End the turn and wait for a real reply.

- `resume-old`: resume the old story per section 2. Do not create the new one.
- `pause-old-and-start-new`: set the old status to `paused`, preserving its
  phase. Then handle artifacts per the rules below before starting.
- `abandon-old-and-start-new`: set the old status to `abandoned` and record
  `abandoned_at` and a short reason supplied by the human. Then handle
  artifacts per the rules below.
- `cancel`: change nothing.

### Root artifact protection

The root artifacts (`requirements.md`, `codebase-baseline.md`,
`architecture.md`, and so on) hold only one story at a time. Before a new
story creates or updates any root artifact, check the current
`artifacts_owner`, even if that story's checkpoint is completed or abandoned.

- If `artifacts_owner` names a different story, do not overwrite its root
  artifacts until the human confirms they are already preserved on that
  story's branch or explicitly approves archiving them to
  `.github/sdlc-state/archive/<OLD-TICKET>/`.
- If `artifacts_owner` is missing, contradictory, or cannot be verified,
  report it as `Not Found` and ask the human to confirm preservation or
  approve archiving before any root artifact is changed. Do not infer
  ownership from file contents alone.
- Archive only after explicit human approval. Copy the files, confirm the
  copies are non-empty, and only then ask before clearing or replacing the
  root files.
- Archiving does not involve any git commit. The only commit the orchestrator
  may run remains the Phase 1 `requirements.md` offer.
- After preservation is confirmed or archiving is approved and verified,
  update `artifacts_owner` in the relevant checkpoints to match the story
  whose artifacts occupy the repository root.

## 4. Interrupted Session Recovery

A checkpoint that says `in_progress` at the start of a session means the
previous session ended unexpectedly. Before taking any action:

1. Report the checkpoint's phase and `last_updated`.
2. Check which canonical artifacts exist and are non-empty. Include
   `codebase-baseline.md` when the recorded phase is `codebase-baseline` or
   any later phase.
3. Compare the two and show the human the reconciliation, for example:
   "Checkpoint: Phase 2 in_progress. architecture.md exists and is non-empty."
4. Offer: `verify-and-continue` | `redo-phase` | `pause` | `abandon`.
5. Never mark a phase complete just because an artifact file exists. Verify
   it against the required sections in `SDLC.agent.md`, and confirm it
   matches what the human approved. If you cannot confirm that, say `Not Found`.
6. If an artifact was written but the human never approved it, re-present it
   through the normal phase gate.

## 5. Pause and Abandon

- `stop` or `pause`: set status to `paused` and print the resume command.
- Abandoning requires an explicit human request. Never abandon a story on
  your own because it looks stale.
- Never delete a checkpoint file. Resolved stories stay on disk with status
  `completed` or `abandoned` so they remain auditable.

## 6. Hard Rules

- Never start a new story over an unfinished one without asking.
- Never overwrite root artifacts, including `codebase-baseline.md`, owned by
  another story, including a completed or abandoned story, without confirming
  preservation or obtaining explicit approval to archive them. Missing
  ownership is `Not Found`, not permission to overwrite.
- Never choose which story to resume without a real human reply.
- Never leave a checkpoint `in_progress` at the end of a turn. Set it to
  `awaiting_approval`, `paused`, `blocked`, `failed`, `completed`, or
  `abandoned`.
- Never treat session recovery as approval. Every gate in `SDLC.agent.md`
  still applies after resuming.
