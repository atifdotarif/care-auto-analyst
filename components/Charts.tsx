"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  AreaChart,
  Area,
  LineChart,
  Line,
} from "recharts";
import { contactDrivers, weeklyTrend } from "@/lib/data";
import { contactsByVertical, formatNum, formatPct } from "@/lib/metrics";

const VERTICAL_COLORS: Record<string, string> = {
  Rides: "#3987e5", // blue
  Food: "#199e70", // aqua
  Quik: "#c98500", // yellow
  Pay: "#9085e9", // violet
};

const AXIS = "#7c8aa5";
const GRID = "#202a38";

function ChartTooltip({
  active,
  payload,
  label,
  fmt,
}: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-[#0b0f14] px-3 py-2 text-xs shadow-xl">
      <div className="mb-1 font-medium text-white">{label}</div>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 text-ink-300">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: p.color || p.fill }}
          />
          <span>{p.name}:</span>
          <span className="tnum font-medium text-white">
            {fmt ? fmt(p.value) : p.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TopDriversChart() {
  const data = [...contactDrivers]
    .sort((a, b) => b.monthlyContacts - a.monthlyContacts)
    .slice(0, 8)
    .map((d) => ({
      name: d.driver.length > 26 ? d.driver.slice(0, 25) + "…" : d.driver,
      contacts: d.monthlyContacts,
      vertical: d.vertical,
    }));

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 24 }}>
        <CartesianGrid horizontal={false} stroke={GRID} />
        <XAxis
          type="number"
          tickFormatter={(v) => `${Math.round(v / 1000)}k`}
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={168}
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={{ fill: "rgba(255,255,255,0.04)" }}
          content={<ChartTooltip fmt={formatNum} />}
        />
        <Bar dataKey="contacts" name="Contacts" radius={[0, 4, 4, 0]}>
          {data.map((d) => (
            <Cell key={d.name} fill={VERTICAL_COLORS[d.vertical]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function VerticalSplitChart() {
  const data = contactsByVertical().sort((a, b) => b.contacts - a.contacts);
  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data} margin={{ left: 0, right: 8 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis
          dataKey="vertical"
          stroke={AXIS}
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(v) => `${Math.round(v / 1000)}k`}
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          cursor={{ fill: "rgba(255,255,255,0.04)" }}
          content={<ChartTooltip fmt={formatNum} />}
        />
        <Bar dataKey="contacts" name="Contacts" radius={[4, 4, 0, 0]}>
          {data.map((d) => (
            <Cell key={d.vertical} fill={VERTICAL_COLORS[d.vertical]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function ContactsTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={weeklyTrend} margin={{ left: 0, right: 8 }}>
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3987e5" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#3987e5" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis
          dataKey="week"
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tickFormatter={(v) => `${Math.round(v / 1000)}k`}
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<ChartTooltip fmt={formatNum} />} />
        <Area
          type="monotone"
          dataKey="contacts"
          name="Weekly contacts"
          stroke="#3987e5"
          strokeWidth={2}
          fill="url(#trendFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DeflectionTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={weeklyTrend} margin={{ left: 0, right: 8 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis
          dataKey="week"
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          domain={[0, 0.5]}
          tickFormatter={(v) => formatPct(v)}
          stroke={AXIS}
          fontSize={11}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<ChartTooltip fmt={(v: number) => formatPct(v, 1)} />} />
        <Line
          type="monotone"
          dataKey="deflectionRate"
          name="Deflection rate"
          stroke="#199e70"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function VerticalLegend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-300">
      {Object.entries(VERTICAL_COLORS).map(([k, c]) => (
        <span key={k} className="flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full"
            style={{ background: c }}
          />
          {k}
        </span>
      ))}
    </div>
  );
}
