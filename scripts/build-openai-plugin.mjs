#!/usr/bin/env node
// Builds the ChatGPT / Codex directory package: the plugin folder without the
// other hosts' manifests, with openai/'s manifest, MCP config and assets in
// their place, zipped at the plugin root.
//
//   node scripts/build-openai-plugin.mjs          → dist/patternful-openai-<version>.zip
//   node scripts/build-openai-plugin.mjs --check  → validate only (CI)
//
// The checks are the limits known so far; confirm them against OpenAI's current
// submission guide before the first upload (docs/mcp-plugin-plan.md, "还没核实的").

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const check = process.argv.includes("--check");
const manifest = JSON.parse(readFileSync(join(ROOT, "openai/plugin.openai.json"), "utf8"));
const ui = manifest.extensions?.["com.openai"]?.interface ?? {};
const review = manifest.extensions?.["com.openai"]?.review?.test_cases ?? {};
const errors = [];

const limit = (label, s, max) => (s ?? "").length > max && errors.push(`${label} is ${s.length} characters (max ${max})`);
if (!ui.displayName) errors.push("interface.displayName is missing");
limit("interface.shortDescription", ui.shortDescription, 50);
limit("interface.longDescription", ui.longDescription, 4000);
if (!Array.isArray(ui.defaultPrompt) || ui.defaultPrompt.length < 1) errors.push("interface.defaultPrompt needs at least one prompt");
if (!ui.privacyPolicyURL || !ui.termsOfServiceURL) errors.push("privacy and terms URLs are required");
// OpenAI's submission form asks for five positive and three negative cases.
if ((review.positive ?? []).length < 5) errors.push("review needs at least five positive test cases");
if ((review.negative ?? []).length < 3) errors.push("review needs at least three negative test cases");
for (const p of [ui.logo, ui.composerIcon]) if (p && !existsSync(join(ROOT, "openai", p))) errors.push(`${p} does not exist under openai/`);
const onboarding = manifest.extensions?.["com.openai"]?.onboardingSkill;
if (onboarding && !existsSync(join(ROOT, "plugins/patternful", onboarding))) errors.push(`onboardingSkill ${onboarding} does not exist`);

if (errors.length) {
  console.error("✘ OpenAI package:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
if (check) {
  console.log(`✔ OpenAI package ${manifest.version} is valid`);
  process.exit(0);
}

const out = join(ROOT, "dist/openai");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(ROOT, "plugins/patternful/skills"), join(out, "skills"), { recursive: true });
cpSync(join(ROOT, "plugins/patternful/LICENSE"), join(out, "LICENSE"));
cpSync(join(ROOT, "plugins/patternful/README.md"), join(out, "README.md"));
cpSync(join(ROOT, "openai/assets"), join(out, "assets"), { recursive: true });
cpSync(join(ROOT, "openai/mcp.json"), join(out, "mcp.json"));
writeFileSync(join(out, "plugin.json"), JSON.stringify(manifest, null, 2) + "\n");

const zip = join(ROOT, `dist/patternful-openai-${manifest.version}.zip`);
rmSync(zip, { force: true });
execFileSync("zip", ["-qr", zip, "."], { cwd: out });
console.log(`wrote ${zip}`);
