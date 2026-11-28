import { Suspense } from "react";
import { DemoLeadDetail } from "../../demo-ui";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<main className="p-5 text-sm text-muted-foreground">Loading sample lead…</main>}>
      <LeadRecord params={params} />
    </Suspense>
  );
}

async function LeadRecord({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DemoLeadDetail id={id} />;
}
