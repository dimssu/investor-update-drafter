"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Trophy,
  Rocket,
  Users,
  Shield,
  Zap,
  Heart,
  Flag,
  Wand2,
  CheckCircle2,
  Clock,
} from "lucide-react";
import Sparkline from "@/components/Sparkline";
import { METRICS, MILESTONES, HEADER_STATS } from "@/data/metrics";

const ICONS = {
  trophy: Trophy,
  rocket: Rocket,
  users: Users,
  shield: Shield,
  zap: Zap,
  heart: Heart,
  flag: Flag,
};

const ACCENT_BG: Record<string, string> = {
  amber: "bg-amber-50 text-amber-700 ring-amber-200/70",
  violet: "bg-violet-50 text-violet-700 ring-violet-200/70",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-200/70",
  blue: "bg-blue-50 text-blue-700 ring-blue-200/70",
  rose: "bg-rose-50 text-rose-700 ring-rose-200/70",
  slate: "bg-stone-100 text-stone-700 ring-stone-200/70",
};

const PROGRESS = [
  { label: "April metrics synced", done: true },
  { label: "Pricing v2 cohorts pulled", done: true },
  { label: "SOC 2 report attached", done: true },
  { label: "Hiring update", done: false },
  { label: "LP intros pipeline", done: false },
];

export default function DashboardPage() {
  return (
    <div className="px-6 lg:px-10 py-7 max-w-[1320px] mx-auto">
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="flex flex-col lg:flex-row gap-6 mb-8"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-mute)]">
              May 04, 2026
            </span>
            <span className="text-[var(--border)]">·</span>
            <span className="text-[12px] text-[var(--text-mute)]">
              Cycle 17 of 24
            </span>
          </div>
          <h1 className="font-display text-[34px] leading-[1.1] tracking-tight font-semibold mb-2">
            April was the inflection.
          </h1>
          <p className="text-[15px] text-[var(--text-mute)] max-w-[560px] leading-relaxed">
            ARR crossed $2.98M, the Series A closed at $14.0M, and runway
            extended to 29 months. Six days until your May update goes out —
            the draft is one click away.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-5">
            <Link
              href="/draft"
              className="btn-accent inline-flex items-center gap-2 px-4 py-2.5 text-[14px]"
            >
              <Wand2 className="w-4 h-4" />
              Draft this month&apos;s update
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/history"
              className="btn-ghost inline-flex items-center gap-2 px-3.5 py-2.5 text-[13px]"
            >
              View send history
            </Link>
            <div className="hidden md:flex items-center gap-1.5 ml-2 text-[12px] text-[var(--text-mute)]">
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
              Auto-drafts on the 1st of each month
            </div>
          </div>
        </div>

        <div className="lg:w-[340px] card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--text-mute)] font-medium">
              May draft progress
            </span>
            <span className="font-mono text-[11px] text-[var(--text-mute)]">
              3 / 5
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-[var(--bg)] overflow-hidden mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "60%" }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="h-full bg-[var(--accent)]"
            />
          </div>
          <ul className="flex flex-col gap-1.5">
            {PROGRESS.map((p) => (
              <li
                key={p.label}
                className="flex items-center gap-2 text-[12.5px]"
              >
                {p.done ? (
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-emerald-600"
                    strokeWidth={2.4}
                  />
                ) : (
                  <Clock className="w-3.5 h-3.5 text-stone-400" />
                )}
                <span
                  className={
                    p.done ? "text-[var(--text)]" : "text-[var(--text-mute)]"
                  }
                >
                  {p.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border)] rounded-xl overflow-hidden border border-[var(--border)] mb-8"
      >
        {[
          { k: "ARR", v: HEADER_STATS.arr, sub: "+12.4% MoM" },
          { k: "Customers", v: HEADER_STATS.customers, sub: "+11 this month" },
          { k: "Net retention", v: HEADER_STATS.netRetention, sub: "TTM" },
          { k: "Total raised", v: HEADER_STATS.totalRaised, sub: "Seed + A" },
        ].map((s) => (
          <div key={s.k} className="bg-[var(--bg-elev)] px-5 py-4">
            <div className="text-[11px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
              {s.k}
            </div>
            <div className="font-display text-[22px] font-semibold mt-0.5">
              {s.v}
            </div>
            <div className="text-[11px] text-[var(--text-mute)] mt-0.5">
              {s.sub}
            </div>
          </div>
        ))}
      </motion.div>

      <section className="mb-10">
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="font-display text-[18px] font-semibold tracking-tight">
              Top-line metrics
            </h2>
            <p className="text-[12.5px] text-[var(--text-mute)] mt-0.5">
              Rolling 12 months · Synced from Stripe, Mercury, and Rippling.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-1.5 text-[11.5px] text-[var(--text-mute)]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
            Live · last sync 4m ago
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {METRICS.map((m, i) => {
            const positive = m.trend === "up";
            const isInverse = m.key === "burn" || m.key === "cash";
            const goodDirection = isInverse ? !positive : positive;
            return (
              <motion.div
                key={m.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.06 * i,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="card p-5 hover:border-stone-300 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11.5px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
                    {m.label}
                  </span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-[11px] font-medium px-1.5 py-0.5 rounded-md ${
                      goodDirection
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-rose-50 text-rose-700"
                    }`}
                  >
                    {positive ? (
                      <ArrowUpRight className="w-3 h-3" strokeWidth={2.5} />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" strokeWidth={2.5} />
                    )}
                    {Math.abs(m.delta).toFixed(1)}%
                  </span>
                </div>

                <div className="mt-2 flex items-end justify-between gap-3">
                  <div className="flex flex-col">
                    <span className="font-display text-[28px] font-semibold tracking-tight leading-none">
                      {m.value}
                    </span>
                    <span className="text-[11.5px] text-[var(--text-mute)] mt-1.5">
                      {m.deltaLabel}
                    </span>
                  </div>
                  <Sparkline
                    values={m.series}
                    trend={goodDirection ? "up" : "down"}
                    width={120}
                    height={40}
                  />
                </div>

                <p className="text-[11.5px] text-[var(--text-mute)] mt-3 leading-relaxed border-t border-[var(--border)] pt-2.5">
                  {m.hint}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="font-display text-[18px] font-semibold tracking-tight">
              Month-over-month milestones
            </h2>
            <p className="text-[12.5px] text-[var(--text-mute)] mt-0.5">
              Auto-extracted from Linear, Notion, and your CRM.
            </p>
          </div>
          <button className="btn-ghost text-[12px] px-2.5 py-1.5">
            Add milestone
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {MILESTONES.map((m, i) => {
            const Icon = ICONS[m.icon];
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i, duration: 0.35 }}
                className="card p-4 hover:-translate-y-0.5 transition-transform"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ring-1 ring-inset ${ACCENT_BG[m.accent]}`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10.5px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
                        {m.category}
                      </span>
                      <span className="text-[var(--border)]">·</span>
                      <span className="text-[10.5px] text-[var(--text-mute)]">
                        {m.when}
                      </span>
                    </div>
                    <h3 className="text-[13.5px] font-medium leading-snug">
                      {m.title}
                    </h3>
                    <p className="text-[12px] text-[var(--text-mute)] mt-1 leading-snug">
                      {m.detail}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * MILESTONES.length, duration: 0.35 }}
            className="relative overflow-hidden rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-50 via-amber-50 to-orange-100 p-4"
          >
            <div className="absolute inset-0 dot-grid opacity-40" />
            <div className="relative">
              <div className="w-9 h-9 rounded-lg bg-[var(--accent)] flex items-center justify-center mb-3">
                <Wand2 className="w-4 h-4 text-stone-900" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-[15px] font-semibold tracking-tight">
                Draft May 2026 in 6s
              </h3>
              <p className="text-[12px] text-stone-700 mt-1 leading-snug">
                We&apos;ll pull metrics, milestones, and your latest hires
                into a four-paragraph update.
              </p>
              <Link
                href="/draft"
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-stone-900 hover:gap-2 transition-all"
              >
                Open draft
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
