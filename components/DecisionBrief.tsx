"use client";

import { useState } from "react";

interface AutomationOpportunity {
  driver: string;
  vertical: string;
  rationale: string;
  recommendedApproach: string;
  expectedImpact: string;
  effort: "Low" | "Medium" | "High";
  confidence: "Low" | "Medium" | "High";
}

interface Brief {
  headline: string;
  executiveSummary: string;
  keyTakeaways: string[];
  actionPoint: string;
  automationOpportunities: AutomationOpportunity[];
  risks: string[];
  metricsToTrack: string[];
  generatedBy: string;
}

const chip =
  "inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium";

function EffortChip({ level }: { level: string }) {
  const map: Record<string, string> = {
    Low: "bg-emerald-500/15 text-emerald-300",
    Medium: "bg-amber-500/15 text-amber-300",
    High: "bg-rose-500/15 text-rose-300",
  };
  return <span className={`${chip} ${map[level] ?? map.Medium}`}>{level} effort</span>;
}

export function DecisionBrief() {
  const [brief, setBrief] = useState<Brief | null>(null);
  const [loading, setLoading] = useState(false);
  const [steer, setSteer] = useState("");
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/brief", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ steer }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      const data = await res.json();
      setBrief(data.brief);
      setDemo(Boolean(data.demo));
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-white/10 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">
              AI Decision Brief
            </h2>
            <p className="text-sm text-ink-400">
              The analyst reads the data above and writes a ranked, executive-ready brief.
            </p>
          </div>
          <span className="hidden shrink-0 rounded-full bg-brand-500/15 px-3 py-1 text-xs font-medium text-brand-400 sm:inline">
            GPT-powered
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            value={steer}
            onChange={(e) => setSteer(e.target.value)}
            placeholder="Optional focus — e.g. 'prioritise Captain payout issues in KSA'"
            className="flex-1 rounded-xl border border-white/10 bg-black/20 px-4 py-2.5 text-sm text-white placeholder:text-ink-400 focus:border-brand-500 focus:outline-none"
          />
          <button
            onClick={generate}
            disabled={loading}
            className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Analysing…" : brief ? "Regenerate brief" : "Generate brief"}
          </button>
        </div>
      </div>

      <div className="p-5">
        {error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
            {error}
          </div>
        )}

        {!brief && !loading && !error && <EmptyState />}
        {loading && <LoadingState />}

        {brief && !loading && (
          <div className="space-y-6">
            {demo && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                Demo fallback shown (no OpenAI key configured on the server). Add
                <code className="mx-1 rounded bg-black/30 px-1">OPENAI_API_KEY</code>
                to see live AI output.
              </div>
            )}

            <div>
              <div className="text-xs uppercase tracking-wide text-brand-400">
                Headline
              </div>
              <h3 className="mt-1 text-xl font-semibold leading-snug text-white">
                {brief.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">
                {brief.executiveSummary}
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs uppercase tracking-wide text-ink-400">
                  3 Key takeaways
                </div>
                <ol className="mt-2 space-y-2 text-sm text-ink-200">
                  {brief.keyTakeaways.map((t, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="tnum text-brand-400">{i + 1}.</span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl border border-brand-500/30 bg-brand-500/10 p-4">
                <div className="text-xs uppercase tracking-wide text-brand-400">
                  Recommended action
                </div>
                <p className="mt-2 text-sm font-medium leading-relaxed text-white">
                  {brief.actionPoint}
                </p>
              </div>
            </div>

            <div>
              <div className="mb-3 text-sm font-semibold text-white">
                Ranked automation opportunities
              </div>
              <div className="space-y-3">
                {brief.automationOpportunities.map((o, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/10 bg-black/20 p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="tnum text-ink-400">#{i + 1}</span>
                      <span className="font-medium text-white">{o.driver}</span>
                      <span className={`${chip} bg-white/5 text-ink-300`}>
                        {o.vertical}
                      </span>
                      <EffortChip level={o.effort} />
                      <span className={`${chip} bg-white/5 text-ink-300`}>
                        {o.confidence} confidence
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-ink-300">{o.rationale}</p>
                    <div className="mt-2 grid gap-2 sm:grid-cols-2">
                      <div className="text-sm">
                        <span className="text-ink-400">Approach: </span>
                        <span className="text-ink-200">{o.recommendedApproach}</span>
                      </div>
                      <div className="text-sm">
                        <span className="text-ink-400">Impact: </span>
                        <span className="text-ink-200">{o.expectedImpact}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <div className="text-xs uppercase tracking-wide text-ink-400">
                  Risks & guardrails
                </div>
                <ul className="mt-2 space-y-1.5 text-sm text-ink-300">
                  {brief.risks.map((r, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-amber-400">⚠</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wide text-ink-400">
                  Metrics to track
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {brief.metricsToTrack.map((m, i) => (
                    <span
                      key={i}
                      className={`${chip} bg-white/5 text-ink-200`}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 text-xs text-ink-400">
              Generated by <span className="text-ink-300">{brief.generatedBy}</span> ·
              Synthetic data · Not affiliated with Careem
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-black/10 px-6 py-14 text-center">
      <div className="text-4xl">🧠</div>
      <p className="mt-3 max-w-md text-sm text-ink-300">
        Click <span className="font-medium text-white">Generate brief</span> to have the
        AI analyst interpret the contact data, surface the patterns, and recommend
        where to automate next — ranked by impact.
      </p>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="space-y-4">
      <div className="skeleton h-6 w-3/4 rounded-lg" />
      <div className="skeleton h-4 w-full rounded-lg" />
      <div className="skeleton h-4 w-5/6 rounded-lg" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="skeleton h-32 rounded-xl" />
        <div className="skeleton h-32 rounded-xl" />
      </div>
      <div className="skeleton h-24 rounded-xl" />
    </div>
  );
}
