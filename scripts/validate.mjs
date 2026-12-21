#!/usr/bin/env node
// Checks the plugin before it ships: every manifest parses and carries the same
// version and MCP URL, every skill is well-formed, the root skill routes to every
// focused skill, and nothing internal leaked into a public file.
// No dependencies; Node 20+.

import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { createHash } from "node:crypto";

const ROOT = new URL("..", import.meta.url).pathname;
const PLUGIN = join(ROOT, "plugins/patternful");
const SKILLS = join(PLUGIN, "skills");
const MCP_URL = "https://patternful.ai/api/mcp";
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const read = (p) => readFileSync(p, "utf8");

function json(rel) {
  try {
    return JSON.parse(read(join(ROOT, rel)));
  } catch (e) {
    fail(rel, `does not parse (${e.message})`);
    return null;
  }
}

// ── Manifests: parse, one version, one URL ──────────────────────────────────
const versioned = {
  "plugins/patternful/.claude-plugin/plugin.json": (j) => j.version,
  "plugins/patternful/.codex-plugin/plugin.json": (j) => j.version,
  "plugins/patternful/.cursor-plugin/plugin.json": (j) => j.version,
  "plugins/patternful/plugin.json": (j) => j.version,
  ".claude-plugin/marketplace.json": (j) => j.plugins?.[0]?.version,
  ".agents/plugins/marketplace.json": (j) => j.plugins?.[0]?.version,
  "openai/plugin.openai.json": (j) => j.version,
};
const versions = new Map();
for (const [rel, pick] of Object.entries(versioned)) {
  const j = json(rel);
  if (j) versions.set(rel, pick(j));
}
const distinct = new Set(versions.values());
if (distinct.size !== 1) {
  fail("versions", `differ — ${[...versions].map(([f, v]) => `${f}=${v}`).join(", ")}; run scripts/sync-version.mjs`);
}
for (const rel of [".cursor-plugin/marketplace.json", "plugins/patternful/.codex-plugin/mcp.json"]) json(rel);

const urls = [
  json("plugins/patternful/.mcp.json")?.mcpServers?.patternful?.url,
  json("plugins/patternful/mcp.json")?.mcpServers?.patternful?.url,
  json("plugins/patternful/.codex-plugin/mcp.json")?.patternful?.url,
  json("openai/mcp.json")?.mcpServers?.patternful?.url,
];
urls.forEach((u, i) => u !== MCP_URL && fail(`mcp url #${i + 1}`, `is ${u}, expected ${MCP_URL}`));

// ── Skills ──────────────────────────────────────────────────────────────────
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const skillDirs = readdirSync(SKILLS).filter((d) => statSync(join(SKILLS, d)).isDirectory());
const workflowOf = new Map();

for (const dir of skillDirs) {
  const where = `skills/${dir}`;
  const md = join(SKILLS, dir, "SKILL.md");
  if (!existsSync(md)) {
    fail(where, "has no SKILL.md");
    continue;
  }
  const text = read(md);
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!fm) {
    fail(where, "SKILL.md has no frontmatter");
    continue;
  }
  const name = /^name:\s*(.+)$/m.exec(fm[1])?.[1]?.trim();
  const descRaw = /^description:\s*(.+)$/m.exec(fm[1])?.[1]?.trim() ?? "";
  const desc = descRaw.startsWith('"') ? JSON.parse(descRaw) : descRaw;
  if (name !== dir) fail(where, `frontmatter name "${name}" is not the folder name`);
  if (!NAME.test(dir) || dir.length > 64) fail(where, "name must be lowercase words joined by hyphens, ≤ 64 characters");
  if (!desc) fail(where, "has no description");
  if (desc.length > 1024) fail(where, `description is ${desc.length} characters (max 1024)`);
  if (dir !== "patternful" && !/\bUse (for|when)\b/.test(desc)) fail(where, 'description should say when to use it ("Use for…" / "Use when…")');
  if (!text.includes("**Not connected yet?**")) fail(where, "lacks the not-connected paragraph");

  const wf = /`get_workflow` tool with `\{ "name": "([a-z0-9-]+)" \}`/.exec(text)?.[1];
  if (wf) workflowOf.set(dir, wf);

  const yaml = join(SKILLS, dir, "agents/openai.yaml");
  if (!existsSync(yaml)) fail(where, "has no agents/openai.yaml");
  else {
    const y = read(yaml);
    if (!y.includes(`url: "${MCP_URL}"`)) fail(`${where}/agents/openai.yaml`, `must depend on ${MCP_URL}`);
    if (!y.includes(`$${dir}`)) fail(`${where}/agents/openai.yaml`, `default_prompt should mention $${dir}`);
  }
}

// The root skill's table names every focused skill with a workflow, and its workflow.
const root = existsSync(join(SKILLS, "patternful/SKILL.md")) ? read(join(SKILLS, "patternful/SKILL.md")) : "";
if (!root) fail("skills/patternful", "the root skill is missing");
for (const [skill, wf] of workflowOf) {
  if (!root.includes(`| \`${skill}\` | \`${wf}\` |`)) fail("skills/patternful", `table lacks the row for ${skill} → ${wf}`);
}
const readme = read(join(ROOT, "README.md"));
for (const dir of skillDirs) {
  if (dir !== "patternful" && !readme.includes(`\`${dir}\``)) fail("README.md", `does not list ${dir}`);
}

// ── Nothing internal in a public repository ────────────────────────────────
// Secret shapes any scanner looks for.
const FORBIDDEN = [
  /10\.0\.0\.\d+/,
  /\b(sk|rk)_(live|test)_[A-Za-z0-9]/,
  /AKIA[0-9A-Z]{16}/,
];
// Internal hosts, names and token prefixes, kept as SHA-256 so this public file
// does not spell out what it guards. Every substring of each file, lower-cased,
// is hashed at each listed length and compared — only where it starts a word, so
// a longer word that merely contains one (an anchor like "#any-…") passes.
const FORBIDDEN_SHA256 = new Set([
  "49960de5880e8c687434170f6476605b8fe4aeb9a28632c7995cf3ba831d9763",
  "12ca17b49af2289436f303e0166030a21e525d266e209267433801a8fd4071a0",
  "1dd7374c30bc17c46c3c552333ea37248ec00c9847de2acef426a80dd90de265",
  "c06c417f0d41cf739f9626384633bd6090ecf8ccf202279ad81c08bdd23a1190",
  "3b2ddc6f174c6c4e3e163bbf556f5c7ad5077f3dc09ff48bb74a27062a40161d",
  "9376a9b259e0b10d52c6ff5dc53911afc40fdb2a33ccf2dfa05e61d19cfc6fa4",
  "10546b56877f9d54997991b108e1084460c85400496ea48c3766c420cddaf612",
  "9169d2ad8720cd37a88a74d285d14323bc73d2dda5f8db6c46b48f177b176751",
  "11dd3ebe74329938b8bd1e5c25a1c8203f8a9d976f4671db2fe68dd8a6dd0217",
  "1f733ac673a9627337ab086fe479bd92996baf8167bc96fdc87350037500a478",
]);
const FORBIDDEN_LENGTHS = [7, 8, 9, 10, 11, 12, 13, 17];
function hashedHit(text) {
  const t = text.toLowerCase();
  for (const len of FORBIDDEN_LENGTHS) {
    for (let i = 0; i + len <= t.length; i++) {
      if (i > 0 && /[a-z0-9]/.test(t[i - 1])) continue;
      if (FORBIDDEN_SHA256.has(createHash("sha256").update(t.slice(i, i + len)).digest("hex"))) return i;
    }
  }
  return -1;
}
function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules" || name === "dist") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(md|json|ya?ml|mjs|js|sh|txt)$/.test(name) && !p.endsWith("scripts/validate.mjs")) {
      const t = read(p);
      for (const re of FORBIDDEN) if (re.test(t)) fail(relative(ROOT, p), `contains ${re} — internal detail in a public repo`);
      const at = hashedHit(t);
      if (at >= 0) fail(relative(ROOT, p), `character ${at}: an internal name or host — internal detail in a public repo`);
    }
  }
}
walk(ROOT);

if (errors.length) {
  console.error(`✘ ${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`✔ ${skillDirs.length} skills, ${versions.size} manifests at ${[...distinct][0]}, MCP ${MCP_URL}`);
