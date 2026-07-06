# CTI Sentinel

**Threat intelligence that knows your stack — interpretation, matching, and warning automation.**

AI-driven attackers weaponize new vulnerabilities within hours of disclosure. Reading threat feeds at human speed no longer works. CTI Sentinel is an MVP that automates the analyst layer:

1. **Ingest** — pulls the live [CISA Known Exploited Vulnerabilities (KEV)](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) catalog (hourly revalidation, bundled fallback snapshot) plus a curated AI-agent threat feed (prompt injection, malicious MCP servers, agent tool abuse, LLM credential theft, data poisoning, autonomous exploitation, AI supply chain).
2. **Match** — compares every advisory against *your* declared tech-stack profile (OS, network appliances, servers, cloud, business apps, AI stack). No noise from products you don't run.
3. **Warn** — scores each match (confirmed exploitation + recency + ransomware linkage + match breadth), ranks them, and renders a plain-language three-part interpretation: **What it is / Why it's yours / Do now**.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4
- No database — the stack profile lives in the browser's localStorage
- `/api/kev` proxies and caches the CISA KEV feed server-side

## Run locally

```bash
npm install
npm run dev
```

## Architecture

```
app/api/kev/route.ts   — KEV feed proxy with 1h revalidation + fallback
data/ai-threats.json   — curated AI-agent threat feed
data/kev-fallback.json — offline KEV snapshot
lib/stack-catalog.ts   — selectable technologies + match terms
lib/matching.ts        — matching + scoring engine
lib/interpret.ts       — rule-based plain-language interpretation
components/            — ProfileBuilder, WarningCard
app/page.tsx           — onboarding + prioritized warning dashboard
```

## MVP limitations

- AI threat feed is curated/static in this version (a real product would ingest live sources)
- Matching is keyword-based against KEV vendor/product fields (a real product would use CPE)
- No notification channels yet (email/Slack/webhook are the obvious next step)

Built as a product-direction MVP: the bet is that CTI value is shifting from *collection* to *interpretation, matching, and warning automation*.
