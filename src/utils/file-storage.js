const fs = require("fs");
const path = require("path");

function ensureFile(filePath) {
  const fullPath = path.resolve(filePath);
  const dir = path.dirname(fullPath);

  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, "[]", "utf-8");
  }
}

function readJson(filePath) {
  ensureFile(filePath);
  const content = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(content || "[]");
}

function writeJson(filePath, data) {
  ensureFile(filePath);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

module.exports = {
  readJson,
  writeJson
};
