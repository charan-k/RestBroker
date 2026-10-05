const fs = require("node:fs");
const {
  collectFilePaths,
  failClosed,
  isFileMutationTool,
  isSdlcMarkdown,
  printResult,
  readEvent,
} = require("./hook-utils");

function formatMarkdown(content) {
  const newline = content.includes("\r\n") ? "\r\n" : "\n";
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.replace(/[ \t]+$/g, ""));
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return `${lines.join(newline)}${newline}`;
}

function formatFiles(filePaths) {
  const changedFiles = [];
  for (const filePath of filePaths) {
    if (!isSdlcMarkdown(filePath) || !fs.existsSync(filePath)) {
      continue;
    }
    const original = fs.readFileSync(filePath, "utf8");
    const formatted = formatMarkdown(original);
    if (formatted !== original) {
      fs.writeFileSync(filePath, formatted, "utf8");
      changedFiles.push(filePath);
    }
  }
  return changedFiles;
}

function evaluate(event) {
  if (
    event.hook_event_name !== "PostToolUse" ||
    !isFileMutationTool(event.tool_name)
  ) {
    return null;
  }

  const changedFiles = formatFiles([
    ...collectFilePaths(event.tool_input),
    ...collectFilePaths(event.tool_response),
  ]);
  if (changedFiles.length === 0) {
    return null;
  }
  return {
    systemMessage: `Normalized Markdown whitespace in ${changedFiles.length} SDLC document(s).`,
  };
}

async function main() {
  printResult(evaluate(await readEvent()));
}

if (require.main === module) {
  main().catch(failClosed);
}

module.exports = { evaluate, formatFiles, formatMarkdown };
