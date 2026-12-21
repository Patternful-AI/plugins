#!/usr/bin/env node
// Sets one version in every manifest: `node scripts/sync-version.mjs 0.2.0`.

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const v = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(v ?? "")) {
  console.error("usage: node scripts/sync-version.mjs <major.minor.patch>");
  process.exit(1);
}
const ROOT = new URL("..", import.meta.url).pathname;
const files = {
  "plugins/patternful/.claude-plugin/plugin.json": (j) => (j.version = v),
  "plugins/patternful/.codex-plugin/plugin.json": (j) => (j.version = v),
  "plugins/patternful/.cursor-plugin/plugin.json": (j) => (j.version = v),
  "plugins/patternful/plugin.json": (j) => (j.version = v),
  ".claude-plugin/marketplace.json": (j) => (j.plugins[0].version = v),
  ".agents/plugins/marketplace.json": (j) => (j.plugins[0].version = v),
  "openai/plugin.openai.json": (j) => (j.version = v),
};
for (const [rel, set] of Object.entries(files)) {
  const p = join(ROOT, rel);
  const j = JSON.parse(readFileSync(p, "utf8"));
  set(j);
  writeFileSync(p, JSON.stringify(j, null, 2) + "\n");
}
console.log(`version ${v} in ${Object.keys(files).length} manifests`);
