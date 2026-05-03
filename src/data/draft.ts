export type Tone = "concise" | "detailed" | "punchy" | "vulnerable";
export type SectionKey = "highlights" | "lowlights" | "asks" | "hiring";

export const TONES: { key: Tone; label: string; hint: string }[] = [
  { key: "concise", label: "Concise", hint: "Short. Numbers first." },
  { key: "detailed", label: "Detailed", hint: "Narrative + context." },
  { key: "punchy", label: "Punchy", hint: "Founder voice. Sharp." },
  { key: "vulnerable", label: "Vulnerable", hint: "Honest about gaps." },
];

export const SECTIONS: { key: SectionKey; label: string }[] = [
  { key: "highlights", label: "Highlights" },
  { key: "lowlights", label: "Lowlights" },
  { key: "asks", label: "Asks" },
  { key: "hiring", label: "Hiring" },
];

type Variant = {
  opener: string;
  highlights: string[];
  lowlights: string[];
  asks: string[];
  hiring: string[];
  closer: string;
};

export const DRAFTS: Record<Tone, Variant> = {
  concise: {
    opener:
      "April was a step-change month. ARR crossed $2.98M, net new ARR hit $328K (a record), and runway extended to 29 months on the back of the closed Series A. Headcount stands at 31.",
    highlights: [
      "Series A closed: $14.0M led by Felicis, with Index and Conviction following on. Wires cleared April 22.",
      "First $1M ARR customer signed — multi-year, paid annually upfront. Doubles our largest contract.",
      "Pricing v2 shipped on April 3. Landing→signup conversion is up 23% in the two weeks since.",
      "SOC 2 Type II passed with zero findings, unlocking 4 enterprise deals stuck in security review.",
    ],
    lowlights: [
      "Burn ticked above plan in March before correcting in April; we were $42K over on AWS for a one-off backfill.",
      "We lost one mid-market account ($14K MRR) to a competitor on a procurement-led RFP we should have run harder.",
    ],
    asks: [
      "Warm intros to Series A-stage fintech CFOs — we are 4 conversations short of pattern-matching ICP.",
      "Anyone with a senior design recruiter recommendation; we have been searching since February.",
    ],
    hiring: [
      "Closed: VP Eng (Jana Park, ex-Stripe / Plaid) starting May 13. Strong fit on shipping cadence.",
      "Open: Founding Designer, Senior PMM, two Account Executives. Pipeline is healthy on AE roles.",
    ],
    closer:
      "Net: best month yet on every primary metric. Thanks for the support — back at it.",
  },
  detailed: {
    opener:
      "April was a defining month for Quill. We crossed $2.98M ARR with $328K of net new added — our highest single-month figure to date — and we closed our Series A on April 22 with $14.0M of new capital led by Felicis and joined by Index and Conviction. With the round in the bank, runway now sits at 29 months against a current net burn of $412K, and we head into Q2 with our deepest cash position since founding.",
    highlights: [
      "Series A: After a six-week process that opened in late February, we signed term sheets on April 9 and wired April 22. Felicis (Sundeep) is leading and joining the board; Index participated in their second round into us; Conviction came in on a strategic carve. The round was raised flat on momentum and reflects the kind of multi-stage conviction we wanted.",
      "First seven-figure customer: We signed a multi-year contract worth $1.04M ARR with a Linear-stage fintech (logo redacted in this draft). Annual prepay, three-year term, custom MSA with our standard limits. This doubles our previous largest contract and validates the enterprise motion.",
      "Pricing v2: We launched the usage-based pricing tier on April 3 alongside a refreshed pricing page. In the two weeks since, landing→signup conversion is up 23% and ACV on new self-serve customers is up 31%. We will hold this at v2 until June before further iteration.",
      "Compliance: SOC 2 Type II audit completed with zero exceptions across the six-month observation window. This directly unblocks four enterprise deals in security review — combined ARR exposure is roughly $480K.",
    ],
    lowlights: [
      "March burn was $42K above plan, driven by an AWS reservation backfill we should have anticipated when we doubled our test environment count. We have rebalanced reservations and April came in $8.8K below plan.",
      "We lost a $14K MRR mid-market account to a competitor on a procurement-led RFP. The deal fell on a Q1 RFP we treated as renewal-default; we now flag any account >$10K MRR for active retention motion 90 days pre-renewal.",
      "Outbound pipeline coverage softened to 2.6x in mid-April before recovering to 3.4x by month-end. We attribute the dip to the AE ramp gap; both new hires are now at quota productivity.",
    ],
    asks: [
      "Warm intros to CFOs at Series A-stage fintechs (15-50 FTE) running on QuickBooks or Xero — we are 4 conversations short of the pattern-match we want before locking ICP.",
      "Recommendations for a senior design recruiter; we have been on the founding designer hire since February and would value warm referrals into the agency network.",
      "If you have customer references in healthtech (any stage) we would love an intro for our second-half vertical expansion thesis.",
    ],
    hiring: [
      "Closed: VP Engineering — Jana Park, ex-Staff Engineer at Stripe and Plaid. Starts May 13. Strong system-design pedigree, a thoughtful operator on hiring bars.",
      "Open: Founding Designer (1.0% / SF or remote), Senior PMM (positioning + launches), two Account Executives (one mid-market, one enterprise). AE pipeline is healthy with offers out on both.",
      "Closing soon: We expect to land the design hire by mid-May and are actively second-rounding three candidates.",
    ],
    closer:
      "April was the inflection we have been pointing toward since November — Series A closed, ARR step-change, durable runway, a stronger team. We are heading into Q2 focused on the enterprise motion, the design hire, and shipping the audit log roadmap our top ten customers have asked for. Thanks for the continued support — please reach out if any of the asks above resonate.",
  },
  punchy: {
    opener:
      "April: $14M raised, $1M-ARR logo signed, 23% conversion lift, 29 months of runway. Best month we've ever had — by a lot.",
    highlights: [
      "Series A closed. $14.0M led by Felicis. Wires hit April 22. We are funded through 2027 at current burn.",
      "Signed our first seven-figure customer. $1.04M ARR. Three-year term. Paid up front. The motion works.",
      "Pricing v2 went live April 3. Landing→signup is up 23% in two weeks. ACV is up 31%. We are leaving it.",
      "SOC 2 Type II — clean. Zero findings. Four enterprise deals just cleared security review.",
    ],
    lowlights: [
      "March burn ran $42K hot on an AWS reservation we should have called. Fixed in April. Won't happen twice.",
      "Lost a $14K MRR account to a competitor on an RFP we did not show up for. New rule: $10K+ accounts get a retention motion 90 days out.",
    ],
    asks: [
      "Series A-stage fintech CFOs — intros, please. Four conversations short of locking ICP.",
      "Senior design recruiters — names. Founding designer search has run too long.",
    ],
    hiring: [
      "Jana Park is our new VP Eng. Ex-Stripe, ex-Plaid. She starts May 13 and we are excited.",
      "Open: founding designer, PMM, 2 AEs. Both AE offers are out. Designer is the one we need most.",
    ],
    closer:
      "We earned the round and we are not slowing down. Thanks for the air cover — keep it coming.",
  },
  vulnerable: {
    opener:
      "April finally gave us the breakout we kept saying was coming. The Series A closed at $14.0M after a process that, candidly, was harder than it looked from the outside — we walked away from two term sheets in March that didn't feel right, and there was a stretch where I wasn't sure we'd close on the timeline I'd promised this list. ARR ended at $2.98M, net new ARR was a record $328K, and runway is now 29 months. I want to be honest about how we got here and what's still cracked.",
    highlights: [
      "Series A closed: $14.0M with Felicis leading, Index and Conviction following. We chose Felicis because of how Sundeep showed up in the lows — not the highs — of the process.",
      "Our first $1M ARR customer signed. The deal cycle was 11 months. I almost killed it twice. Lesson: I do not have good calibration on enterprise deal cycles, and I should defer more to our head of sales on those calls.",
      "Pricing v2 shipped on April 3. Conversion is up 23%. This is the third pricing iteration we've shipped in twelve months — the first two we got wrong and I'm trying to learn what was different about this one.",
      "SOC 2 Type II passed with zero findings, but that is a credit to our compliance lead's six months of work, not a marker of overnight discipline.",
    ],
    lowlights: [
      "March burn ran $42K above plan because I didn't catch an AWS reservation expiry in our finance review. I should have. We have added the calendar gate now, but it took the miss to make me build the system.",
      "We lost a $14K MRR account on an RFP we were lazy about. I knew renewal was up; I assumed we would win. We did not. We have changed the process — but we should not have needed to.",
      "I'm noticing my own decision quality dropping when I haven't slept enough between board prep and customer travel. Working on it. Mentioning it because I'd rather you hear it from me.",
    ],
    asks: [
      "I would value intros to Series A-stage fintech CFOs. I want to test our ICP hypothesis with people who will tell me when I am wrong.",
      "If you know a great founding designer, I'd love the intro. We've been searching since February and I am starting to wonder if my bar is calibrated correctly.",
      "Honest feedback on these updates. If they read like spin, please tell me — I want this to be the document you actually look forward to.",
    ],
    hiring: [
      "Jana Park (ex-Stripe, ex-Plaid) joins as VP Engineering on May 13. She is the first leadership hire I genuinely worried I'd lose to a counter-offer.",
      "Open: founding designer, senior PMM, two AEs. Designer is the one keeping me up at night.",
    ],
    closer:
      "April was a great month. I want to keep that in perspective — we have had four 'best months ever' in the last twelve, and we still have plenty of things that aren't working. Thanks for the patience and the candor when I needed it most.",
  },
};

export const SUBJECT = "April 2026 — Series A closed, $2.98M ARR, runway extended";

export const RECIPIENTS = [
  { name: "Sundeep Kapur", firm: "Felicis Ventures", role: "Lead investor" },
  { name: "Mike Volpi", firm: "Index Ventures", role: "Board observer" },
  { name: "Sarah Guo", firm: "Conviction", role: "Investor" },
  { name: "Lenny Rachitsky", firm: "Lenny Capital", role: "Angel" },
  { name: "Naval Ravikant", firm: "AngelList", role: "Angel" },
  { name: "Elad Gil", firm: "Solo GP", role: "Angel" },
  { name: "Jenny Fielding", firm: "Everywhere VC", role: "Pre-seed lead" },
  { name: "Olivia Moore", firm: "a16z", role: "Friend of the firm" },
  { name: "Lachy Groom", firm: "Groom Ventures", role: "Series Seed" },
  { name: "Founders Fund team", firm: "Founders Fund", role: "Tracking" },
  { name: "Operator Collective", firm: "Op Collective", role: "Pre-seed" },
  { name: "Shaun Maguire", firm: "Sequoia", role: "Tracking" },
];
