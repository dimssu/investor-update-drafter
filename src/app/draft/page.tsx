"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wand2,
  Copy,
  Send,
  RefreshCw,
  Mail,
  Paperclip,
  Sparkles,
  Lock,
  Check,
  ChevronRight,
  X,
  Plus,
} from "lucide-react";
import { DRAFTS, TONES, SECTIONS, SUBJECT, RECIPIENTS, type Tone, type SectionKey } from "@/data/draft";

const RECIPIENT_PALETTE = [
  "from-amber-400 to-orange-600",
  "from-emerald-400 to-teal-600",
  "from-violet-400 to-fuchsia-600",
  "from-sky-400 to-blue-600",
  "from-rose-400 to-pink-600",
  "from-stone-400 to-stone-700",
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function DraftPage() {
  const [tone, setTone] = useState<Tone>("detailed");
  const [enabled, setEnabled] = useState<Record<SectionKey, boolean>>({
    highlights: true,
    lowlights: true,
    asks: true,
    hiring: true,
  });
  const [regenKey, setRegenKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [recipientsOpen, setRecipientsOpen] = useState(false);

  const variant = DRAFTS[tone];

  const fullText = useMemo(() => {
    const parts: string[] = [variant.opener];
    if (enabled.highlights)
      parts.push(
        "Highlights:\n" + variant.highlights.map((h) => "• " + h).join("\n")
      );
    if (enabled.lowlights)
      parts.push(
        "Lowlights:\n" + variant.lowlights.map((h) => "• " + h).join("\n")
      );
    if (enabled.asks)
      parts.push("Asks:\n" + variant.asks.map((h) => "• " + h).join("\n"));
    if (enabled.hiring)
      parts.push("Hiring:\n" + variant.hiring.map((h) => "• " + h).join("\n"));
    parts.push(variant.closer);
    return parts.join("\n\n");
  }, [variant, enabled]);

  function handleCopy() {
    navigator.clipboard.writeText(fullText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  function regen() {
    setRegenKey((k) => k + 1);
  }

  return (
    <div className="px-6 lg:px-10 py-7 max-w-[1320px] mx-auto">
      <div className="flex items-end justify-between mb-5">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-mute)]">
              Draft · April 2026
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">
              <Sparkles className="w-2.5 h-2.5" />
              AI · GPT-4o
            </span>
          </div>
          <h1 className="font-display text-[26px] leading-tight tracking-tight font-semibold">
            {SUBJECT}
          </h1>
          <p className="text-[12.5px] text-[var(--text-mute)] mt-1 flex items-center gap-2">
            <span>To 24 LPs · prepared by Aryan Singh</span>
            <span className="text-[var(--border)]">·</span>
            <span className="inline-flex items-center gap-1">
              <Lock className="w-3 h-3" /> end-to-end encrypted
            </span>
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={handleCopy}
            className="btn-ghost px-3 py-2 text-[12.5px] inline-flex items-center gap-1.5"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            onClick={() => setRecipientsOpen(true)}
            className="btn-accent px-3.5 py-2 text-[12.5px] inline-flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            Send to 24
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* Body */}
        <div className="card p-0 overflow-hidden">
          <div className="px-6 py-3 border-b border-[var(--border)] flex items-center gap-3 bg-[var(--bg)]/40">
            <Mail className="w-3.5 h-3.5 text-[var(--text-mute)]" />
            <div className="flex-1 text-[12px] text-[var(--text-mute)] truncate">
              <span className="text-[var(--text)] font-medium">Subject</span>{" "}
              <span className="ml-1">{SUBJECT}</span>
            </div>
            <span className="font-mono text-[10.5px] text-[var(--text-mute)]">
              ~ 4 min read
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={`${tone}-${regenKey}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="px-7 lg:px-10 py-7 lg:py-9 prose-quill"
            >
              <p className="text-[15px] leading-[1.65] text-[var(--text)] font-medium mb-1">
                Hi friends,
              </p>
              <p className="text-[14.5px] leading-[1.7] text-[var(--text)] mt-3">
                {variant.opener}
              </p>

              {enabled.highlights && (
                <Section title="Highlights" tone="emerald" delay={0.05}>
                  {variant.highlights.map((h, i) => (
                    <BulletItem key={i}>{h}</BulletItem>
                  ))}
                </Section>
              )}

              {enabled.lowlights && (
                <Section title="Lowlights" tone="rose" delay={0.1}>
                  {variant.lowlights.map((h, i) => (
                    <BulletItem key={i}>{h}</BulletItem>
                  ))}
                </Section>
              )}

              {enabled.asks && (
                <Section title="Asks" tone="amber" delay={0.15}>
                  {variant.asks.map((h, i) => (
                    <BulletItem key={i}>{h}</BulletItem>
                  ))}
                </Section>
              )}

              {enabled.hiring && (
                <Section title="Hiring" tone="violet" delay={0.2}>
                  {variant.hiring.map((h, i) => (
                    <BulletItem key={i}>{h}</BulletItem>
                  ))}
                </Section>
              )}

              <p className="text-[14.5px] leading-[1.7] text-[var(--text)] mt-7">
                {variant.closer}
              </p>

              <p className="text-[14.5px] leading-[1.7] text-[var(--text)] mt-5">
                Onward,
                <br />
                <span className="font-medium">Aryan</span>
                <br />
                <span className="text-[12.5px] text-[var(--text-mute)]">
                  Founder &amp; CEO · Quill Labs
                </span>
              </p>
            </motion.article>
          </AnimatePresence>

          <div className="px-7 lg:px-10 py-3 border-t border-[var(--border)] bg-[var(--bg)]/40 flex items-center gap-3">
            <Paperclip className="w-3.5 h-3.5 text-[var(--text-mute)]" />
            <span className="text-[11.5px] text-[var(--text-mute)]">
              2 attachments — financials-april-26.pdf · soc2-type2-report.pdf
            </span>
            <span className="ml-auto font-mono text-[10.5px] text-[var(--text-mute)]">
              v3 · auto-saved 12s ago
            </span>
          </div>
        </div>

        {/* Right rail */}
        <aside className="lg:sticky lg:top-16 self-start flex flex-col gap-4">
          <div className="card p-4">
            <div className="flex items-center gap-2 mb-3">
              <Wand2 className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span className="text-[11.5px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
                Tone
              </span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {TONES.map((t) => {
                const active = tone === t.key;
                return (
                  <button
                    key={t.key}
                    onClick={() => setTone(t.key)}
                    className={`relative text-left px-2.5 py-2 rounded-md border transition-all duration-200 ${
                      active
                        ? "border-amber-300 bg-amber-50 shadow-sm"
                        : "border-[var(--border)] hover:border-stone-300 bg-[var(--bg-elev)]"
                    }`}
                  >
                    <div className="text-[12.5px] font-medium leading-tight">
                      {t.label}
                    </div>
                    <div className="text-[10.5px] text-[var(--text-mute)] mt-0.5 leading-tight">
                      {t.hint}
                    </div>
                    {active && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              onClick={regen}
              className="btn-ghost w-full mt-3 px-3 py-2 text-[12.5px] inline-flex items-center justify-center gap-1.5 group"
            >
              <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
              Regenerate
              <span className="ml-auto font-mono text-[10px] text-[var(--text-mute)] border border-[var(--border)] rounded px-1 py-px">
                R
              </span>
            </button>
          </div>

          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11.5px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
                Sections
              </span>
              <span className="font-mono text-[10.5px] text-[var(--text-mute)]">
                {Object.values(enabled).filter(Boolean).length} / 4 on
              </span>
            </div>
            <div className="flex flex-col gap-1">
              {SECTIONS.map((s) => {
                const isOn = enabled[s.key];
                return (
                  <label
                    key={s.key}
                    className="flex items-center gap-2.5 px-2 py-2 rounded-md hover:bg-[var(--bg)] cursor-pointer transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setEnabled((e) => ({ ...e, [s.key]: !e[s.key] }))
                      }
                      className={`relative w-8 h-[18px] rounded-full transition-colors duration-200 ${
                        isOn ? "bg-[var(--accent)]" : "bg-stone-300"
                      }`}
                    >
                      <span
                        className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white shadow transition-transform duration-200 ${
                          isOn ? "translate-x-[14px]" : ""
                        }`}
                      />
                    </button>
                    <span className="text-[13px] flex-1">{s.label}</span>
                    <span className="font-mono text-[10.5px] text-[var(--text-mute)]">
                      {s.key === "highlights"
                        ? variant.highlights.length
                        : s.key === "lowlights"
                          ? variant.lowlights.length
                          : s.key === "asks"
                            ? variant.asks.length
                            : variant.hiring.length}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="card p-4">
            <div className="text-[11.5px] uppercase tracking-wider text-[var(--text-mute)] font-medium mb-2">
              Recipients
            </div>
            <div className="flex -space-x-1.5 mb-2.5">
              {RECIPIENTS.slice(0, 7).map((r, i) => (
                <div
                  key={r.name}
                  className={`w-7 h-7 rounded-full bg-gradient-to-br ${
                    RECIPIENT_PALETTE[i % RECIPIENT_PALETTE.length]
                  } ring-2 ring-[var(--bg-elev)] flex items-center justify-center text-[10px] font-semibold text-white`}
                  title={r.name}
                >
                  {initials(r.name)}
                </div>
              ))}
              <div className="w-7 h-7 rounded-full bg-stone-100 ring-2 ring-[var(--bg-elev)] flex items-center justify-center text-[10px] font-medium text-stone-700">
                +{RECIPIENTS.length - 7}
              </div>
            </div>
            <button
              onClick={() => setRecipientsOpen(true)}
              className="text-[12px] text-[var(--text-mute)] hover:text-[var(--text)] inline-flex items-center gap-1"
            >
              Manage list
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex flex-col gap-2 lg:hidden">
            <button
              onClick={handleCopy}
              className="btn-ghost px-3 py-2 text-[12.5px] inline-flex items-center justify-center gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              onClick={() => setRecipientsOpen(true)}
              className="btn-accent px-3.5 py-2 text-[12.5px] inline-flex items-center justify-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Send to 24
            </button>
          </div>
        </aside>
      </div>

      {/* Recipients side panel */}
      <AnimatePresence>
        {recipientsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/30 z-40"
              onClick={() => setRecipientsOpen(false)}
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[420px] bg-[var(--bg-elev)] border-l border-[var(--border)] z-50 overflow-y-auto"
            >
              <div className="px-5 pt-5 pb-3 border-b border-[var(--border)] flex items-center justify-between sticky top-0 bg-[var(--bg-elev)]">
                <div>
                  <h3 className="font-display text-[16px] font-semibold tracking-tight">
                    Send to {RECIPIENTS.length} recipients
                  </h3>
                  <p className="text-[11.5px] text-[var(--text-mute)] mt-0.5">
                    BCC by default · personalized first lines
                  </p>
                </div>
                <button
                  onClick={() => setRecipientsOpen(false)}
                  className="w-8 h-8 rounded-md hover:bg-[var(--bg)] flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ul className="px-5 py-3 flex flex-col gap-1">
                {RECIPIENTS.map((r, i) => (
                  <li
                    key={r.name}
                    className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[var(--bg)] transition-colors"
                  >
                    <div
                      className={`w-8 h-8 rounded-full bg-gradient-to-br ${
                        RECIPIENT_PALETTE[i % RECIPIENT_PALETTE.length]
                      } flex items-center justify-center text-[11px] font-semibold text-white`}
                    >
                      {initials(r.name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] font-medium leading-tight truncate">
                        {r.name}
                      </div>
                      <div className="text-[11.5px] text-[var(--text-mute)] truncate">
                        {r.firm} · {r.role}
                      </div>
                    </div>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </li>
                ))}
              </ul>
              <div className="px-5 py-3 border-t border-[var(--border)] sticky bottom-0 bg-[var(--bg-elev)]">
                <button className="btn-ghost w-full px-3 py-2 text-[12.5px] inline-flex items-center justify-center gap-1.5 mb-2">
                  <Plus className="w-3.5 h-3.5" />
                  Add recipient
                </button>
                <button className="btn-accent w-full px-3 py-2.5 text-[13px] inline-flex items-center justify-center gap-1.5">
                  <Send className="w-3.5 h-3.5" />
                  Send all 24 now
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Section({
  title,
  tone,
  children,
  delay = 0,
}: {
  title: string;
  tone: "emerald" | "rose" | "amber" | "violet";
  children: React.ReactNode;
  delay?: number;
}) {
  const dot = {
    emerald: "bg-emerald-500",
    rose: "bg-rose-500",
    amber: "bg-amber-500",
    violet: "bg-violet-500",
  }[tone];
  return (
    <motion.section
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay, ease: [0.4, 0, 0.2, 1] }}
      className="mt-6"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
        <h3 className="font-display text-[13px] font-semibold tracking-tight uppercase">
          {title}
        </h3>
      </div>
      <ul className="flex flex-col gap-2 pl-1">{children}</ul>
    </motion.section>
  );
}

function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5 text-[14.5px] leading-[1.6] text-[var(--text)]">
      <span className="text-[var(--text-mute)] mt-2 w-1 h-1 rounded-full bg-current shrink-0" />
      <span>{children}</span>
    </li>
  );
}
