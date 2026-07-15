import { rankOpportunities, formatUsd, formatNum } from "@/lib/metrics";

const VERTICAL_COLORS: Record<string, string> = {
  Rides: "#3987e5",
  Food: "#199e70",
  Quik: "#c98500",
  Pay: "#9085e9",
};

function Bar({ value, max }: { value: number; max: number }) {
  const pct = Math.max(4, (value / max) * 100);
  return (
    <div className="h-1.5 w-full rounded-full bg-white/5">
      <div
        className="h-1.5 rounded-full"
        style={{
          width: `${pct}%`,
          background: "linear-gradient(90deg,#12b76a,#3ddc97)",
        }}
      />
    </div>
  );
}

export function OpportunityTable() {
  const opps = rankOpportunities();
  const max = opps[0].impactScore;

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-ink-400">
            <th className="py-2 pr-3 font-medium">#</th>
            <th className="py-2 pr-3 font-medium">Contact driver</th>
            <th className="py-2 pr-3 font-medium">Vertical</th>
            <th className="py-2 pr-3 text-right font-medium">Contacts/mo</th>
            <th className="py-2 pr-3 text-right font-medium">CSAT</th>
            <th className="py-2 pr-3 text-right font-medium">Automatable</th>
            <th className="py-2 pr-3 text-right font-medium">Addressable $/yr</th>
            <th className="py-2 pr-3 font-medium">Impact</th>
          </tr>
        </thead>
        <tbody className="text-ink-300">
          {opps.map((o, i) => (
            <tr
              key={o.id}
              className="border-b border-white/5 last:border-0 hover:bg-white/[0.02]"
            >
              <td className="py-2.5 pr-3 tnum text-ink-400">{i + 1}</td>
              <td className="py-2.5 pr-3 font-medium text-white">{o.driver}</td>
              <td className="py-2.5 pr-3">
                <span className="flex items-center gap-1.5">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ background: VERTICAL_COLORS[o.vertical] }}
                  />
                  {o.vertical}
                </span>
              </td>
              <td className="py-2.5 pr-3 text-right tnum">
                {formatNum(o.monthlyContacts)}
              </td>
              <td
                className="py-2.5 pr-3 text-right tnum"
                style={{ color: o.csat < 3.3 ? "#d03b3b" : undefined }}
              >
                {o.csat.toFixed(1)}
              </td>
              <td className="py-2.5 pr-3 text-right tnum">
                {(o.automatabilityScore * 100).toFixed(0)}%
              </td>
              <td className="py-2.5 pr-3 text-right tnum text-white">
                {formatUsd(o.addressableCostUsd)}
              </td>
              <td className="w-28 py-2.5 pr-3">
                <Bar value={o.impactScore} max={max} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
