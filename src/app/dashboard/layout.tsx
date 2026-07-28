import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { DashboardNavigation } from "@/components/DashboardNavigation";
import "./shell.css";
import "./responsive.css";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | Hotel Le' Confidentiel" },
  robots: { index: false, follow: false, noarchive: true, nosnippet: true },
};

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login");
  return <div className="dashboard-shell">
    <DashboardNavigation user={session} />
    {children}
  </div>;
}
