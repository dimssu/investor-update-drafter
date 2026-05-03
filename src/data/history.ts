export type UpdateStatus = "sent" | "draft" | "scheduled";

export type HistoryEntry = {
  id: string;
  month: string;
  monthShort: string;
  date: string; // ISO
  subject: string;
  recipientCount: number;
  recipients: { initials: string; color: string }[];
  openRate: number; // percent
  replies: number;
  status: UpdateStatus;
  body: string;
};

const palette = [
  "from-amber-400 to-orange-600",
  "from-emerald-400 to-teal-600",
  "from-violet-400 to-fuchsia-600",
  "from-sky-400 to-blue-600",
  "from-rose-400 to-pink-600",
  "from-stone-400 to-stone-700",
];

function avatars(initials: string[]): { initials: string; color: string }[] {
  return initials.map((i, idx) => ({
    initials: i,
    color: palette[idx % palette.length],
  }));
}

const COMMON_AVATARS = avatars(["SK", "MV", "SG", "LR", "EG"]);

export const HISTORY: HistoryEntry[] = [
  {
    id: "u-2026-04",
    month: "April 2026",
    monthShort: "Apr 26",
    date: "2026-05-01",
    subject: "April 2026 — Series A closed, $2.98M ARR, runway extended",
    recipientCount: 24,
    recipients: COMMON_AVATARS,
    openRate: 100,
    replies: 9,
    status: "draft",
    body:
      "April was a defining month for Quill. We crossed $2.98M ARR with $328K of net new added — our highest single-month figure to date — and we closed our Series A on April 22 with $14.0M led by Felicis and joined by Index and Conviction. Runway now sits at 29 months against a current net burn of $412K.\n\nHighlights: Series A wires hit April 22; signed our first $1M-ARR customer (multi-year, prepaid); shipped Pricing v2 with a 23% lift on landing→signup; passed SOC 2 Type II with zero findings.\n\nLowlights: March burn ran $42K hot on an AWS reservation backfill we should have anticipated. We also lost a $14K MRR mid-market account to a competitor on a procurement-led RFP — process now updated.\n\nAsks: intros to Series A-stage fintech CFOs and a senior design recruiter recommendation. Hiring: VP Eng (Jana Park, ex-Stripe / Plaid) starts May 13; founding designer, PMM, and two AEs are open.",
  },
  {
    id: "u-2026-03",
    month: "March 2026",
    monthShort: "Mar 26",
    date: "2026-04-02",
    subject: "March 2026 — Crossed $2.65M ARR, term sheets signed",
    recipientCount: 23,
    recipients: avatars(["SK", "MV", "SG", "LR", "EG"]),
    openRate: 96,
    replies: 7,
    status: "sent",
    body:
      "March was the bridge month. ARR closed at $2.65M (+11.4% MoM) and we signed two term sheets for the Series A — we are choosing one and expect to close in April. Net new ARR was $276K, the second-best month on record.\n\nHighlights: term sheets in hand; pricing experiment results read +18% on conversion; closed two $40K+ ACV deals in the new healthtech segment.\n\nLowlights: AE pipeline coverage softened to 2.6x mid-month before recovering. AWS reservation expiry pushed burn $42K above plan — a process miss we own.\n\nAsks: feedback on healthtech ICP from anyone with sector experience. Hiring: VP Eng search down to 2 candidates.",
  },
  {
    id: "u-2026-02",
    month: "February 2026",
    monthShort: "Feb 26",
    date: "2026-03-03",
    subject: "February 2026 — Series A process opened",
    recipientCount: 22,
    recipients: avatars(["MV", "SG", "LR", "EG", "SK"]),
    openRate: 95,
    replies: 6,
    status: "sent",
    body:
      "We opened the Series A process in late February. ARR closed at $2.38M, net new ARR was $232K. Burn held flat at $431K, runway 21 months pre-round.\n\nHighlights: 27 first meetings booked across 21 funds in 11 days; product won a comparison head-to-head against the incumbent at one of our top-10 prospects; first $40K ACV deal in pure SaaS vertical signed Feb 18.\n\nLowlights: NPS dipped to 64 (from 71) after a Feb 6 outage that took our staging environment with prod for 47 minutes. Postmortem published, customer comms went out same-day.\n\nAsks: intros to two specific funds (sent privately). Hiring: opened VP Eng and Founding Designer reqs.",
  },
  {
    id: "u-2026-01",
    month: "January 2026",
    monthShort: "Jan 26",
    date: "2026-02-04",
    subject: "January 2026 — $2.15M ARR, holiday rebound",
    recipientCount: 21,
    recipients: avatars(["SK", "SG", "MV", "EG", "LR"]),
    openRate: 92,
    replies: 4,
    status: "sent",
    body:
      "January came in stronger than I'd modeled. ARR ended at $2.15M (+9.8% MoM). The post-holiday pipeline rebound was real — we booked 41 first meetings vs 28 in January 2025.\n\nHighlights: shipped the v3 onboarding flow that compressed time-to-first-value from 14 days to under 4; closed the largest seat-expansion in company history at $58K ARR added.\n\nLowlights: gross retention slipped one point to 96% on two SMB churns we expected. Hiring on AEs lagged — we are still 1 short of plan.\n\nAsks: introductions to operators considering an AE leader role. Hiring: opened a second AE seat.",
  },
  {
    id: "u-2025-12",
    month: "December 2025",
    monthShort: "Dec 25",
    date: "2026-01-06",
    subject: "December 2025 — Year-end wrap, $1.96M ARR",
    recipientCount: 20,
    recipients: avatars(["MV", "EG", "LR", "SK", "SG"]),
    openRate: 100,
    replies: 11,
    status: "sent",
    body:
      "We finished the year at $1.96M ARR, up from $440K twelve months ago — a 4.45x increase. Q4 burn ran 7% below plan thanks to the late-November cloud renegotiation. Cash position is $13.34M.\n\nHighlights: 4.45x ARR growth, NPS held at 71, gross retention 97%, net retention 122%. Two enterprise pilots converted to annual contracts in the final week of the year.\n\nLowlights: December outbound underperformed seasonally — we had baked in a more aggressive holiday motion than was realistic.\n\nAsks: warm intros into 6 named funds for the upcoming Series A. Hiring: opening two senior IC roles in January.",
  },
  {
    id: "u-2025-11",
    month: "November 2025",
    monthShort: "Nov 25",
    date: "2025-12-04",
    subject: "November 2025 — $1.78M ARR, pricing test wins",
    recipientCount: 19,
    recipients: avatars(["SK", "SG", "MV", "LR", "EG"]),
    openRate: 89,
    replies: 5,
    status: "sent",
    body:
      "November ARR closed at $1.78M (+10.6% MoM). Burn held at $452K. The big news is the pricing test we have been running since September — Variant B is the winner with a 19% ACV lift and we will roll it to 100% in early December.\n\nHighlights: pricing test conclusive; signed our first international customer (Berlin-based logistics SaaS); closed a $32K seat-expansion that doubled an existing account.\n\nLowlights: a Nov 14 incident on our webhook delivery system caused 3 hours of degraded service. Five customers escalated, two were credited.\n\nAsks: international payments tooling recommendations. Hiring: opening AE #4 in December.",
  },
  {
    id: "u-2025-10",
    month: "October 2025",
    monthShort: "Oct 25",
    date: "2025-11-04",
    subject: "October 2025 — $1.61M ARR, second AE ramp",
    recipientCount: 18,
    recipients: avatars(["SG", "LR", "MV", "EG", "SK"]),
    openRate: 94,
    replies: 4,
    status: "sent",
    body:
      "October closed at $1.61M ARR, up 9% MoM. Net new ARR was $134K. Our second AE hit ramp in week 4 of the month — 11 weeks faster than the first AE — which we credit to the playbook work in Q3.\n\nHighlights: AE #2 ramped 11 weeks faster than AE #1; shipped the integrations marketplace v1 (8 partners at launch); first paid case study published.\n\nLowlights: lead-to-meeting conversion slipped from 14% to 11.5% — likely seasonal but we are watching.\n\nAsks: intros to potential design partners for the upcoming AI feature work. Hiring: AE #3 search opened.",
  },
  {
    id: "u-2025-09",
    month: "September 2025",
    monthShort: "Sep 25",
    date: "2025-10-03",
    subject: "September 2025 — Hit $1.48M ARR",
    recipientCount: 17,
    recipients: avatars(["MV", "SK", "SG", "LR", "EG"]),
    openRate: 91,
    replies: 3,
    status: "sent",
    body:
      "September was a clean quarter close. ARR ended at $1.48M, up 12.1% MoM. Q3 net new ARR was $361K vs a plan of $310K. Cash position is $14.18M.\n\nHighlights: closed Q3 ahead of plan on net new ARR; gross retention 97%; first 'champion turned customer' (a former user moved companies and brought us in).\n\nLowlights: Sept 22 outage on our auth provider impacted 90% of users for 22 minutes — third-party root cause, but our incident response was slow on customer comms (45-min lag). Process updated.\n\nAsks: feedback on our incident comms template (sent privately). Hiring: VP Marketing search paused; we will revisit in Q1.",
  },
  {
    id: "u-2025-08",
    month: "August 2025",
    monthShort: "Aug 25",
    date: "2025-09-04",
    subject: "August 2025 — $1.32M ARR, summer slowdown",
    recipientCount: 17,
    recipients: avatars(["SK", "EG", "LR", "SG", "MV"]),
    openRate: 86,
    replies: 2,
    status: "sent",
    body:
      "August was the slowest growth month of the year — $1.32M ARR, +6.4% MoM, $79K of net new ARR. The summer slowdown was real and reasonably modeled, though we missed plan by $14K.\n\nHighlights: shipped the SSO support enterprise prospects had been blocking on; signed two design partners for the upcoming workflow automation feature; first hire from a referral chain (3 hops deep).\n\nLowlights: outbound responses dropped 31% MoM (vacation season); one churn on a customer we knew was at risk in May but did not actively save.\n\nAsks: nothing this month — heads down. Hiring: backfilled a Customer Success role.",
  },
  {
    id: "u-2025-07",
    month: "July 2025",
    monthShort: "Jul 25",
    date: "2025-08-04",
    subject: "July 2025 — $1.24M ARR, crossed $1M",
    recipientCount: 16,
    recipients: avatars(["MV", "SG", "LR", "SK", "EG"]),
    openRate: 100,
    replies: 8,
    status: "sent",
    body:
      "We crossed $1M ARR on July 9. ARR closed July at $1.24M, up 14.8% MoM, with $160K of net new ARR — our best month of 2025. Cash sits at $13.76M, runway 22 months.\n\nHighlights: $1M ARR crossed; closed our first $50K+ ACV deal; team grew to 25 with three engineering hires shipping in week one.\n\nLowlights: customer support SLAs slipped to 78% (target 90%) for two weeks while we onboarded the new Support Lead; back to 92% by month-end.\n\nAsks: intros to founders who recently raised Series A in the $10-15M range — looking for process patterns. Hiring: VP Eng search opening in August.",
  },
  {
    id: "u-2025-06",
    month: "June 2025",
    monthShort: "Jun 25",
    date: "2025-07-04",
    subject: "June 2025 — H1 close, $1.08M ARR",
    recipientCount: 16,
    recipients: avatars(["SK", "MV", "EG", "LR", "SG"]),
    openRate: 88,
    replies: 4,
    status: "sent",
    body:
      "H1 closed at $1.08M ARR — we set a $1M H1 target in January and beat it by $80K. Net retention is 119%, gross retention 96%.\n\nHighlights: shipped the audit log feature that was a top-3 ask in customer interviews; launched our first paid newsletter sponsorship test (positive signal); promoted our first internal hire to a senior IC role.\n\nLowlights: outbound lift from the new SDR was slower than expected — ramping in 14 weeks vs 10-week plan.\n\nAsks: intros to seasoned RevOps consultants. Hiring: opening Customer Success Lead role.",
  },
  {
    id: "u-2025-05",
    month: "May 2025",
    monthShort: "May 25",
    date: "2025-06-04",
    subject: "May 2025 — $948K ARR, hiring momentum",
    recipientCount: 15,
    recipients: avatars(["LR", "EG", "SG", "MV", "SK"]),
    openRate: 93,
    replies: 6,
    status: "sent",
    body:
      "May ARR closed at $948K (+9.8% MoM). We made four hires this month — our biggest monthly hiring sprint to date — bringing the team to 22.\n\nHighlights: 4 hires shipped on time; signed our first marketplace integration partner; 30-day customer activation moved from 71% to 78%.\n\nLowlights: one engineering hire fell through at offer stage on comp — our band was below market. We have updated the band and the rest of the pipeline reacted positively.\n\nAsks: warm intros to design leaders ahead of the H2 designer search. Hiring: targeting two more engineers in June.",
  },
  {
    id: "u-2025-04",
    month: "April 2025",
    monthShort: "Apr 25",
    date: "2025-05-04",
    subject: "April 2025 — $864K ARR, first enterprise tier signed",
    recipientCount: 15,
    recipients: avatars(["SK", "SG", "MV", "LR", "EG"]),
    openRate: 87,
    replies: 5,
    status: "sent",
    body:
      "April closed at $864K ARR, +11.2% MoM. We signed our first enterprise-tier contract ($28K ACV) — a meaningful jump from our previous high of $14K ACV.\n\nHighlights: enterprise tier validated with the first signed customer; cohort retention at month 3 climbed 4 points; team hit a unanimous internal NPS score of 9 in the quarterly survey.\n\nLowlights: paid acquisition test underperformed — we will pause the channel and double down on outbound + content.\n\nAsks: feedback on our enterprise security questionnaire (sent privately). Hiring: opening senior engineer role.",
  },
];

export const HISTORY_SUMMARY = {
  total: HISTORY.length,
  sent: HISTORY.filter((h) => h.status === "sent").length,
  avgOpenRate: Math.round(
    HISTORY.filter((h) => h.status === "sent").reduce(
      (sum, h) => sum + h.openRate,
      0
    ) / HISTORY.filter((h) => h.status === "sent").length
  ),
  totalReplies: HISTORY.reduce((sum, h) => sum + h.replies, 0),
};
