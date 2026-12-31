# Patternful

[![Install in Claude](https://img.shields.io/badge/Install_in-Claude-18181b)](https://claude.ai/customize/plugins/new?marketplace=Patternful-AI%2Fplugins&plugin=patternful)
[![Website](https://img.shields.io/badge/patternful.ai-website-18181b)](https://patternful.ai)
[![License](https://img.shields.io/badge/license-Apache--2.0-18181b)](LICENSE)

**Product photos, mockups, seamless patterns, ads and video — inside Claude, ChatGPT, Codex and Cursor.**

Patternful is an MCP plugin that brings the [Patternful](https://patternful.ai) studio into your AI assistant. Turn one product photo into a studio packshot, a lifestyle set, a listing image or a product video ad; put a design on real product mockups; make seamless repeating patterns for fabric and print-on-demand and finish them print-ready; make UGC-style video ads, posters, logos, thumbnails and headshots; and edit photos — background, lighting, camera angle, upscaling. Dozens of image and video models, one account, pay as you go. You sign in with your Patternful account in the browser: no API keys.

> [patternful.ai](https://patternful.ai) · [Pricing](https://patternful.ai/pricing) · [Connections](https://patternful.ai/connections) · support@patternful.ai

---

## Install

| Where you use it | How |
| --- | --- |
| **Claude** (claude.ai, Claude Desktop) — Pro, Max, Team or Enterprise | The plugin, with every skill: [one click](https://claude.ai/customize/plugins/new?marketplace=Patternful-AI%2Fplugins&plugin=patternful), or [the steps below](#claude) |
| **Claude** on the Free plan | Plugins need a paid Claude plan. Add the server as a [custom connector](#any-mcp-client) instead: the tools, without the skills |
| **Claude Code** | [Two commands](#claude-code) |
| **ChatGPT** and **Codex** | [The Patternful plugin](#chatgpt-and-codex) |
| **Cursor** | The plugin, from [Cursor's marketplace](https://cursor.com/marketplace/patternful), or [the steps below](#cursor) |
| **Any other MCP client** | [The server address](#any-mcp-client) |

Install it one way per assistant: a second connection to the same server makes the sign-in fail.

### Claude

Press **[Install in Claude](https://claude.ai/customize/plugins/new?marketplace=Patternful-AI%2Fplugins&plugin=patternful)**, or add it by hand: in Claude open **Customize → Plugins**, press **+** next to Personal plugins, choose **Add marketplace**, and enter `Patternful-AI/plugins`. Install **Patternful** from it, open the plugin's **Connectors** tab, press **Connect** and sign in.

To get new skills as they ship, turn on **Sync automatically** for the marketplace.

### Claude Code

```bash
claude plugin marketplace add Patternful-AI/plugins
claude plugin install patternful@patternful-marketplace
```

Then run `/mcp` and authenticate `patternful`. To keep the skills current, run `/plugin`, open the **Marketplaces** tab, select `patternful-marketplace` and turn on auto-update.

### ChatGPT and Codex

Install Patternful from the ChatGPT plugin directory once it is listed, and sign in. Until then, in ChatGPT open **Plugins → + → Add custom MCP server** with the address below and OAuth; in Codex, `codex plugin marketplace add Patternful-AI/plugins` then `codex plugin add patternful@patternful-marketplace`. The package for the directory is built from `openai/` (see `openai/README.md`).

### Cursor

Open **[Patternful in Cursor's marketplace](https://cursor.com/marketplace/patternful)** and press **Add to Cursor**, or run this in a Cursor chat:

```
/add-plugin patternful
```

Cursor asks you to sign in the first time it uses a Patternful tool.

To add the tools without the skills, put the server in `~/.cursor/mcp.json` instead:

```json
{ "mcpServers": { "patternful": { "url": "https://patternful.ai/api/mcp" } } }
```

### Any MCP client

```
URL:  https://patternful.ai/api/mcp
Auth: OAuth, or Authorization: Bearer <personal token from patternful.ai/connections>
```

In Claude: **Customize → Connectors → Add custom connector**, with the address above.

### Let your assistant install it

Paste this into the assistant you want Patternful in:

```text
Install the Patternful plugin from https://github.com/Patternful-AI/plugins.
Follow the README's "Install" section for the app you are running in, and use
only one of its methods. Patternful signs in with OAuth in the browser, so do not
ask me for an API key: when it is time to connect, tell me where to press Connect.
```

---

## Try it

Attach a product photo and ask:

> Make a studio packshot of this mug on white and three lifestyle shots for my Etsy listing.

The assistant picks the workflow, tells you what it will cost, and waits for your yes before anything is charged. A few more:

- *Turn this sketch into a seamless pattern for fabric.*
- *Put my logo on a black tee and a tote bag mockup.*
- *Make a UGC-style video ad for this serum, vertical, for TikTok.*

---

## What you get

### The MCP server

One connection to `https://patternful.ai/api/mcp` gives the assistant Patternful's tools: workflows, image and video generation, every Patternful tool (patterns, mockups, product photos, try-on, posters and the rest), editing, your asset library, quotes and your credit balance, and feedback to the team. The assistant reads the current list from the server.

Every run is charged in Patternful credits at the same price as on patternful.ai. Before a run the assistant asks Patternful for a quote and tells you the total. In **Review** mode (the default) a run that costs more than your approval threshold waits for your go-ahead on a Patternful page before anything is charged; in **Auto** mode everything starts at once. You switch modes and set the threshold at patternful.ai/connections, never from the chat.

### Skills

The **patternful** root skill finds the right workflow and answers account questions. Each focused skill opens one Patternful workflow; the steps and the model guides live on the server, so they stay current without a plugin update.

| Skill | What it makes |
| --- | --- |
| `patternful-setup` | A guided first run |
| `patternful-generate-image` | One image, or an edit, with the right model |
| `patternful-generate-video` | A short clip from a prompt or a still |
| `patternful-product-photoshoot` | Packshots, lifestyle sets and listing images |
| `patternful-product-video` | A product video ad from one photo |
| `patternful-ugc-ad` | A creator-style video ad |
| `patternful-static-ads` | Image ads for each placement |
| `patternful-graphic-design` | Posters, flyers, menus, invitations, logos, vector art |
| `patternful-thumbnail` | YouTube thumbnails and Reel covers |
| `patternful-photo-effects` | Effect clips and filters from a photo |
| `patternful-motion-transfer` | Someone in a photo doing what a clip does |
| `patternful-seamless-pattern` | Seamless repeating patterns, print-ready |
| `patternful-mockups` | A design on real product photos |
| `patternful-apparel` | Try-on, ghost mannequin, close-ups, tee designs |
| `patternful-photo-edit` | Background, light, angle, size, upscaling |
| `patternful-interior-design` | A room redecorated from a photo |
| `patternful-headshot` | A professional headshot from a selfie |
| `patternful-generate-voiceover` | A script read aloud in a chosen voice |
| `patternful-generate-music` | Background music from a description |
| `patternful-generate-sound-effects` | Sound effects from a description |
| `patternful-lipsync` | A portrait made to speak a line |
| `patternful-audio-cleanup` | Noise removed from a recording, or a transcript |
| `patternful-captions` | Word-by-word captions burned into a video |
| `patternful-edit-media` | Trim, resize, merge, add music or a logo, pull frames or audio |
| `patternful-create-reels` | A vertical, captioned reel cut from any video |
| `patternful-polish-video` | A to-camera video cut, reframed, cleaned up and captioned |
| `patternful-restyle-video` | A clip given a new look, new light or a swapped object |
| `patternful-swap-characters` | The person in a video replaced, with their permission |
| `patternful-depth-graphics` | A big title set behind the person in a video |
| `patternful-create-3d-model` | A textured 3D model (GLB) from pictures |
| `patternful-create-character` | A reusable character kept by name, with a sheet and a voice |
| `patternful-create-avatar` | Your own avatar (or someone's, with their permission) |
| `patternful-dub-video` | A video re-voiced in another language |
| `patternful-ad-variations` | Several versions of one ad to test |
| `patternful-adapt-ad` | One ad in every placement's size |
| `patternful-budget-projects` | What a project will cost, before anything runs |
| `patternful-submit-feedback` | A report to the Patternful team |

## Repository layout

| Path | Holds |
| --- | --- |
| `.claude-plugin/marketplace.json` | The Claude Code marketplace |
| `.agents/plugins/marketplace.json` | The Codex marketplace |
| `.cursor-plugin/marketplace.json` | The Cursor marketplace |
| `plugins/patternful/` | The plugin: manifests for each host, `.mcp.json`, skills |
| `openai/` | The ChatGPT / Codex directory package |
| `scripts/` | Validation, version sync and the OpenAI package build |
| `CHANGELOG.md` | What changed in each version |

```bash
node scripts/validate.mjs                 # skills, manifests, versions
node scripts/sync-version.mjs 0.2.0       # bump every manifest at once
node scripts/build-openai-plugin.mjs      # writes dist/patternful-openai-<version>.zip
claude plugin validate . && claude plugin validate plugins/patternful
```

## License

Apache-2.0. The plugin is a thin client: the Patternful service it connects to is not open source.
