// ---------------------------------------------------------------------------
// SYNTHETIC Care contact-centre dataset (NOT real Careem data).
// Aggregated by contact driver, shaped to resemble a Care Ops export
// (Zendesk / Salesforce style). All numbers are invented for this demo.
// ---------------------------------------------------------------------------

export type Vertical = "Rides" | "Food" | "Quik" | "Pay";

export interface ContactDriver {
  id: string;
  driver: string; // reason the customer/captain contacted Care
  vertical: Vertical;
  audience: "Customer" | "Captain";
  monthlyContacts: number; // volume last 30 days
  wowTrendPct: number; // week-over-week change in volume (%)
  csat: number; // 1-5
  fcr: number; // first-contact-resolution rate (0-1)
  ahtMinutes: number; // average handle time
  costPerContactUsd: number; // blended agent cost per contact
  // 0-1 heuristic: how suitable this driver is for self-serve / AI automation
  automatabilityScore: number;
}

// 30-day snapshot across the four verticals the JD calls out.
export const contactDrivers: ContactDriver[] = [
  {
    id: "d1",
    driver: "Where is my order / live tracking",
    vertical: "Food",
    audience: "Customer",
    monthlyContacts: 48210,
    wowTrendPct: 6.4,
    csat: 3.9,
    fcr: 0.71,
    ahtMinutes: 5.2,
    costPerContactUsd: 1.35,
    automatabilityScore: 0.92,
  },
  {
    id: "d2",
    driver: "Refund status / where is my refund",
    vertical: "Pay",
    audience: "Customer",
    monthlyContacts: 39840,
    wowTrendPct: 11.2,
    csat: 3.1,
    fcr: 0.58,
    ahtMinutes: 7.8,
    costPerContactUsd: 1.9,
    automatabilityScore: 0.88,
  },
  {
    id: "d3",
    driver: "Missing / wrong items in order",
    vertical: "Food",
    audience: "Customer",
    monthlyContacts: 33110,
    wowTrendPct: 2.1,
    csat: 3.4,
    fcr: 0.63,
    ahtMinutes: 6.4,
    costPerContactUsd: 1.7,
    automatabilityScore: 0.66,
  },
  {
    id: "d4",
    driver: "Cancel order / edit order",
    vertical: "Quik",
    audience: "Customer",
    monthlyContacts: 21760,
    wowTrendPct: -3.5,
    csat: 4.0,
    fcr: 0.77,
    ahtMinutes: 4.1,
    costPerContactUsd: 1.2,
    automatabilityScore: 0.9,
  },
  {
    id: "d5",
    driver: "Captain no-show / long wait",
    vertical: "Rides",
    audience: "Customer",
    monthlyContacts: 18930,
    wowTrendPct: 8.9,
    csat: 2.8,
    fcr: 0.49,
    ahtMinutes: 8.9,
    costPerContactUsd: 2.1,
    automatabilityScore: 0.42,
  },
  {
    id: "d6",
    driver: "Fare dispute / overcharge",
    vertical: "Rides",
    audience: "Customer",
    monthlyContacts: 17420,
    wowTrendPct: 4.7,
    csat: 3.0,
    fcr: 0.55,
    ahtMinutes: 9.6,
    costPerContactUsd: 2.3,
    automatabilityScore: 0.6,
  },
  {
    id: "d7",
    driver: "Captain payout / earnings query",
    vertical: "Pay",
    audience: "Captain",
    monthlyContacts: 15980,
    wowTrendPct: 1.2,
    csat: 3.3,
    fcr: 0.61,
    ahtMinutes: 8.2,
    costPerContactUsd: 2.0,
    automatabilityScore: 0.7,
  },
  {
    id: "d8",
    driver: "Promo / voucher not applied",
    vertical: "Pay",
    audience: "Customer",
    monthlyContacts: 14550,
    wowTrendPct: 15.6,
    csat: 3.6,
    fcr: 0.68,
    ahtMinutes: 4.9,
    costPerContactUsd: 1.4,
    automatabilityScore: 0.85,
  },
  {
    id: "d9",
    driver: "Account access / OTP / login",
    vertical: "Pay",
    audience: "Customer",
    monthlyContacts: 13270,
    wowTrendPct: -1.8,
    csat: 3.5,
    fcr: 0.72,
    ahtMinutes: 5.5,
    costPerContactUsd: 1.5,
    automatabilityScore: 0.8,
  },
  {
    id: "d10",
    driver: "Delivery address / instructions change",
    vertical: "Quik",
    audience: "Customer",
    monthlyContacts: 11640,
    wowTrendPct: 3.3,
    csat: 4.1,
    fcr: 0.79,
    ahtMinutes: 3.8,
    costPerContactUsd: 1.1,
    automatabilityScore: 0.93,
  },
  {
    id: "d11",
    driver: "Item quality / spoiled groceries",
    vertical: "Quik",
    audience: "Customer",
    monthlyContacts: 9820,
    wowTrendPct: 5.1,
    csat: 3.2,
    fcr: 0.6,
    ahtMinutes: 6.1,
    costPerContactUsd: 1.65,
    automatabilityScore: 0.5,
  },
  {
    id: "d12",
    driver: "Captain app / device issue",
    vertical: "Rides",
    audience: "Captain",
    monthlyContacts: 8730,
    wowTrendPct: -2.4,
    csat: 3.4,
    fcr: 0.64,
    ahtMinutes: 7.0,
    costPerContactUsd: 1.8,
    automatabilityScore: 0.55,
  },
];

// 12 weeks of aggregate Care performance, oldest -> newest.
export interface WeeklyPoint {
  week: string; // ISO week label
  contacts: number; // total contacts
  deflectionRate: number; // share resolved by self-serve / bot (0-1)
  csat: number; // blended CSAT 1-5
}

export const weeklyTrend: WeeklyPoint[] = [
  { week: "W1", contacts: 61200, deflectionRate: 0.28, csat: 3.7 },
  { week: "W2", contacts: 62050, deflectionRate: 0.29, csat: 3.7 },
  { week: "W3", contacts: 63400, deflectionRate: 0.29, csat: 3.6 },
  { week: "W4", contacts: 64980, deflectionRate: 0.3, csat: 3.6 },
  { week: "W5", contacts: 66720, deflectionRate: 0.31, csat: 3.5 },
  { week: "W6", contacts: 68010, deflectionRate: 0.31, csat: 3.5 },
  { week: "W7", contacts: 67230, deflectionRate: 0.32, csat: 3.6 },
  { week: "W8", contacts: 69150, deflectionRate: 0.33, csat: 3.5 },
  { week: "W9", contacts: 71080, deflectionRate: 0.33, csat: 3.4 },
  { week: "W10", contacts: 72640, deflectionRate: 0.34, csat: 3.5 },
  { week: "W11", contacts: 74320, deflectionRate: 0.34, csat: 3.4 },
  { week: "W12", contacts: 76110, deflectionRate: 0.35, csat: 3.4 },
];

export const datasetMeta = {
  title: "Care Contacts — 30-day snapshot",
  markets: ["UAE", "KSA", "Jordan", "Pakistan"],
  source: "Synthetic (self-generated for demo). Structure mirrors a Zendesk/Salesforce export.",
  currency: "USD",
};
