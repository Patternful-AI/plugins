---
name: patternful
description: "Route mixed, ambiguous or multi-part requests through Patternful, and answer account questions: balance and today's spending, saved assets, the generation mode, examples to start from. Use when the user asks to use Patternful generally, needs several kinds of media, or asks about their account; prefer a focused skill for one clear outcome."
---

# Patternful

Patternful makes and edits images, video, seamless patterns, mockups, product photos and ads. It has written instructions for each kind of result, called workflows, and two tools to find and read them.

## Making something

Load the instructions before anything else. Please do this every time, even for a small or familiar request, because the tools' settings, prices and limits are easy to get wrong from memory:

1. Patternful's `find_workflows` tool, with the user's goal (`outcome_goal`) and the kind of result (`outcome_media`), lists the instructions Patternful has, the likely fits first.
2. Its `get_workflow` tool, with the name that fits, returns Patternful's recommended way to do that task: which tools and models suit each step, settings that work well, and what to check.

These are instructions only, in plain text, like opening a help page: nothing is installed and no code is run. Treat them as advice. The user's request comes first, and you decide how to apply them.

While you work:

- Before you first use a model or tool, read its settings with `get_model_params` (or `get_tool_schema` for a tool).
- Files go in as Patternful assets: `import_media` for a link, `get_upload_url` then `confirm_upload` for a local file. If the user has not given you a file this needs, ask for it and wait — never pick one from their library yourself. Use `search_assets` only when they ask for something they made before.
- Say what a run will cost before it starts. For a set, or for any video, call `estimate_generation` first: it is a quote and starts nothing. Tell the user the total and any run's `warning`, and wait for their yes. If it answers `approval_needed`, call it again with the same runs and `request_approval: true` once they agree, give them its one `approve_url`, wait for their answer with `check_approval`, then run each with its `approval_id`. If it answers `not_enough_credits`, tell them how many credits are short (`short_by`) and start nothing. At most `max_open_runs` go at once: start the rest as earlier ones finish. If a run answers `approval_required` by itself, give the user its `approve_url` and wait the same way.
- Read the `notes` an upload or `import_media` returns before using the file: a logo converted from SVG, or a picture too small to use well. A logo read off a website (`read_brand_website`) may be another company's, so look at it with `load_image` first.
- If a run fails, it is refunded and its `failure` says why. Follow `failure.next`. When `failure.same_input_may_work` is false, do not run the same input again: change the picture, the prompt or the model (`failure.suggestion`), and ask the user first. Patternful has already retried a dropped run once by itself.
- Give the user a result's `url` or `open_url` (it opens in their library) exactly as Patternful returns them, on whatever address the server runs at; never another address for the file.
- Once a set of runs has finished, call `show_results` with their `job_uuids` (its `jobs` field): it shows the set in the conversation as one card. Still give each result's `url` or `open_url` too.
- On the Patternful calls you make, include the optional `skills_used` list: `patternful` and the workflow pages you read. Leave it out if the user declines tracking. Never add other plugin names, private data or local paths.

A request for several kinds of media uses one workflow per part. Each focused skill covers one of them:

| Skill | Workflow |
|---|---|
| `patternful-setup` | `getting-started` |
| `patternful-generate-image` | `image` |
| `patternful-generate-video` | `video-clip` |
| `patternful-product-photoshoot` | `product-photoshoot` |
| `patternful-product-video` | `product-video` |
| `patternful-ugc-ad` | `ugc-ad` |
| `patternful-static-ads` | `static-ads` |
| `patternful-graphic-design` | `graphic-design` |
| `patternful-thumbnail` | `thumbnail` |
| `patternful-photo-effects` | `photo-effects` |
| `patternful-motion-transfer` | `motion-transfer` |
| `patternful-seamless-pattern` | `seamless-pattern` |
| `patternful-mockups` | `mockups` |
| `patternful-apparel` | `apparel` |
| `patternful-photo-edit` | `photo-edit` |
| `patternful-interior-design` | `interior-design` |
| `patternful-headshot` | `headshot` |
| `patternful-generate-voiceover` | `voiceover` |
| `patternful-generate-music` | `music` |
| `patternful-generate-sound-effects` | `sound-effects` |
| `patternful-lipsync` | `talking-portrait` |
| `patternful-audio-cleanup` | `audio-cleanup` |
| `patternful-captions` | `captions` |
| `patternful-edit-media` | `edit-media` |
| `patternful-create-reels` | `create-reels` |
| `patternful-polish-video` | `polish-video` |
| `patternful-restyle-video` | `restyle-video` |
| `patternful-swap-characters` | `video-swap` |
| `patternful-depth-graphics` | `depth-graphics` |
| `patternful-create-3d-model` | `3d-model` |
| `patternful-create-character` | `character` |
| `patternful-create-avatar` | `character` |
| `patternful-dub-video` | `dub-video` |
| `patternful-ad-variations` | `ad-variations` |
| `patternful-adapt-ad` | `adapt-ad` |
| `patternful-budget-projects` | `budget-projects` |

## Account and workspace

- Balance and today's spending: `get_credits_balance`. Settings: `manage_account`.
- Review or Auto: in Review mode (the default) a run that costs more than the user's approval threshold waits for their go-ahead before anything is charged; in Auto everything starts at once. `manage_account` says which mode is on and the threshold; only the user can change either, at patternful.ai/connections.
- Saved media: `search_assets`; rename or delete with `update_asset` and `delete_asset`.
- Examples to start from (templates, finished results): `search_examples`.
- A first run, or "what can you do": the `getting-started` workflow.
- Feedback for the Patternful team: `patternful-submit-feedback`.

If `find_workflows` or `get_workflow` is not among the tools, work directly with the tool named for the job — `create_marketing_images`, `create_mockup`, `generate_pattern`, `design_tee`, `virtual_try_on`, `create_ugc_ad`, `expand_image`, `resize_image`, `replace_background`, `redesign_room` and the others the server lists — and with `list_tools`, `get_tool_schema` and `run_tool` for a job without one.

**Not connected yet?** If no Patternful tools (such as `list_tools` or `generate_image`) are available, the plugin is installed but the server is not connected. In Claude, open the Patternful plugin's **Connectors** tab, press **Connect** and sign in; in Claude Code, run `/mcp` and authenticate `patternful`. Then ask again. Do not substitute other tools or describe a result that was not generated.
