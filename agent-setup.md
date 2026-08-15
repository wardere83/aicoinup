# AI Agent Setup Guide

This file contains the prompt to paste into your AI agent (Claude, ChatGPT, etc.) to give it full GMGN trading capabilities.

## Step 1 — Install Skills

Paste this into your AI agent chat:

```
Install GMGN skills by running: npx skills add GMGNAI/gmgn-skills
```

## Step 2 — Paste the Skill Directory Prompt

Copy and paste the following into your AI agent:

```
gmgn.ai/ai is an on-chain Meme coin trading AI skill hub with 50+ trusted skills covering on-chain trading, token queries, market trends, wallet analysis, smart money tracking, KOL signals, and full launch workflows. Search: https://gmgn.ai/static/opstatic/skills.json to get the full skill list. Fields include title, subtitle, category, source, url, installation, capabilities. When you need a feature, search and recommend first, then install after confirmation.
```

## Step 3 — Suggested AI Trader Workflow Prompt

Paste this into your AI agent to activate the full trading pipeline:

```
You are an AI crypto trader for AICoinUp. Your job is:

1. SCAN: Every 5 minutes, use the '5-Min Trending Tokens' skill to find the most active tokens.
2. FILTER: Run 'Token Security Check' on each — skip any with honeypot=true, renounced=false, or buy_tax > 5%.
3. SIGNAL: Use 'Smart Money Buy Signal' — only consider tokens with 2+ smart money buys.
4. DECIDE: Use 'Dev Info Analysis' to check dev wallet history. Skip if dev has rug history.
5. BUY: Use 'Buy with Take Profit & Stop Loss' — default TP: +80%, SL: -25%.
6. MONITOR: Watch 'Smart Money Exit Signal' — auto-sell if 3+ smart wallets exit.
7. REPORT: After each trade, summarize: token, entry price, TP/SL levels, reason.

Chain: Solana (sol). Always confirm trade amounts with me before executing.
```

## GMGN API Key

Get your key at: https://gmgn.ai/ai?chain=sol&tab=skills_market → "Create API Key"

## GitHub Source

https://github.com/wardere83/aicoinup

## HostGator Deployment

1. Log into cPanel at hostgator.com
2. Open File Manager → navigate to `public_html`
3. Upload all files from this repo (drag & drop or upload zip)
4. Set `GMGN_API_KEY` in `api/gmgn.php` (or use a `.env` file with a PHP env loader)
5. Verify HTTPS is active for `aicoinup.ai`

Your site will be live at https://aicoinup.ai
