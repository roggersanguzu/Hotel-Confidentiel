import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, HeartHandshake } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ServicesClient } from "./services-client";
import "../guest.css";

export const metadata: Metadata = { title: "Guest Services" };

export default async function ServicesPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  return <main className="guest-feature"><header><Link href="/dashboard"><ArrowLeft /> Dashboard</Link><HeartHandshake /><div><small>AT YOUR SERVICE</small><h1>Guest requests</h1><p>Housekeeping, maintenance, transport and personal assistance in one conversation.</p></div></header><ServicesClient /></main>;
}
