# AI news desk (Claude skill + n8n alerts)

A small system that finds fresh AI and crypto news, checks every fact against the primary source, and sends me a draft in Telegram. I write and post myself.

## What's inside
- `SKILL.md` — a Claude skill: finds one fresh story, verifies each claim with an exact quote, drafts a short post with a proof table.
- `n8n-filter.js` — the Code node from my n8n workflow: dedupes RSS items and only lets "hot" crypto stories through (hacks, exploits, ETFs, lawsuits, $100M+).

## How I run it
- **Alerts (free):** n8n checks 5 feeds every 15 minutes (OpenAI, Google DeepMind, Anthropic, Cointelegraph, The Block) and pings Telegram. No AI in this part.
- **Drafts:** the skill runs twice a day on Claude via an agent on a small VPS.
- **Cost:** about $0.15-0.50 per run on the Anthropic API.

## Use it without a server
Paste `SKILL.md` into a Claude Project as instructions, turn on web search, and ask: "Run signal radar."

## Limits
- It can miss stories, and it can't open some sites.
- "Company-reported" numbers are still the company's own claims.
- Always read the source yourself before posting.
