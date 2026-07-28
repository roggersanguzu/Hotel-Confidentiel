import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { UserManager } from "./user-manager";
import "../dashboard.css";
import "./users.css";

export default async function UsersPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role !== "superadmin") redirect("/dashboard");
  return <main className="users-page">
    <header><Link href="/dashboard"><ArrowLeft /> Dashboard</Link><Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={140} height={78} style={{ width: 140, height: "auto" }} /><div><small>SUPERADMIN CONTROL</small><h1>Accounts & access</h1><p>Create hotel team accounts, review guests, and suspend access securely.</p></div></header>
    <UserManager currentUserId={session.id} />
  </main>;
}
