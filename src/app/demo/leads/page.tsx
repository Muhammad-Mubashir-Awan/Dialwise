import { Suspense } from "react";
import { DemoLeads } from "../demo-ui";

export default function Page({ searchParams }: { searchParams: Promise<{ list?: string }> }) {
  return (
    <Suspense fallback={<DemoLeads />}>
      <FilteredLeads searchParams={searchParams} />
    </Suspense>
  );
}

async function FilteredLeads({ searchParams }: { searchParams: Promise<{ list?: string }> }) {
  const { list } = await searchParams;
  return <DemoLeads list={list} />;
}
