import { DemoLeads } from "../demo-ui";

export default async function Page({ searchParams }: { searchParams: Promise<{ list?: string }> }) {
  const { list } = await searchParams;
  return <DemoLeads list={list} />;
}
