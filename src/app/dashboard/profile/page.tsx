import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ProfileClient } from "./profile-client";
import "./profile.css";

export const metadata: Metadata = { title: "Profile & Security" };

export default async function ProfilePage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role === "superadmin") redirect("/dashboard/system");
  return <main className="profile-page"><header><Link href="/dashboard"><ArrowLeft /> Dashboard</Link><div className="profile-avatar">{session.name.slice(0,2).toUpperCase()}</div><div><small>{session.role === "guest" ? "GUEST ACCOUNT" : "TEAM ACCOUNT"}</small><h1>Personal profile</h1><p>Keep your contact information and account security up to date.</p></div><ShieldCheck /></header><ProfileClient /></main>;
}
