"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  Inbox,
  FileSearch,
  FileCheck2,
  XCircle,
  CircleHelp,
  Search,
} from "lucide-react";
import type { ReactNode } from "react";
import { submissions } from "@/lib/mock-data";

const countByStatus = (statuses: string[]) =>
  submissions.filter((s) => statuses.includes(s.status)).length;

const nav = [
  {
    href: "/inbox",
    label: "Inbox",
    icon: Inbox,
    count: countByStatus(["processing", "ready", "needs_info"]),
  },
  {
    href: "/in-review",
    label: "In Review",
    icon: FileSearch,
    count: countByStatus(["in_review"]),
  },
  {
    href: "/quoted",
    label: "Quoted",
    icon: FileCheck2,
    count: countByStatus(["quoted"]),
  },
  {
    href: "/declined",
    label: "Declined",
    icon: XCircle,
    count: countByStatus(["declined"]),
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-56 flex-col border-r border-line bg-surface">
        {/* Logo */}
        <Link href="/inbox" className="flex items-center gap-2 px-5 py-5">
          <span className="font-sans text-xl font-semibold text-navy">
            Qlo
          </span>
          <span className="mt-1.5 size-2 rounded-full bg-brand" />
        </Link>

        {/* Nav */}
        <nav className="flex flex-1 flex-col gap-0.5 px-3">
          {nav.map(({ href, label, icon: Icon, count }) => {
            const active =
              pathname === href ||
              (href === "/inbox" && pathname.startsWith("/submission"));
            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium font-sans transition-colors",
                  active
                    ? "bg-brand-tint text-brand"
                    : "text-slate-600 hover:bg-surface-subtle hover:text-navy",
                )}
              >
                <Icon className="size-4" strokeWidth={2} />
                <span className="flex-1">{label}</span>
                <span
                  className={clsx(
                    "text-xs tabular",
                    active ? "text-brand" : "text-slate-400",
                  )}
                >
                  {count}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-line px-3 py-3">
          <Link
            href="/how-it-works"
            className={clsx(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium font-sans transition-colors",
              pathname === "/how-it-works"
                ? "bg-brand-tint text-brand"
                : "text-slate-600 hover:bg-surface-subtle hover:text-navy",
            )}
          >
            <CircleHelp className="size-4" strokeWidth={2} />
            How it works
          </Link>
          <p className="mt-3 px-3 text-[10px] leading-4 text-slate-400">
            Concept prototype — not affiliated with Qlo. Built by a candidate.
          </p>
        </div>
      </aside>

      {/* Main */}
      <div className="ml-56 flex flex-1 flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b border-line bg-surface/80 px-6 backdrop-blur">
          <div className="flex h-9 w-80 items-center gap-2 rounded-md border border-line bg-surface-subtle px-3">
            <Search className="size-4 text-slate-400" strokeWidth={2} />
            <span className="text-sm text-slate-400">
              Search submissions, brokers, insureds…
            </span>
          </div>
          <div className="flex-1" />
          <div className="flex size-8 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white">
            JD
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
