"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PenLine,
  Send,
  Sparkles,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard, hint: "M" },
  { href: "/draft", label: "Draft", icon: PenLine, hint: "D" },
  { href: "/history", label: "Send history", icon: Send, hint: "H" },
];

const SECONDARY = [
  { label: "Investors", count: 24 },
  { label: "Templates", count: 6 },
  { label: "Integrations", count: 3 },
  { label: "Archived", count: 9 },
];

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      <aside className="hidden lg:flex flex-col w-[248px] border-r border-[var(--border)] bg-[var(--bg-elev)] sticky top-0 h-screen">
        <div className="px-5 pt-5 pb-4 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-stone-900" strokeWidth={2.5} />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-semibold tracking-tight">
              Updater
            </span>
            <span className="text-[11px] text-[var(--text-mute)]">
              Sequoia · Series A
            </span>
          </div>
          <ChevronDown className="ml-auto w-4 h-4 text-[var(--text-mute)]" />
        </div>

        <div className="px-3 pt-2">
          <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-[var(--bg)] border border-[var(--border)]">
            <Search className="w-3.5 h-3.5 text-[var(--text-mute)]" />
            <input
              placeholder="Search updates"
              className="bg-transparent text-[13px] outline-none flex-1 placeholder:text-[var(--text-mute)]"
            />
            <kbd className="font-mono text-[10px] text-[var(--text-mute)] border border-[var(--border)] rounded px-1 py-px">
              ⌘K
            </kbd>
          </div>
        </div>

        <nav className="px-3 pt-4 flex flex-col gap-0.5">
          <p className="px-2.5 pb-1 text-[10px] uppercase tracking-[0.08em] text-[var(--text-mute)] font-medium">
            Workspace
          </p>
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[13px] transition-colors duration-200 ${
                  active
                    ? "bg-[var(--bg)] text-[var(--text)] font-medium"
                    : "text-[var(--text-mute)] hover:bg-[var(--bg)] hover:text-[var(--text)]"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={active ? 2.4 : 2} />
                <span>{item.label}</span>
                <kbd className="ml-auto font-mono text-[10px] text-[var(--text-mute)] border border-[var(--border)] rounded px-1 py-px">
                  {item.hint}
                </kbd>
              </Link>
            );
          })}
        </nav>

        <nav className="px-3 pt-5 flex flex-col gap-0.5">
          <p className="px-2.5 pb-1 text-[10px] uppercase tracking-[0.08em] text-[var(--text-mute)] font-medium">
            Library
          </p>
          {SECONDARY.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[13px] text-[var(--text-mute)] hover:bg-[var(--bg)] hover:text-[var(--text)] transition-colors duration-200"
            >
              <span>{item.label}</span>
              <span className="ml-auto font-mono text-[11px] text-[var(--text-mute)]">
                {item.count}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-3 border-t border-[var(--border)]">
          <div className="card-tight p-3">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" />
              <span className="text-[11px] uppercase tracking-wider text-[var(--text-mute)] font-medium">
                Next send
              </span>
            </div>
            <p className="text-[13px] font-medium leading-tight">
              May 2026 update
            </p>
            <p className="text-[11px] text-[var(--text-mute)] mt-0.5">
              Drafts in 6 days · 24 LPs
            </p>
            <button className="btn-accent w-full mt-2.5 text-[12px] py-1.5">
              Draft now
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-12 border-b border-[var(--border)] bg-[var(--bg-elev)] flex items-center px-6 sticky top-0 z-30">
          <div className="flex items-center gap-2 text-[13px]">
            <span className="text-[var(--text-mute)]">Quill Labs, Inc.</span>
            <span className="text-[var(--border)]">/</span>
            <span className="font-medium">
              {pathname === "/"
                ? "Dashboard"
                : pathname === "/draft"
                ? "Draft update"
                : pathname === "/history"
                ? "Send history"
                : "Workspace"}
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="btn-ghost px-2.5 py-1 text-[12px] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Stripe synced 4m ago
            </button>
            <button className="w-8 h-8 rounded-md hover:bg-[var(--bg)] flex items-center justify-center text-[var(--text-mute)] transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-[12px] font-semibold text-stone-900">
              AS
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
