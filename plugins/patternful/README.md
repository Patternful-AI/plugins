# Patternful plugin

Product photos, mockups, seamless patterns, ads and short videos from your AI assistant, made by [Patternful](https://patternful.ai) and paid for with your Patternful credits.

Install in Claude Code:

```
/plugin install patternful --marketplace Patternful-AI/plugins
```

After installing, connect the plugin to Patternful: in Claude open the plugin's **Connectors** tab, press **Connect** and sign in; in Claude Code run `/mcp` and authenticate `patternful`. Then ask for what you want in plain words — "turn this product photo into five lifestyle shots", "make a seamless lemon pattern for fabric", "put my design on a tote bag", "animate this photo into a 5-second clip".

The `patternful` skill routes a request to the right workflow; each `patternful-*` skill covers one kind of result. Workflows are loaded from the server with `get_workflow`, so they stay current without updating the plugin.

A plan of several runs shows one total first. In Review mode (the default) a run that costs more than your approval threshold is not charged until you approve it; set the threshold, or switch to Auto, at [patternful.ai/connections](https://patternful.ai/connections).

Support: support@patternful.ai · [Privacy](https://patternful.ai/privacy) · [Terms](https://patternful.ai/terms)
