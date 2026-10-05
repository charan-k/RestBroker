const { collectValues, failClosed, printResult, readEvent } = require("./hook-utils");

const destructiveGitPatterns = [
  /\bgit\s+(?:-[^\s]+\s+)*(?:reset\s+--hard\b)/i,
  /\bgit\s+(?:-[^\s]+\s+)*clean\s+(?=[^\r\n]*-[^\r\n]*[dfx])/i,
  /\bgit\s+(?:-[^\s]+\s+)*checkout\s+--\s+(?:\.|:\/|--\s+\.)/i,
  /\bgit\s+(?:-[^\s]+\s+)*restore\s+(?:[^\r\n]*\s)?--worktree\b/i,
  /\bgit\s+(?:-[^\s]+\s+)*branch\s+-D\b/i,
  /\bgit\s+(?:-[^\s]+\s+)*push\b[^\r\n]*\s--force(?:-with-lease)?\b/i,
];

function evaluate(event) {
  const toolName = String(event.tool_name || "");
  const commandValues = collectValues(event.tool_input)
    .filter(({ key }) => /command|shell|script|args/i.test(key))
    .map(({ value }) => value);

  if (!/(terminal|shell|command)/i.test(toolName) && commandValues.length === 0) {
    return null;
  }

  const command = commandValues.join("\n");
  const matched = destructiveGitPatterns.some((pattern) => pattern.test(command));
  if (!matched) {
    return null;
  }

  return {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "ask",
      permissionDecisionReason:
        "This command may discard work or rewrite Git history. Confirm before proceeding.",
    },
  };
}

async function main() {
  printResult(evaluate(await readEvent()));
}

if (require.main === module) {
  main().catch(failClosed);
}

module.exports = { evaluate };
