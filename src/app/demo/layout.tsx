import type { Metadata } from "next";
import { DemoShell } from "@/components/demo/demo-shell";

export const metadata: Metadata = {
  title: { default: "Portfolio demo", template: "%s · Dialwise demo" },
  description: "Explore the Dialwise cold-calling CRM using fictional sample records.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DemoShell>{children}</DemoShell>;
}
