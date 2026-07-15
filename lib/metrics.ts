import {
  contactDrivers,
  weeklyTrend,
  type ContactDriver,
  type Vertical,
} from "./data";

export interface Kpis {
  totalContacts: number;
  weightedCsat: number;
  weightedFcr: number;
  deflectionRate: number;
  monthlyCostUsd: number;
  contactsWowPct: number;
}

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

export function computeKpis(): Kpis {
  const totalContacts = sum(contactDrivers.map((d) => d.monthlyContacts));
  const weightedCsat =
    sum(contactDrivers.map((d) => d.csat * d.monthlyContacts)) / totalContacts;
  const weightedFcr =
    sum(contactDrivers.map((d) => d.fcr * d.monthlyContacts)) / totalContacts;
  const monthlyCostUsd = sum(
    contactDrivers.map((d) => d.costPerContactUsd * d.monthlyContacts)
  );
  const deflectionRate = weeklyTrend[weeklyTrend.length - 1].deflectionRate;

  const first = weeklyTrend[0].contacts;
  const last = weeklyTrend[weeklyTrend.length - 1].contacts;
  const contactsWowPct =
    ((last - first) / first / (weeklyTrend.length - 1)) * 100; // avg wow

  return {
    totalContacts,
    weightedCsat,
    weightedFcr,
    deflectionRate,
    monthlyCostUsd,
    contactsWowPct,
  };
}

// Impact-ranked automation opportunity.
// impactScore = addressable spend that could be deflected, scaled by trend risk.
export interface Opportunity extends ContactDriver {
  annualCostUsd: number;
  addressableCostUsd: number; // annual cost x automatability
  impactScore: number;
}

export function rankOpportunities(): Opportunity[] {
  return contactDrivers
    .map((d) => {
      const annualCostUsd = d.costPerContactUsd * d.monthlyContacts * 12;
      const addressableCostUsd = annualCostUsd * d.automatabilityScore;
      // Reward high addressable spend, low CSAT (pain), and rising volume.
      const painMultiplier = 1 + (4 - d.csat) * 0.15;
      const trendMultiplier = 1 + Math.max(0, d.wowTrendPct) * 0.01;
      const impactScore =
        (addressableCostUsd / 1000) * painMultiplier * trendMultiplier;
      return { ...d, annualCostUsd, addressableCostUsd, impactScore };
    })
    .sort((a, b) => b.impactScore - a.impactScore);
}

export function contactsByVertical() {
  const map = new Map<Vertical, number>();
  for (const d of contactDrivers) {
    map.set(d.vertical, (map.get(d.vertical) ?? 0) + d.monthlyContacts);
  }
  return Array.from(map.entries()).map(([vertical, contacts]) => ({
    vertical,
    contacts,
  }));
}

export const formatUsd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
    notation: n >= 1_000_000 ? "compact" : "standard",
  }).format(n);

export const formatNum = (n: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n);

export const formatPct = (n: number, digits = 0) =>
  `${(n * 100).toFixed(digits)}%`;
