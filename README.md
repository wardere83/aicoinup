# AICoinUp - AI Crypto Trader

Powered by [GMGN.AI](https://gmgn.ai) OpenAPI Skills.

## What This Does
- Scans trending & newly created meme coins in real time
- Screens tokens for security (honeypot, rug, dev analysis)
- Executes buys/sells with TP/SL automation
- Tracks smart money and KOL wallet signals
- Hosted at [aicoinup.ai](https://aicoinup.ai)

## Setup

### 1. Install GMGN Skills (paste into your AI Agent)
```
npx skills add GMGNAI/gmgn-skills
```

### 2. Get a GMGN API Key
Visit https://gmgn.ai/ai?chain=sol&tab=skills_market → "Create API Key"

### 3. Configure environment
Copy `.env.example` to `.env` and fill in your keys.

### 4. Deploy to HostGator
Upload the contents of this repo to your `public_html` directory via FTP or cPanel File Manager.

## GMGN Skills Used
- 5-Min Trending Tokens
- Token Security Check
- Dev Info Analysis
- Smart Money Buy Signal
- Market Buy / Sell
- Buy with Take Profit & Stop Loss
- Trailing Stop Loss
- Smart Money Exit Signal
