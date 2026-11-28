import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCheck, CirclePlay, PhoneCall, ShieldCheck, Users } from "lucide-react";
import { DEMO_LEADS, DEMO_LISTS, DEMO_WEEK } from "@/lib/demo-data";
import { PageBody, PageHeader } from "@/components/page-header";

function Status({ children, tone = "neutral" }: { children: React.ReactNode; tone?: string }) {
  const styles: Record<string, string> = {
    neutral: "bg-neutral-soft text-neutral",
    ok: "bg-ok-soft text-ok",
    warn: "bg-warn-soft text-warn",
    info: "bg-info-soft text-info",
    accent: "bg-accent text-accent-foreground",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-1 text-[11px] font-medium ${styles[tone] ?? styles.neutral}`}
    >
      {children}
    </span>
  );
}

function Panel({ title, href, children }: { title: string; href?: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-lg border bg-card">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="text-sm font-semibold">{title}</h2>
        {href && (
          <Link href={href} className="flex items-center gap-1 text-xs text-primary hover:underline">
            View all <ArrowRight className="size-3" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function Table({ rows }: { rows: readonly (typeof DEMO_LEADS)[number][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="text-left text-[11px] text-muted-foreground [&>th]:border-b [&>th]:px-3 [&>th]:py-2.5">
            <th>Lead</th>
            <th>List</th>
            <th>Status</th>
            <th>Last activity</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((lead) => (
            <tr key={lead.id} className="border-b last:border-0 hover:bg-muted/50">
              <td className="px-3 py-2.5">
                <Link href={`/demo/leads/${lead.id}`} className="font-medium hover:text-primary hover:underline">
                  {lead.name}
                </Link>
                <span className="block text-xs text-muted-foreground">{lead.company}</span>
              </td>
              <td className="px-3 py-2.5 text-xs text-muted-foreground">{lead.list}</td>
              <td className="px-3 py-2.5">
                <Status tone={lead.tone}>{lead.status}</Status>
              </td>
              <td className="px-3 py-2.5 text-xs text-muted-foreground">{lead.lastCall}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Heading({ title, description }: { title: string; description: string }) {
  return (
    <PageHeader title={title}>
      <span className="text-xs text-muted-foreground">{description}</span>
    </PageHeader>
  );
}

export function DemoQueue() {
  const lead = DEMO_LEADS[0];
  const metrics = [
    { label: "Ready now", value: "12", icon: PhoneCall },
    { label: "Follow-ups", value: "5", icon: CalendarClock },
    { label: "Calls today", value: "8", icon: CheckCheck },
    { label: "Active leads", value: "70", icon: Users },
  ];
  return (
    <>
      <Heading title="Call queue" description="A focused workspace for your next conversation" />
      <PageBody>
        <div className="mx-auto grid max-w-285 gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-xs text-muted-foreground">NEXT UP · DESIGN AGENCIES</p>
                <h2 className="mt-1 text-sm font-medium">A warm conversation, ready for follow-up</h2>
              </div>
              <Status tone="ok">Within local call hours</Status>
            </div>
            <section className="rounded-lg border bg-card p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {lead.role} · {lead.industry}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight">{lead.name}</h3>
                  <p className="mt-1 text-muted-foreground">
                    {lead.company} · {lead.city}
                  </p>
                </div>
                <Status tone="ok">Interested</Status>
              </div>
              <div className="my-6 grid gap-3 border-y py-4 text-sm sm:grid-cols-2">
                <div>
                  <span className="block text-xs text-muted-foreground">Phone</span>
                  {lead.phone}
                </div>
                <div>
                  <span className="block text-xs text-muted-foreground">Local time</span>09:42 · Europe/London
                </div>
                <div>
                  <span className="block text-xs text-muted-foreground">Email</span>
                  {lead.email}
                </div>
                <div>
                  <span className="block text-xs text-muted-foreground">Website</span>
                  {lead.website}
                </div>
              </div>
              <div className="rounded-md bg-muted/70 p-3 text-sm">
                <p className="mb-1 text-xs font-medium text-muted-foreground">LEAD NOTE</p>
                {lead.note}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs text-muted-foreground">Outcome shortcuts</span>
                {["No answer · 1", "Interested · 5", "Callback · 4"].map((x) => (
                  <span key={x} className="rounded-md border px-2.5 py-1.5 text-xs text-muted-foreground">
                    {x}
                  </span>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck className="size-3.5 text-ok" /> Read-only preview. Call logging is disabled.
              </p>
            </section>
            <Panel title="Recent calls" href={`/demo/leads/${lead.id}`}>
              <div className="divide-y">
                {lead.calls.map((call) => (
                  <div key={call.date} className="flex flex-wrap justify-between gap-2 px-4 py-3 text-sm">
                    <div>
                      <p className="font-medium">{call.outcome}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{call.note}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{call.date}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
          <aside className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {metrics.map(({ label, value, icon: Icon }) => (
                <div key={label} className="rounded-lg border bg-card p-3">
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Icon aria-hidden="true" className="size-3.5" />
                    {label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold tabular-nums">{value}</p>
                </div>
              ))}
            </div>
            <Panel title="Up next" href="/demo/follow-ups">
              <div className="divide-y">
                {DEMO_LEADS.slice(1, 4).map((item) => (
                  <Link key={item.id} href={`/demo/leads/${item.id}`} className="block px-4 py-3 hover:bg-muted/50">
                    <p className="text-sm font-medium">{item.name}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.company} · {item.followUp}
                    </p>
                  </Link>
                ))}
              </div>
            </Panel>
            <Panel title="This week" href="/demo/stats">
              <div className="grid grid-cols-7 items-end gap-2 px-4 pt-5 pb-3">
                {DEMO_WEEK.map((day) => (
                  <div key={day.day} className="text-center">
                    <div className="mx-auto flex h-24 w-full items-end justify-center">
                      <div
                        className="w-4/5 rounded-t bg-chart-1"
                        style={{ height: `${day.calls * 2.3}px` }}
                        title={`${day.calls} calls`}
                      />
                    </div>
                    <span className="mt-1 block text-[10px] text-muted-foreground">{day.day}</span>
                  </div>
                ))}
              </div>
              <p className="px-4 pb-3 text-xs text-muted-foreground">156 calls logged · 66 conversations</p>
            </Panel>
          </aside>
        </div>
      </PageBody>
    </>
  );
}

export function DemoLeads({ list }: { list?: string }) {
  const rows = list ? DEMO_LEADS.filter((lead) => lead.list === list) : DEMO_LEADS;
  return (
    <>
      <Heading title="Leads" description={`${rows.length} sample contacts${list ? ` · ${list}` : " · all lists"}`} />
      <PageBody>
        <div className="mb-3 flex flex-wrap gap-2">
          {["Search leads…", "All lists", "Any status", "All tags"].map((x) => (
            <span key={x} className="rounded-md border bg-card px-3 py-2 text-xs text-muted-foreground">
              {x}
            </span>
          ))}
          <span className="ml-auto rounded-md border px-3 py-2 text-xs text-muted-foreground">Add lead · disabled</span>
        </div>
        <div className="max-w-285 overflow-hidden rounded-lg border bg-card">
          <Table rows={rows} />
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Showing {rows.length} sample contacts from a fictional 70-lead workspace.
        </p>
      </PageBody>
    </>
  );
}

export function DemoLeadDetail({ id }: { id: string }) {
  const lead = DEMO_LEADS.find((item) => item.id === id);
  if (!lead)
    return (
      <>
        <Heading title="Lead not found" description="This sample record is unavailable" />
        <PageBody>
          <Link href="/demo/leads" className="text-sm text-primary hover:underline">
            Back to leads
          </Link>
        </PageBody>
      </>
    );
  return (
    <>
      <Heading title="Lead details" description="Sample record · edits are disabled" />
      <PageBody>
        <div className="max-w-215 space-y-4">
          <Link href="/demo/leads" className="text-xs text-primary hover:underline">
            ← All leads
          </Link>
          <section className="rounded-lg border bg-card p-5">
            <div className="flex flex-wrap justify-between gap-3">
              <div>
                <p className="text-xs text-muted-foreground">
                  {lead.role} · {lead.industry}
                </p>
                <h2 className="mt-1 text-2xl font-semibold">{lead.name}</h2>
                <p className="text-muted-foreground">
                  {lead.company} · {lead.city}
                </p>
              </div>
              <Status tone={lead.tone}>{lead.status}</Status>
            </div>
            <div className="my-5 grid gap-4 border-y py-4 text-sm sm:grid-cols-2">
              {[
                ["Phone", lead.phone],
                ["Email", lead.email],
                ["Website", lead.website],
                ["List", lead.list],
                ["Time zone", lead.timezone],
                ["Next follow-up", lead.followUp],
              ].map(([label, value]) => (
                <div key={label}>
                  <span className="block text-xs text-muted-foreground">{label}</span>
                  {value}
                </div>
              ))}
            </div>
            <p className="rounded-md bg-muted/70 p-3 text-sm">{lead.note}</p>
            <p className="mt-4 text-xs text-muted-foreground">Tags: {lead.tags.join(" · ")}</p>
          </section>
          <Panel title={`Call history · ${lead.calls.length}`}>
            <div className="divide-y">
              {lead.calls.length ? (
                lead.calls.map((call) => (
                  <div key={call.date} className="flex flex-wrap justify-between gap-2 p-4">
                    <div>
                      <Status tone="info">{call.outcome}</Status>
                      <p className="mt-2 text-sm">{call.note}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{call.date}</span>
                  </div>
                ))
              ) : (
                <p className="p-5 text-sm text-muted-foreground">
                  No calls yet. This fictional lead is ready for an introduction.
                </p>
              )}
            </div>
          </Panel>
        </div>
      </PageBody>
    </>
  );
}

export function DemoFollowUps() {
  const items = DEMO_LEADS.filter((lead) => lead.followUp !== "—");
  return (
    <>
      <Heading title="Follow-ups" description="Stay on top of the next conversation" />
      <PageBody>
        <div className="max-w-250 space-y-5">
          {[
            ["Overdue", items.slice(0, 1)],
            ["Due today", items.slice(1, 2)],
            ["Next 7 days", items.slice(2)],
          ].map(([heading, rows]) => (
            <section key={String(heading)}>
              <h2 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {String(heading)} · {(rows as typeof items).length}
              </h2>
              <div className="overflow-hidden rounded-lg border bg-card">
                {(rows as typeof items).map((lead) => (
                  <Link
                    key={lead.id}
                    href={`/demo/leads/${lead.id}`}
                    className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 last:border-0 hover:bg-muted/50"
                  >
                    <div>
                      <p className="text-sm font-medium">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {lead.company} · {lead.note}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Status tone={lead.tone}>{lead.status}</Status>
                      <span className="text-xs text-muted-foreground">{lead.followUp}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </PageBody>
    </>
  );
}

export function DemoLists() {
  return (
    <>
      <Heading title="Lists" description="Campaigns grouped by audience" />
      <PageBody>
        <div className="max-w-250 overflow-x-auto rounded-lg border bg-card">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-right text-[11px] text-muted-foreground [&>th]:border-b [&>th]:px-3 [&>th]:py-2.5">
                <th className="text-left">List</th>
                <th>Ready now</th>
                <th>Leads</th>
                <th>Calls</th>
                <th>Conversations</th>
                <th>Interested</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_LISTS.map((list) => (
                <tr key={list.name} className="border-b text-right last:border-0">
                  <td className="px-3 py-3 text-left">
                    <Link
                      href={`/demo/leads?list=${encodeURIComponent(list.name)}`}
                      className="font-medium hover:text-primary hover:underline"
                    >
                      {list.name}
                    </Link>
                  </td>
                  <td className="px-3 py-3 font-mono">{list.ready}</td>
                  <td className="px-3 py-3 font-mono">{list.leads}</td>
                  <td className="px-3 py-3 font-mono">{list.calls}</td>
                  <td className="px-3 py-3 font-mono">{Math.round((list.conversations / list.calls) * 100)}%</td>
                  <td className="px-3 py-3 font-mono">{list.won}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Import, export, create, rename, and delete actions are disabled in the public demo.
        </p>
      </PageBody>
    </>
  );
}

export function DemoStats() {
  const total = DEMO_WEEK.reduce((sum, d) => sum + d.calls, 0);
  const connects = DEMO_WEEK.reduce((sum, d) => sum + d.conversations, 0);
  return (
    <>
      <Heading title="Stats" description="A quick view of calling activity and outcomes" />
      <PageBody>
        <div className="max-w-285 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Status tone="accent">Last 7 days</Status>
            <span className="rounded-full border px-2 py-1 text-[11px] text-muted-foreground">Last 30 days</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {[
              ["Calls", String(total), "+12% vs previous week"],
              ["Conversations", String(connects), `${Math.round((connects / total) * 100)}% connect rate`],
              ["Interested", "15", "9.6% of calls"],
              ["Meetings booked", "8", "+2 vs previous week"],
            ].map(([label, value, note]) => (
              <div key={label} className="rounded-lg border bg-card px-4 py-3">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
                <p className="mt-1 text-xs text-ok">{note}</p>
              </div>
            ))}
          </div>
          <Panel title="Calls per day">
            <div className="grid grid-cols-7 gap-3 px-5 pt-5 pb-3">
              {DEMO_WEEK.map((day) => (
                <div key={day.day} className="text-center">
                  <div className="flex h-44 items-end justify-center border-b">
                    <div
                      className="w-2/3 rounded-t bg-chart-1"
                      style={{ height: `${(day.calls / 35) * 100}%` }}
                      title={`${day.calls} calls, ${day.conversations} conversations`}
                    />
                  </div>
                  <p className="mt-2 text-xs font-medium">{day.day}</p>
                  <p className="text-[10px] text-muted-foreground">{day.calls} calls</p>
                </div>
              ))}
            </div>
            <p className="px-5 pb-4 text-[11px] text-muted-foreground">
              Each bar shows calls logged; conversation counts are shown in the tooltip.
            </p>
          </Panel>
          <Panel title="By list">
            <div className="divide-y">
              {DEMO_LISTS.map((list) => (
                <div key={list.name} className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm">
                  <span>{list.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {list.calls} calls · {Math.round((list.conversations / list.calls) * 100)}% conversations ·{" "}
                    {list.won} interested
                  </span>
                </div>
              ))}
            </div>
          </Panel>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CirclePlay className="size-3.5" /> All figures use fictional sample activity.
          </p>
        </div>
      </PageBody>
    </>
  );
}
