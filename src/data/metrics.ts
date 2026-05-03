export type MetricKey =
  | "mrr"
  | "arr"
  | "burn"
  | "runway"
  | "cash"
  | "team";

export type MetricCard = {
  key: MetricKey;
  label: string;
  value: string;
  raw: number;
  unit: string;
  delta: number; // percent
  deltaLabel: string;
  trend: "up" | "down";
  series: number[];
  hint: string;
};

export const METRICS: MetricCard[] = [
  {
    key: "mrr",
    label: "MRR",
    value: "$248.4K",
    raw: 248400,
    unit: "USD",
    delta: 12.4,
    deltaLabel: "+$27.4K MoM",
    trend: "up",
    series: [82, 91, 96, 104, 118, 131, 142, 158, 174, 192, 221, 248],
    hint: "Net new MRR weighted by expansion · churn",
  },
  {
    key: "arr",
    label: "Net New ARR",
    value: "$328K",
    raw: 328000,
    unit: "USD",
    delta: 18.9,
    deltaLabel: "+$52K vs Mar",
    trend: "up",
    series: [110, 132, 144, 159, 178, 193, 211, 232, 257, 281, 312, 328],
    hint: "Annualized run-rate added in April",
  },
  {
    key: "burn",
    label: "Net Burn",
    value: "$412K",
    raw: 412000,
    unit: "USD/mo",
    delta: -2.1,
    deltaLabel: "−$8.8K MoM",
    trend: "down",
    series: [468, 472, 461, 455, 448, 442, 438, 431, 428, 424, 421, 412],
    hint: "Cash out minus revenue collected",
  },
  {
    key: "runway",
    label: "Runway",
    value: "29 mo",
    raw: 29,
    unit: "months",
    delta: 4.6,
    deltaLabel: "+1.3 mo MoM",
    trend: "up",
    series: [21, 22, 23, 23, 24, 24, 25, 26, 26, 27, 28, 29],
    hint: "Cash ÷ trailing 3-mo net burn",
  },
  {
    key: "cash",
    label: "Cash on hand",
    value: "$11.94M",
    raw: 11940000,
    unit: "USD",
    delta: -3.3,
    deltaLabel: "−$412K MoM",
    trend: "down",
    series: [
      14180, 13760, 13340, 12930, 12760, 12690, 12612, 12480, 12384, 12312,
      12200, 11940,
    ],
    hint: "Operating bank balance, not incl. T-bills",
  },
  {
    key: "team",
    label: "Team",
    value: "31",
    raw: 31,
    unit: "FTEs",
    delta: 10.7,
    deltaLabel: "+3 hires",
    trend: "up",
    series: [21, 22, 22, 23, 24, 25, 26, 27, 28, 29, 28, 31],
    hint: "Full-time + 4 contractors not shown",
  },
];

export type Milestone = {
  id: string;
  title: string;
  detail: string;
  category: string;
  when: string;
  accent: "amber" | "violet" | "emerald" | "blue" | "rose" | "slate";
  icon: "trophy" | "rocket" | "users" | "shield" | "zap" | "heart" | "flag";
};

export const MILESTONES: Milestone[] = [
  {
    id: "ms-001",
    title: "Closed Series A — $14.0M",
    detail: "Led by Felicis · Index, Conviction, and 6 angels followed.",
    category: "Fundraising",
    when: "April 22",
    accent: "amber",
    icon: "trophy",
  },
  {
    id: "ms-002",
    title: "First $1M ARR customer",
    detail: "Multi-year deal with Linear-stage fintech, $1.04M committed.",
    category: "Revenue",
    when: "April 17",
    accent: "emerald",
    icon: "zap",
  },
  {
    id: "ms-003",
    title: "Hired VP Eng — Jana Park",
    detail: "Previously Staff Eng at Stripe + Plaid. Starts May 13.",
    category: "Team",
    when: "April 11",
    accent: "violet",
    icon: "users",
  },
  {
    id: "ms-004",
    title: "SOC 2 Type II — passed",
    detail: "Six-month observation window cleared with zero findings.",
    category: "Compliance",
    when: "April 09",
    accent: "blue",
    icon: "shield",
  },
  {
    id: "ms-005",
    title: "Pricing v2 launched",
    detail: "New usage-based tier drove 23% lift on landing→signup CVR.",
    category: "Product",
    when: "April 03",
    accent: "rose",
    icon: "rocket",
  },
  {
    id: "ms-006",
    title: "EU residency live",
    detail: "Frankfurt region GA. Unblocks 4 enterprise pipeline deals.",
    category: "Infra",
    when: "March 28",
    accent: "slate",
    icon: "flag",
  },
  {
    id: "ms-007",
    title: "NPS climbed to 71",
    detail: "From 58 in Jan. Onboarding revamp credited by 6 of 9 callers.",
    category: "Customers",
    when: "March 22",
    accent: "emerald",
    icon: "heart",
  },
];

// Sparkline path helper consumed in components
export function buildSparkline(values: number[], width = 96, height = 28) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(1, max - min);
  const step = width / (values.length - 1);
  return values
    .map((v, i) => {
      const x = i * step;
      const y = height - ((v - min) / span) * height;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    })
    .join(" ");
}

export const HEADER_STATS = {
  totalRaised: "$18.6M",
  arr: "$2.98M",
  customers: 184,
  netRetention: "127%",
};
