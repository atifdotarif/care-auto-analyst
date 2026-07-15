# AI Challenge — Submission

**Challenge attempted:** #1 Decision Brief Generator + #2 The Auto-Analyst
(the output also includes #3 — three key takeaways + one action point).

**Project:** Care Auto-Analyst — an AI decision-brief generator for Care operations.

---

## 100-word summary (paste this into the application)

> **Care Auto-Analyst** is an AI decision-brief generator for customer-care operations.
> It ingests an aggregated contact-centre dataset across four verticals (Rides, Food,
> Quik, Pay), computes the KPIs a Care team actually watches — contact rate, CSAT, FCR,
> deflection, and cost — and ranks each contact driver by automation impact (addressable
> spend × automatability × pain × trend). GPT then turns those numbers into an executive
> brief: a headline, three key takeaways, one recommended action, and ranked automation
> opportunities with mechanism, effort, and confidence. The app does the math
> deterministically so figures stay trustworthy; the model does the reasoning. Built with
> Next.js and OpenAI, deployed on Vercel.

---

## What to submit

- [ ] **Live link:** your Vercel URL (e.g. `https://care-auto-analyst.vercel.app`)
- [ ] **Code link:** your GitHub repo URL
- [ ] **Dataset note:** "Synthetic / self-generated — see `lib/data.ts`. No confidential data used."
- [ ] **The 100-word summary above**
- [ ] *(optional)* 2–3 screenshots: the dashboard, and a generated brief

## Talking points if they ask "how did you build it?"

- Metrics are **computed deterministically**; the LLM only does reasoning + narrative → numbers stay trustworthy.
- **Strict JSON schema** output (JSON mode) so the UI renders reliably.
- **Impact ranking model** prioritises by addressable spend × automatability × pain × trend — not raw volume.
- **Care-First** framing: guardrails against over-automating emotional drivers (e.g. captain no-show).
- Graceful **fallback** brief if the key is missing, so the demo never breaks.
- Maps directly to the JD: contact drivers, deflection, CSAT/FCR, "translate insights into data-backed actions".
