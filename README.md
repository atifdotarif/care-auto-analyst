# Care Auto-Analyst 🧠

**An AI decision-brief generator for customer-care operations.**

Feed it raw contact-centre data → it computes the KPIs, surfaces the patterns,
and writes a **ranked decision brief** of the automation opportunities that would
cut cost and lift CSAT. It's the day-to-day workflow of a Care automation program,
compressed into one click.

Built as an optional **AI Challenge** submission (covers all three prompts at once:
*Decision Brief Generator*, *Auto-Analyst*, and *Insight Summary → 3 takeaways + action point*).

> ⚠️ All data is **synthetic and self-generated**. Not affiliated with, and using no data from, any company.

---

## What it does

1. **Interprets data** — parses an aggregated Care contact dataset (12 drivers × 4 verticals: Rides, Food, Quik, Pay).
2. **Surfaces patterns** — KPIs (contact rate, CSAT, FCR, deflection, cost), trends, and a driver breakdown.
3. **Ranks automation opportunities** — `impact = addressable annual spend × automatability × pain (low CSAT) × rising trend`.
4. **Writes its own brief** — GPT turns the numbers into an executive brief: headline, exec summary, **3 key takeaways**, **1 action point**, ranked opportunities (with mechanism, effort, confidence), risks/guardrails, and metrics to track.
5. **Steerable** — an optional prompt lets you focus the analyst (e.g. *"prioritise Captain payout issues in KSA"*).

## Why this design

The brief is generated from **computed metrics**, not raw rows — the app does the
math deterministically and the LLM does the *reasoning and narrative*. That keeps
the numbers trustworthy, the output structured (strict JSON schema), and the cost low.
A deterministic fallback brief renders if no API key is present, so the demo never breaks.

## Tech

- **Next.js 14** (App Router, TypeScript) · **Tailwind** · **Recharts**
- **OpenAI** Chat Completions with JSON-mode structured output (server-side route — key never hits the client)
- Colourblind-safe categorical palette; dark, dashboard-grade UI

## Run locally

```bash
npm install
cp .env.local.example .env.local   # add your OPENAI_API_KEY
npm run dev                         # http://localhost:3000
```

Without a key the app still runs — it shows a clearly-labelled deterministic brief.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add env var **`OPENAI_API_KEY`** (and optionally `OPENAI_MODEL`, default `gpt-4o-mini`).
4. Deploy. Done.

## Project structure

```
app/
  page.tsx              # dashboard composition
  api/brief/route.ts    # OpenAI call + strict-JSON brief (+ fallback)
components/              # Kpis, Charts, OpportunityTable, DecisionBrief
lib/
  data.ts               # synthetic Care dataset
  metrics.ts            # KPI math + impact-ranking model
```
