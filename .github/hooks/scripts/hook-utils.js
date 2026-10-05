const path = require("node:path");
const { fileURLToPath } = require("node:url");

const repositoryRoot = path.resolve(__dirname, "../../..");

function readEvent() {
  return new Promise((resolve, reject) => {
    let input = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      input += chunk;
    });
    process.stdin.on("end", () => {
      try {
        resolve(JSON.parse(input));
      } catch (error) {
        reject(new Error(`Invalid hook event JSON: ${error.message}`));
      }
    });
    process.stdin.on("error", reject);
  });
}

function printResult(result) {
  if (result) {
    process.stdout.write(`${JSON.stringify(result)}\n`);
  }
}

function failClosed(error) {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 2;
}

function collectValues(value, key = "", values = []) {
  if (typeof value === "string") {
    values.push({ key, value });
  } else if (Array.isArray(value)) {
    for (const item of value) {
      collectValues(item, key, values);
    }
  } else if (value && typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) {
      collectValues(childValue, childKey, values);
    }
  }
  return values;
}

function collectFilePaths(value) {
  const found = new Set();
  for (const { key, value: candidate } of collectValues(value)) {
    if (!/(?:path|file|uri|filename|target)/i.test(key)) {
      continue;
    }

    let filePath = candidate;
    if (candidate.startsWith("file:")) {
      try {
        filePath = fileURLToPath(candidate);
      } catch {
        continue;
      }
    }

    const absolutePath = path.resolve(repositoryRoot, filePath);
    const relativePath = path.relative(repositoryRoot, absolutePath);
    if (
      relativePath &&
      !relativePath.startsWith(`..${path.sep}`) &&
      relativePath !== ".." &&
      !path.isAbsolute(relativePath)
    ) {
      found.add(absolutePath);
    }
  }
  return [...found];
}

function isFileMutationTool(toolName) {
  return /(?:edit|write|create|replace|patch|move|rename)/i.test(String(toolName || ""));
}

function isLocalSecretConfig(filePath) {
  const relativePath = path.relative(repositoryRoot, filePath).replaceAll("\\", "/");
  return relativePath === ".vscode/atlassian-api.local.json";
}

function isSdlcMarkdown(filePath) {
  const relativePath = path.relative(repositoryRoot, filePath).replaceAll("\\", "/");
  return (
    /^(?:requirements|architecture|design-review|impl-plan|impl-manifest|verification-report|CHANGELOG)\.md$/i.test(
      relativePath,
    ) ||
    /^\.github\/(?:agents|instructions|rules|skills)\/.+\.md$/i.test(relativePath)
  );
}

module.exports = {
  collectFilePaths,
  collectValues,
  failClosed,
  isSdlcMarkdown,
  isFileMutationTool,
  isLocalSecretConfig,
  printResult,
  readEvent,
  repositoryRoot,
};
