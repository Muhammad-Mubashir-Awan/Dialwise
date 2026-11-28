"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChartNoAxesColumn, Clock3, List, LockKeyhole, PhoneCall, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/demo", label: "Call queue", icon: PhoneCall },
  { href: "/demo/follow-ups", label: "Follow-ups", icon: Clock3 },
  { href: "/demo/leads", label: "Leads", icon: Users },
  { href: "/demo/lists", label: "Lists", icon: List },
  { href: "/demo/stats", label: "Stats", icon: ChartNoAxesColumn },
];

export function DemoShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-cols-1 bg-background md:grid-cols-[224px_minmax(0,1fr)]">
      <aside className="border-b bg-sidebar px-3 py-4 md:min-h-dvh md:border-r md:border-b-0">
        <Link href="/demo" className="mb-5 flex items-center gap-2.5 px-2 font-semibold tracking-tight">
          <span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground">
            <PhoneCall aria-hidden="true" className="size-3.5" />
          </span>
          Dialwise <span className="text-xs font-normal text-muted-foreground">demo</span>
        </Link>
        <nav aria-label="Demo navigation" className="flex gap-1 overflow-x-auto md:flex-col">
          <Suspense fallback={<DemoNavLinks pathname={null} />}>
            <CurrentDemoNavLinks />
          </Suspense>
        </nav>
        <div className="mt-6 hidden rounded-lg border bg-card p-3 text-xs text-muted-foreground md:block">
          <p className="mb-1 flex items-center gap-1.5 font-medium text-foreground">
            <LockKeyhole aria-hidden="true" className="size-3.5" /> View-only demo
          </p>
          Fictional sample data. Changes are disabled.
        </div>
      </aside>
      <div className="flex min-w-0 flex-col">
        <header className="flex min-h-13 items-center justify-between gap-3 border-b bg-background px-4 md:px-6">
          <p className="text-xs text-muted-foreground">
            Portfolio preview <span className="px-1.5">·</span> Sample workspace
          </p>
          <Link href="/login" className="flex items-center gap-1.5 text-xs font-medium text-primary hover:underline">
            <ArrowLeft aria-hidden="true" className="size-3.5" /> Owner sign in
          </Link>
        </header>
        {children}
        <footer className="border-t px-5 py-3 text-center text-[11px] text-muted-foreground">
          Demo workspace · fictional contacts and activity · read only
        </footer>
      </div>
    </div>
  );
}

function CurrentDemoNavLinks() {
  return <DemoNavLinks pathname={usePathname()} />;
}

function DemoNavLinks({ pathname }: { pathname: string | null }) {
  return links.map(({ href, label, icon: Icon }) => {
    const active =
      pathname !== null &&
      (href === "/demo" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex h-9 shrink-0 items-center gap-2.5 rounded-md px-2 text-[13px] font-medium text-muted-foreground hover:bg-secondary hover:text-foreground",
          active && "bg-accent text-accent-foreground",
        )}
      >
        <Icon aria-hidden="true" className="size-4" /> {label}
      </Link>
    );
  });
}
