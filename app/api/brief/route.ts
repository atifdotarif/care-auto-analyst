import { NextResponse } from "next/server";
import OpenAI from "openai";
import { contactDrivers, weeklyTrend, datasetMeta } from "@/lib/data";
import {
  computeKpis,
  rankOpportunities,
  contactsByVertical,
  formatUsd,
} from "@/lib/metrics";

export const runtime = "nodejs";
export const maxDuration = 60;

export interface AutomationOpportunity {
  driver: string;
  vertical: string;
  rationale: string;
  recommendedApproach: string;
  expectedImpact: string;
  effort: "Low" | "Medium" | "High";
  confidence: "Low" | "Medium" | "High";
}

export interface DecisionBrief {
  headline: string;
  executiveSummary: string;
  keyTakeaways: string[];
  actionPoint: string;
  automationOpportunities: AutomationOpportunity[];
  risks: string[];
  metricsToTrack: string[];
  generatedBy: string;
}

function buildAnalystContext(steer?: string) {
  const kpis = computeKpis();
  const opps = rankOpportunities();
  const byVertical = contactsByVertical();

  const compactDrivers = contactDrivers.map((d) => ({
    driver: d.driver,
    vertical: d.vertical,
    audience: d.audience,
    monthlyContacts: d.monthlyContacts,
    wowTrendPct: d.wowTrendPct,
    csat: d.csat,
    fcr: d.fcr,
    ahtMinutes: d.ahtMinutes,
    costPerContactUsd: d.costPerContactUsd,
    automatabilityScore: d.automatabilityScore,
  }));

  const rankedForModel = opps.slice(0, 6).map((o) => ({
    driver: o.driver,
    vertical: o.vertical,
    annualCost: formatUsd(o.annualCostUsd),
    addressableCost: formatUsd(o.addressableCostUsd),
    automatabilityScore: o.automatabilityScore,
    csat: o.csat,
    wowTrendPct: o.wowTrendPct,
  }));

  return {
    kpis,
    byVertical,
    drivers: compactDrivers,
    ranked: rankedForModel,
    trend: weeklyTrend,
    meta: datasetMeta,
    steer: steer || null,
  };
}

const SYSTEM_PROMPT = `You are "Care Auto-Analyst", a senior Care Operations analyst for a super-app
(ride-hailing, food, grocery, and payments) operating across the Middle East and Pakistan.

You are given an aggregated snapshot of customer/captain support contacts. Your job:
1. Interpret the data and surface the real patterns (do not just restate numbers).
2. Identify where the business is losing money or CSAT, and where automation/self-serve deflection would help most.
3. Produce a crisp, executive-ready DECISION BRIEF.

Rules:
- Be specific and quantitative. Cite the driver names, verticals, %s and $ figures from the data.
- Prioritise by impact (addressable cost x pain x rising trend), not raw volume alone.
- "automatabilityScore" tells you how suitable a driver is for a bot / self-serve flow. High score + high cost + falling CSAT = top priority.
- Recommend the mechanism (e.g. proactive push notification, self-serve flow, AI triage, RPA, macro) per opportunity.
- Champion a "Care-First Automation" stance: improve experience, do not just cut cost.
- keyTakeaways MUST be exactly 3 items. actionPoint is the single highest-leverage next step.
- Return STRICT JSON matching the schema. No markdown, no commentary outside JSON.`;

const JSON_SCHEMA_HINT = `Return JSON with exactly these keys:
{
  "headline": string,
  "executiveSummary": string (2-4 sentences),
  "keyTakeaways": string[3],
  "actionPoint": string,
  "automationOpportunities": [
    { "driver": string, "vertical": string, "rationale": string,
      "recommendedApproach": string, "expectedImpact": string,
      "effort": "Low"|"Medium"|"High", "confidence": "Low"|"Medium"|"High" }
  ],  // 3 to 5 items, highest impact first
  "risks": string[2-4],
  "metricsToTrack": string[3-5]
}`;

// Deterministic fallback so the deployed demo never looks broken without a key.
function demoBrief(): DecisionBrief {
  const opps = rankOpportunities();
  const kpis = computeKpis();
  return {
    headline:
      "Rising refund & tracking contacts are the top automation targets — self-serve deflection could unlock 7-figure annual savings",
    executiveSummary: `Care handled ${Math.round(
      kpis.totalContacts / 1000
    )}k contacts in the last 30 days at a blended CSAT of ${kpis.weightedCsat.toFixed(
      1
    )}/5 and ${Math.round(
      kpis.deflectionRate * 100
    )}% deflection. Volume is climbing ~${kpis.contactsWowPct.toFixed(
      1
    )}% week-over-week, concentrated in a handful of highly automatable drivers. Refund-status and order-tracking contacts combine high spend, high automatability and falling CSAT — the clearest wins.`,
    keyTakeaways: [
      "'Refund status' (Pay) is spiking +11% WoW at 3.1 CSAT — the highest-pain, high-volume driver.",
      "'Where is my order' (Food) is the single largest driver and 92% automatable via proactive tracking pushes.",
      "The top 5 drivers are ~55% of contacts; most are self-serviceable, so a small automation surface covers a large share of volume.",
    ],
    actionPoint:
      "Ship a proactive refund-status + live-tracking notification flow in Pay and Food first — highest addressable spend and CSAT recovery per unit of effort.",
    automationOpportunities: opps.slice(0, 5).map((o) => ({
      driver: o.driver,
      vertical: o.vertical,
      rationale: `${formatUsd(
        o.addressableCostUsd
      )} addressable annual spend, ${(o.automatabilityScore * 100).toFixed(
        0
      )}% automatable, CSAT ${o.csat}/5, trend ${o.wowTrendPct > 0 ? "+" : ""}${o.wowTrendPct}% WoW.`,
      recommendedApproach:
        o.automatabilityScore > 0.85
          ? "Self-serve flow + proactive push notification"
          : o.automatabilityScore > 0.6
          ? "AI triage + guided macro"
          : "Assisted flow with agent-in-the-loop",
      expectedImpact: `Deflect a share of ${formatUsd(
        o.annualCostUsd
      )} annual cost while lifting CSAT.`,
      effort: o.automatabilityScore > 0.8 ? "Low" : "Medium",
      confidence: "Medium",
    })),
    risks: [
      "Over-automating low-CSAT emotional drivers (e.g. captain no-show) can worsen experience — keep agent escalation paths.",
      "Deflection targets must be localised per market (UAE, KSA, Jordan, Pakistan) for language and compliance.",
      "Estimates use blended cost assumptions; validate against actuals before committing savings targets.",
    ],
    metricsToTrack: [
      "Deflection rate",
      "Contact rate per 1k orders",
      "CSAT / NPS by driver",
      "First-contact resolution (FCR)",
      "Automation accuracy / containment",
    ],
    generatedBy: "demo-fallback (no OPENAI_API_KEY set)",
  };
}

export async function POST(req: Request) {
  let steer: string | undefined;
  try {
    const body = await req.json().catch(() => ({}));
    steer = typeof body?.steer === "string" ? body.steer.slice(0, 300) : undefined;
  } catch {
    /* ignore */
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ brief: demoBrief(), demo: true });
  }

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const context = buildAnalystContext(steer);

  try {
    const openai = new OpenAI({ apiKey });
    const userPrompt = `${JSON_SCHEMA_HINT}

${steer ? `Analyst focus requested by the user: "${steer}"\n` : ""}
DATA (JSON):
${JSON.stringify(context, null, 2)}`;

    const completion = await openai.chat.completions.create({
      model,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(raw) as DecisionBrief;
    parsed.generatedBy = `${model}`;
    return NextResponse.json({ brief: parsed, demo: false });
  } catch (err: any) {
    // Fall back gracefully rather than showing a broken UI.
    const brief = demoBrief();
    brief.generatedBy = `demo-fallback (model error: ${err?.message ?? "unknown"})`;
    return NextResponse.json({ brief, demo: true });
  }
}
