const fs = require("node:fs");
const path = require("node:path");
const {
  collectFilePaths,
  failClosed,
  isFileMutationTool,
  isLocalSecretConfig,
  printResult,
  readEvent,
} = require("./hook-utils");

const secretPatterns = [
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/g],
  ["AWS access key", /\bAKIA[0-9A-Z]{16}\b/g],
  ["GitHub token", /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/g],
  ["Slack token", /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g],
  ["Google API key", /\bAIza[0-9A-Za-z_-]{35}\b/g],
  [
    "credential assignment",
    /\b(?:api[_-]?key|secret|password|token|access[_-]?token|auth[_-]?token)\b\s*[:=]\s*["']?([A-Za-z0-9/+_=-]{20,})/gi,
  ],
];

const placeholderValues = new Set([
  "changeme",
  "example",
  "fake",
  "placeholder",
  "redacted",
  "replace_me",
]);
const textExtensions = new Set([
  ".config",
  ".cs",
  ".csproj",
  ".gradle",
  ".go",
  ".java",
  ".js",
  ".json",
  ".md",
  ".properties",
  ".props",
  ".ps1",
  ".py",
  ".rs",
  ".sh",
  ".sln",
  ".toml",
  ".ts",
  ".txt",
  ".xml",
  ".yaml",
  ".yml",
]);

function findSecrets(text) {
  const findings = [];
  for (const [kind, pattern] of secretPatterns) {
    pattern.lastIndex = 0;
    for (const match of text.matchAll(pattern)) {
      const value = match[1] || match[0];
      if (
        kind === "credential assignment" &&
        (placeholderValues.has(value.toLowerCase()) ||
          /^(?:x+|your[_-]|<)/i.test(value))
      ) {
        continue;
      }

      const line = text.slice(0, match.index).split(/\r?\n/).length;
      findings.push({ kind, line });
    }
  }
  const findingsByLine = new Map();
  for (const finding of findings) {
    if (!findingsByLine.has(finding.line)) {
      findingsByLine.set(finding.line, finding);
    }
  }
  return [...findingsByLine.values()];
}

function scanPrompt(prompt) {
  const findings = findSecrets(prompt || "");
  return findings.map((finding) => ({ file: "submitted prompt", ...finding }));
}

function scanFiles(filePaths) {
  const findings = [];
  for (const filePath of filePaths) {
    if (isLocalSecretConfig(filePath) || !fs.existsSync(filePath)) {
      continue;
    }
    const extension = path.extname(filePath).toLowerCase();
    if (!textExtensions.has(extension) || fs.statSync(filePath).size > 2 * 1024 * 1024) {
      continue;
    }
    const content = fs.readFileSync(filePath, "utf8");
    if (content.includes("\0")) {
      continue;
    }
    for (const finding of findSecrets(content)) {
      findings.push({
        file: filePath,
        ...finding,
      });
    }
  }
  return findings;
}

function evaluate(event) {
  const eventName = event.hook_event_name;
  let findings = [];

  if (eventName === "UserPromptSubmit") {
    findings = scanPrompt(event.prompt);
  } else if (eventName === "PostToolUse" && isFileMutationTool(event.tool_name)) {
    findings = scanFiles([
      ...collectFilePaths(event.tool_input),
      ...collectFilePaths(event.tool_response),
    ]);
  }

  if (findings.length === 0) {
    return null;
  }

  const summary = findings
    .map(({ file, line, kind }) => `${file}:${line} (${kind})`)
    .join(", ");
  return {
    continue: false,
    stopReason: `Potential secret detected: ${summary}. Remove it and use a secure secret store.`,
  };
}

async function main() {
  printResult(evaluate(await readEvent()));
}

if (require.main === module) {
  main().catch(failClosed);
}

module.exports = { evaluate, findSecrets, scanFiles, scanPrompt };
