const fs = require("node:fs");
const path = require("node:path");
const { failClosed, printResult, readEvent, repositoryRoot } = require("./hook-utils");

const stoppedPipelineStatuses = new Set([
  "awaiting_approval",
  "blocked",
  "completed",
  "failed",
  "paused",
  "rejected",
]);

function readPipelineStates() {
  const stateDirectory = path.join(repositoryRoot, ".github", "sdlc-state");
  if (!fs.existsSync(stateDirectory)) {
    return [];
  }

  return fs
    .readdirSync(stateDirectory)
    .filter((file) => file.endsWith(".pipeline-status.json"))
    .map((file) => {
      const fullPath = path.join(stateDirectory, file);
      return JSON.parse(fs.readFileSync(fullPath, "utf8"));
    });
}

function evaluate(event, states) {
  if (event.stop_hook_active) {
    return null;
  }

  if (event.hook_event_name === "Stop") {
    const activeStates = states.filter((state) => state.status === "in_progress");
    if (activeStates.length === 1) {
      return {
        decision: "block",
        reason:
          "Before stopping the SDLC agent, update its active checkpoint to awaiting_approval, " +
          "paused, failed, or completed, and record the phase result or blocker.",
      };
    }

    if (activeStates.length > 1) {
      return {
        decision: "block",
        reason:
          "Multiple SDLC checkpoints are marked in_progress. Resolve the active checkpoint " +
          "before stopping the SDLC agent.",
      };
    }

    if (states.length === 0) {
      return {
        decision: "block",
        reason:
          "No SDLC checkpoint was found. Create the ticket checkpoint or record why the " +
          "pipeline cannot start before stopping the SDLC agent.",
      };
    }

    if (states.some((state) => !stoppedPipelineStatuses.has(state.status))) {
      return {
        decision: "block",
        reason:
          "An SDLC checkpoint has an unknown or incomplete status. Record a valid phase state " +
          "before stopping the SDLC agent.",
      };
    }
    return null;
  }

  if (event.hook_event_name !== "Stop") {
    return null;
  }

  return null;
}

async function main() {
  const event = await readEvent();
  printResult(evaluate(event, readPipelineStates()));
}

if (require.main === module) {
  main().catch(failClosed);
}

module.exports = { evaluate, readPipelineStates };
