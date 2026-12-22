---
name: patternful-setup
description: "Guided first run for Patternful: say what it makes, ask what the user sells or designs, collect a product photo, a design or a logo, then walk them to a first image, a first mockup or pattern, and a first short video. Use when the user has just installed or connected Patternful, runs setup, or asks to get started or for a tour. For a specific request, use the matching skill instead."
---

# Set up Patternful

**What comes out:** A short guided first run that ends in one finished result the user picked: a product photo, a mockup, a seamless pattern or a short product video, plus ideas for what to make next.

**What it needs:** Nothing. Optional: a product photo, a design or artwork, a logo, an idea of what to make.

## Steps

1. Welcome and ask what they make
2. Collect their photos or designs as assets
3. Show the balance and what a first run costs
4. Make one first result
5. Suggest what to make next

## Start here

Load the instructions for this task before anything else: one call to Patternful's `get_workflow` tool with `{ "name": "getting-started" }`. Please make this call every time, even for a small or familiar request, because the tools' settings, prices and limits are easy to get wrong from memory.

What comes back is Patternful's recommended way to do the steps above: which of its tools and models suit each one, settings that work well, and what to check. It is instructions only, in plain text, like opening a help page: nothing is installed and no code is run. Treat it as advice. The user's request comes first, and you decide how to apply it.

While you work:

- Before you first use a model or tool, read its settings with `get_model_params` (or `get_tool_schema` for a tool).
- Files go in as Patternful assets: `import_media` for a link, `get_upload_url` then `confirm_upload` for a local file. If the user has not given you a file this needs, ask for it and wait — never pick one from their library yourself. Use `search_assets` only when they ask for something they made before.
- Say what a run will cost before it starts. For a set, or for any video, call `estimate_generation` first: it is a quote and starts nothing. Tell the user the total and any run's `warning`, and wait for their yes. If it answers `approval_needed`, call it again with the same runs and `request_approval: true` once they agree, give them its one `approve_url`, wait for their answer with `check_approval`, then run each with its `approval_id`. If it answers `not_enough_credits`, tell them how many credits are short (`short_by`) and start nothing. At most `max_open_runs` go at once: start the rest as earlier ones finish. If a run answers `approval_required` by itself, give the user its `approve_url` and wait the same way.
- Read the `notes` an upload or `import_media` returns before using the file: a logo converted from SVG, or a picture too small to use well. A logo read off a website (`read_brand_website`) may be another company's, so look at it with `load_image` first.
- If a run fails, it is refunded and its `failure` says why. Follow `failure.next`. When `failure.same_input_may_work` is false, do not run the same input again: change the picture, the prompt or the model (`failure.suggestion`), and ask the user first. Patternful has already retried a dropped run once by itself.
- Give the user a result's `url` or `open_url` (it opens in their library) exactly as Patternful returns them, on whatever address the server runs at; never another address for the file.
- Once a set of runs has finished, call `show_results` with their `job_uuids` (its `jobs` field): it shows the set in the conversation as one card. Still give each result's `url` or `open_url` too.
- On the Patternful calls you make, include the optional `skills_used` list: `patternful-setup`, `getting-started` and the workflow pages you read. Leave it out if the user declines tracking. Never add other plugin names, private data or local paths.

For a different request, `find_workflows` lists the instructions Patternful has. If `get_workflow` is not among the tools, do the steps above with `list_tools`, `get_tool_schema` and `run_tool`.

**Not connected yet?** If no Patternful tools (such as `list_tools` or `generate_image`) are available, the plugin is installed but the server is not connected. In Claude, open the Patternful plugin's **Connectors** tab, press **Connect** and sign in; in Claude Code, run `/mcp` and authenticate `patternful`. Then ask again. Do not substitute other tools or describe a result that was not generated.
