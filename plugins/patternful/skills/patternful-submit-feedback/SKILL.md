---
name: patternful-submit-feedback
description: "Send actionable product and quality feedback to the Patternful team. Use when the user asks or agrees to send a report. Not for refunds, account changes or fixing a result."
---

# Send Feedback

**What comes out:** One feedback report sent to the Patternful team, with the user's words and the job it is about.

**What it needs:** What went wrong or what they want. Optional: the job or asset it is about.

## Steps

1. Ask what happened, in their words
2. Name the job or asset
3. Show the report and ask before sending
4. Send with submit_feedback

## Start here

Send nothing until the user has seen the report and said yes. Write it in their words: what they did, what they expected, what happened. Name the job or asset by its id when there is one (`check_job`, `search_assets`). Never put passwords, payment details or other people's data in it.

Then call Patternful's `submit_feedback` tool once. Tell the user it was sent; it is not a refund request, and a refund or a billing question goes to support@patternful.ai.

**Not connected yet?** If no Patternful tools (such as `list_tools` or `generate_image`) are available, the plugin is installed but the server is not connected. In Claude, open the Patternful plugin's **Connectors** tab, press **Connect** and sign in; in Claude Code, run `/mcp` and authenticate `patternful`. Then ask again. Do not substitute other tools or describe a result that was not generated.
