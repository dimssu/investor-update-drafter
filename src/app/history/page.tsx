"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  Mail,
  Reply,
  X,
  Send,
  CalendarClock,
  Download,
  ArrowUpRight,
  Check,
} from "lucide-react";
import {
  HISTORY,
  HISTORY_SUMMARY,
  type HistoryEntry,
  type UpdateStatus,
} from "@/data/history";

const STATUS_STYLE: Record<
  UpdateStatus,
  { bg: string; text: string; ring: string; label: string; dot: string }
> = {
  sent: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    ring: "ring-emerald-200/60",
    label: "Sent",
    dot: "bg-emerald-500",
  },
  draft: {
    bg: "bg-amber-50",
    text: "text-amber-800",
    ring: "ring-amber-200/60",
    label: "Draft",
    dot: "bg-amber-500",
  },
  scheduled: {
    bg: "bg-sky-50",
    text: "text-sky-700",
    ring: "ring-sky-200/60",
    label: "Scheduled",
    dot: "bg-sky-500",
  },
};

const FILTERS = ["All", "Sent", "Draft", "Scheduled", "High open", "Replies"];

export default function HistoryPage() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<HistoryEntry | null>(null);

  const filtered = useMemo(() => {
    return HISTORY.filter((h) => {
      if (filter === "Sent" && h.status !== "sent") return false;
      if (filter === "Draft" && h.status !== "draft") return false;
      if (filter === "Scheduled" && h.status !== "scheduled") return false;
      if (filter === "High open" && h.openRate < 95) return false;
      if (filter === "Replies" && h.replies < 5) return false;
      if (query) {
        const q = query.toLowerCase();
        return (
          h.subject.toLowerCase().includes(q) ||
          h.month.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [filter, query]);

  return (
    <div className="px-6 lg:px-10 py-7 max-w-[1320px] mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-mute)]">
              Send history
            </span>
            <span className="text-[var(--border)]">·</span>
            <span className="text-[11px] text-[var(--text-mute)]">
              Since Apr 2025
            </span>
          </div>
          <h1 className="font-display text-[26px] leading-tight tracking-tight font-semibold">
            {HISTORY_SUMMARY.total} updates · {HISTORY_SUMMARY.avgOpenRate}% avg open ·{" "}
            {HISTORY_SUMMARY.totalReplies} replies
          </h1>
          <p className="text-[12.5px] text-[var(--text-mute)] mt-1">
            Tracked across all SMTP and ESP delivery. Click any row to view the
            full sent text.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="btn-ghost px-3 py-2 text-[12.5px] inline-flex items-center gap-1.5">
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button className="btn-accent px-3 py-2 text-[12.5px] inline-flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5" />
            Schedule new
          </button>
        </div>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border)] rounded-xl overflow-hidden border border-[var(--border)] mb-6">
        {[
          { k: "Total updates", v: HISTORY_SUMMARY.total, sub: "12 monthly" },
          { k: "Sent", v: HISTORY_SUMMARY.sent, sub: "Apr 25 → Mar 26" },
          {
            k: "Avg open rate",
            v: `${HISTORY_SUMMARY.avgOpenRate}%`,
            sub: "Investor industry avg 42%",
          },
          {
            k: "Total replies",
            v: HISTORY_SUMMARY.totalReplies,
            sub: "across all sends",
          },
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
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-[12px] px-2.5 py-1.5 rounded-md border transition-all ${
                  active
                    ? "border-stone-300 bg-[var(--bg-elev)] shadow-sm font-medium"
                    : "border-transparent text-[var(--text-mute)] hover:bg-[var(--bg-elev)]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
        <div className="md:ml-auto flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-[var(--bg-elev)] border border-[var(--border)] w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-[var(--text-mute)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subject, month..."
            className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-[var(--text-mute)]"
          />
        </div>
        <button className="btn-ghost px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1.5">
          <Filter className="w-3.5 h-3.5" />
          More
        </button>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="grid grid-cols-[110px_1fr_180px_110px_90px_120px_24px] px-5 py-2.5 border-b border-[var(--border)] bg-[var(--bg)]/40 text-[10.5px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
          <span>Month</span>
          <span>Subject</span>
          <span>Recipients</span>
          <span className="text-right">Open rate</span>
          <span className="text-right">Replies</span>
          <span>Status</span>
          <span></span>
        </div>
        <div>
          {filtered.map((h, i) => {
            const s = STATUS_STYLE[h.status];
            return (
              <motion.button
                key={h.id}
                onClick={() => setOpen(h)}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.02 * i, duration: 0.25 }}
                className="w-full text-left grid grid-cols-[110px_1fr_180px_110px_90px_120px_24px] px-5 py-3 border-b last:border-b-0 border-[var(--border)] row-hover items-center"
              >
                <div className="flex flex-col">
                  <span className="text-[13px] font-medium">
                    {h.monthShort}
                  </span>
                  <span className="text-[10.5px] text-[var(--text-mute)] font-mono">
                    {new Date(h.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
                <div className="min-w-0 pr-4">
                  <div className="text-[13px] truncate">{h.subject}</div>
                  <div className="text-[11px] text-[var(--text-mute)] truncate mt-0.5">
                    {h.body.slice(0, 110)}…
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5">
                    {h.recipients.slice(0, 4).map((r, idx) => (
                      <div
                        key={idx}
                        className={`w-6 h-6 rounded-full bg-gradient-to-br ${r.color} ring-2 ring-[var(--bg-elev)] flex items-center justify-center text-[9px] font-semibold text-white`}
                      >
                        {r.initials}
                      </div>
                    ))}
                  </div>
                  <span className="text-[12px] text-[var(--text-mute)] font-mono">
                    {h.recipientCount}
                  </span>
                </div>
                <div className="text-right">
                  <OpenRateBar pct={h.openRate} />
                </div>
                <div className="text-right text-[13px] font-mono tabular-nums text-[var(--text-mute)]">
                  {h.status === "draft" ? "—" : h.replies}
                </div>
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-md ring-1 ring-inset ${s.bg} ${s.text} ${s.ring}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                    {s.label}
                  </span>
                </div>
                <div className="text-[var(--text-mute)]">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </motion.button>
            );
          })}
          {filtered.length === 0 && (
            <div className="px-5 py-12 text-center text-[13px] text-[var(--text-mute)]">
              No updates match those filters.
            </div>
          )}
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/30 z-40"
              onClick={() => setOpen(null)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[560px] bg-[var(--bg-elev)] border-l border-[var(--border)] z-50 overflow-y-auto"
            >
              <div className="px-6 pt-5 pb-3 border-b border-[var(--border)] sticky top-0 bg-[var(--bg-elev)] z-10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-mute)]">
                        {open.month}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 text-[10.5px] font-medium px-1.5 py-0.5 rounded-md ring-1 ring-inset ${STATUS_STYLE[open.status].bg} ${STATUS_STYLE[open.status].text} ${STATUS_STYLE[open.status].ring}`}
                      >
                        <span
                          className={`w-1 h-1 rounded-full ${STATUS_STYLE[open.status].dot}`}
                        />
                        {STATUS_STYLE[open.status].label}
                      </span>
                    </div>
                    <h2 className="font-display text-[18px] font-semibold tracking-tight leading-tight pr-4">
                      {open.subject}
                    </h2>
                  </div>
                  <button
                    onClick={() => setOpen(null)}
                    className="w-8 h-8 rounded-md hover:bg-[var(--bg)] flex items-center justify-center shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                  <Stat
                    icon={<Mail className="w-3 h-3" />}
                    label="Recipients"
                    value={String(open.recipientCount)}
                  />
                  <Stat
                    icon={<Check className="w-3 h-3" />}
                    label="Open rate"
                    value={`${open.openRate}%`}
                  />
                  <Stat
                    icon={<Reply className="w-3 h-3" />}
                    label="Replies"
                    value={open.status === "draft" ? "—" : String(open.replies)}
                  />
                </div>
              </div>
              <div className="px-6 py-5">
                <div className="text-[11px] uppercase tracking-wider text-[var(--text-mute)] font-medium mb-2 flex items-center gap-2">
                  <CalendarClock className="w-3 h-3" />
                  Sent {new Date(open.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
                <article className="text-[14px] leading-[1.7] text-[var(--text)] whitespace-pre-line">
                  {open.body}
                </article>

                <div className="mt-6 pt-5 border-t border-[var(--border)]">
                  <div className="text-[11px] uppercase tracking-wider text-[var(--text-mute)] font-medium mb-2">
                    Recipients
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {open.recipients.map((r, i) => (
                      <div
                        key={i}
                        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md border border-[var(--border)] bg-[var(--bg)]/40 text-[11.5px]"
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-[8px] font-semibold text-white`}
                        >
                          {r.initials}
                        </div>
                        {r.initials}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function OpenRateBar({ pct }: { pct: number }) {
  return (
    <div className="inline-flex items-center gap-2 justify-end w-full">
      <div className="w-14 h-1 rounded-full bg-stone-200 overflow-hidden">
        <div
          className="h-full bg-emerald-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="text-[12px] font-mono tabular-nums">{pct}%</span>
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="card-tight px-3 py-2">
      <div className="text-[10px] uppercase tracking-wider text-[var(--text-mute)] font-medium flex items-center gap-1">
        {icon}
        {label}
      </div>
      <div className="font-display text-[16px] font-semibold mt-0.5">
        {value}
      </div>
    </div>
  );
}
