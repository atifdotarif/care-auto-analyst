import { KpiRow } from "@/components/Kpis";
import { DecisionBrief } from "@/components/DecisionBrief";
import { OpportunityTable } from "@/components/OpportunityTable";
import {
  TopDriversChart,
  VerticalSplitChart,
  ContactsTrendChart,
  DeflectionTrendChart,
  VerticalLegend,
} from "@/components/Charts";
import { datasetMeta } from "@/lib/data";

function SectionTitle({
  title,
  hint,
}: {
  title: string;
  hint?: string;
}) {
  return (
    <div className="mb-3">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {hint && <p className="text-xs text-ink-400">{hint}</p>}
    </div>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <div className="hero-glow border-b border-white/5">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex items-center gap-2 text-xs text-ink-400">
            <span className="rounded-full bg-brand-500/15 px-2.5 py-1 font-medium text-brand-400">
              Care Ops · AI Prototype
            </span>
            <span>Synthetic data</span>
          </div>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
            <span className="gradient-text">Care Auto-Analyst</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-300">
            An AI analyst for customer-care operations. It reads raw contact-centre
            data, surfaces the patterns, and writes a ranked{" "}
            <span className="text-white">decision brief</span> of the automation
            opportunities that would cut cost and lift CSAT — the exact workflow of
            a Care automation program.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-ink-400">
            <span>Dataset: {datasetMeta.title}</span>
            <span>Markets: {datasetMeta.markets.join(", ")}</span>
            <span>Verticals: Rides · Food · Quik · Pay</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* KPIs */}
        <section>
          <SectionTitle
            title="Care performance — 30-day snapshot"
            hint="Computed from the underlying contact dataset."
          />
          <KpiRow />
        </section>

        {/* Charts row */}
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <SectionTitle title="Top contact drivers" />
              <VerticalLegend />
            </div>
            <TopDriversChart />
          </div>
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <SectionTitle title="Contacts by vertical" />
              <VerticalLegend />
            </div>
            <VerticalSplitChart />
          </div>
        </section>

        {/* Trends */}
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="card p-5">
            <SectionTitle
              title="Contact volume — last 12 weeks"
              hint="Rising demand concentrates pressure on the top drivers."
            />
            <ContactsTrendChart />
          </div>
          <div className="card p-5">
            <SectionTitle
              title="Deflection rate — last 12 weeks"
              hint="Share resolved by self-serve / bot before reaching an agent."
            />
            <DeflectionTrendChart />
          </div>
        </section>

        {/* Opportunity table */}
        <section className="card p-5">
          <SectionTitle
            title="Automation opportunity ranking"
            hint="Impact = addressable annual spend × automatability × pain (low CSAT) × rising trend."
          />
          <OpportunityTable />
        </section>

        {/* AI Brief */}
        <section>
          <DecisionBrief />
        </section>

        {/* Footer */}
        <footer className="border-t border-white/5 pt-6 text-center text-xs text-ink-400">
          <p>
            Built as an AI challenge prototype. All data is synthetic and
            self-generated. Not affiliated with, or using any data from, Careem.
          </p>
          <p className="mt-1">
            Next.js · OpenAI · deployed on Vercel
          </p>
        </footer>
      </div>
    </main>
  );
}
