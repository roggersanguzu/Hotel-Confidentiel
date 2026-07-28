import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Bot, Cloud, Database, KeyRound, Languages, LockKeyhole, Settings2, ShieldCheck, Users } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import "./system.css";

export const metadata: Metadata = { title: "Platform Control" };

export default async function SystemPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "superadmin") redirect("/dashboard");
  let database = false;
  try { database = (await connectToDatabase()).connection.readyState === 1; } catch {}
  const services = [
    [Database, "MongoDB", database, "Operational data and analytics"],
    [Cloud, "Cloudinary", Boolean(process.env.CLOUDINARY_API_KEY), "Images, video and documents"],
    [Bot, "OpenRouter AI", Boolean(process.env.APP_ROUTER_API_KEY), "Guest concierge intelligence"],
    [LockKeyhole, "Secure sessions", Boolean(process.env.AUTH_SECRET), "Signed, HTTP-only authentication"],
  ] as const;
  return <main className="system-page"><header><Link href="/dashboard"><ArrowLeft /> Command centre</Link><Settings2 /><div><small>SUPERADMIN ONLY</small><h1>Platform control</h1><p>Security, integrations, access and system readiness.</p></div></header><section className="service-health"><div><small>PLATFORM HEALTH</small><h2>Connected services</h2></div><div className="service-grid">{services.map(([Icon, name, ready, copy]) => <article key={name}><Icon /><span><strong>{name}</strong><small>{copy}</small></span><b className={ready ? "ready" : "offline"}>{ready ? "Ready" : "Needs attention"}</b></article>)}</div></section><section className="control-grid"><Link href="/dashboard/users"><Users /><h3>Accounts & permissions</h3><p>Create internal accounts, suspend access and protect privileged roles.</p></Link><article><ShieldCheck /><h3>Security centre</h3><p>Session integrity, password hashing and role-based API enforcement are active.</p></article><article><Languages /><h3>Languages</h3><p>English, French, Spanish and Arabic with right-to-left presentation.</p></article><article><KeyRound /><h3>Environment vault</h3><p>Secrets remain server-side and excluded from source control.</p></article></section></main>;
}
