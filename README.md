# Demaciains MCP Server

19 AI business intelligence tools as MCP tools — pay-per-use via x402 protocol on Base network.

## Install

```bash
npm install -g @drgalio/demaciains-mcp
```

## Claude Desktop Config

```json
{
  "mcpServers": {
    "demaciains": {
      "command": "npx",
      "args": ["-y", "@drgalio/demaciains-mcp"]
    }
  }
}
```

## Available Tools (19)

### Premium ($2.44/use)
- `ai_detector` — Detect AI-generated text
- `email_verify` — Email deliverability checks
- `company_enrich` — Company firmographics
- `web_intel` — Page analysis + SEO signals
- `plagiarism_check` — Originality scoring
- `seo_audit` — Technical SEO analysis
- `lead_score` — B2B lead scoring
- `social_audit` — Social profile analysis
- `tech_stack` — CMS/framework detection

### Standard ($1.39/use)
- `market_gap` — Niche opportunities
- `trends` — Growth signals
- `competitor_gap` — Weakness analysis
- `algo_report` — Social algorithm signals
- `startup_validator` — Idea scoring
- `domain_intel` — Domain brandability
- `prompt_optimize` — Prompt rewriting
- `content_score` — Readability metrics
- `price_benchmark` — SaaS pricing
- `name_generator` — Business name ideas

## License

MIT
