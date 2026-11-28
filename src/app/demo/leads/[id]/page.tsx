import { DemoLeadDetail } from "../../demo-ui";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <DemoLeadDetail id={id} />;
}
