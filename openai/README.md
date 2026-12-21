# OpenAI package (ChatGPT + Codex directory)

The OpenAI directory gets the same plugin as every other host, with these differences:

| File | Purpose |
|---|---|
| `mcp.json` | Ships at the ZIP root; points at `https://patternful.ai/api/mcp`. |
| `plugin.openai.json` | The listing: name, version, interface, review test cases, commerce statement, release notes. Shipped as `plugin.json`. |
| `assets/` | `icon.png`, the listing icon; `composer-icon.png`, the same mark with its gaps widened for the composer's small size. Both are rendered from the icon SVGs served at `https://patternful.ai/app-icon/`, never redrawn. |

```bash
node scripts/build-openai-plugin.mjs          # writes dist/patternful-openai-<version>.zip
node scripts/build-openai-plugin.mjs --check  # validate only (CI)
```

The reviewer demo video and the reviewer account are entered in the OpenAI dashboard, never committed here.

For each release: update the skills, run `node scripts/sync-version.mjs <version>`, update `publication.release_notes`, build, and upload the ZIP in the dashboard. A server-only change needs no new ZIP — deploy patternful.ai, then use Rescan in the dashboard.

Before the first upload, check the package shape and limits against OpenAI's current submission guide; `build-openai-plugin.mjs` encodes what is known so far.
