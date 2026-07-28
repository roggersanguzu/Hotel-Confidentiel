import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Sparkles } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { PreferenceForm } from "./preference-form";
import "../../operations/[module]/operations.css";
import "../guest.css";

export const metadata: Metadata = { title: "Stay Preferences" };

export default async function PreferencesPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "guest") redirect("/dashboard");
  return <main className="guest-feature"><header><Link href="/dashboard"><ArrowLeft /> Dashboard</Link><Sparkles /><div><small>PERSONALISED HOSPITALITY</small><h1>Stay preferences</h1><p>Tell us how to make your room and arrival feel unmistakably yours.</p></div></header><PreferenceForm /></main>;
}
