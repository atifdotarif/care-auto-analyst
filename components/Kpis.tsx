import { computeKpis, formatNum, formatUsd, formatPct } from "@/lib/metrics";

function Delta({ value, invert = false }: { value: number; invert?: boolean }) {
  const up = value >= 0;
  const good = invert ? !up : up;
  return (
    <span
      className="text-xs font-medium tnum"
      style={{ color: good ? "#0ca30c" : "#d03b3b" }}
    >
      {up ? "▲" : "▼"} {Math.abs(value).toFixed(1)}%
    </span>
  );
}

function Card({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: React.ReactNode;
}) {
  return (
    <div className="card p-4">
      <div className="text-xs uppercase tracking-wide text-ink-400">{label}</div>
      <div className="mt-2 text-2xl font-semibold tnum text-white">{value}</div>
      {sub && <div className="mt-1">{sub}</div>}
    </div>
  );
}

export function KpiRow() {
  const k = computeKpis();
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
      <Card
        label="Contacts / 30d"
        value={formatNum(k.totalContacts)}
        sub={<Delta value={k.contactsWowPct} invert />}
      />
      <Card
        label="Blended CSAT"
        value={`${k.weightedCsat.toFixed(2)}/5`}
        sub={<span className="text-xs text-ink-400">weighted by volume</span>}
      />
      <Card
        label="FCR"
        value={formatPct(k.weightedFcr, 0)}
        sub={<span className="text-xs text-ink-400">first-contact resolution</span>}
      />
      <Card
        label="Deflection"
        value={formatPct(k.deflectionRate, 0)}
        sub={<span className="text-xs text-ink-400">self-serve / bot</span>}
      />
      <Card
        label="Care Cost / 30d"
        value={formatUsd(k.monthlyCostUsd)}
        sub={<span className="text-xs text-ink-400">blended</span>}
      />
      <Card
        label="Annualised Cost"
        value={formatUsd(k.monthlyCostUsd * 12)}
        sub={<span className="text-xs text-ink-400">run-rate</span>}
      />
    </div>
  );
}
