import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { RoomManager } from "./room-manager";
import "./rooms-admin.css";

export const metadata: Metadata = { title: "Room Inventory" };

export default async function RoomManagementPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role === "guest") redirect("/dashboard");
  return <main className="room-admin">
    <header>
      <Link href="/dashboard"><ArrowLeft /> Dashboard</Link>
      <Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={140} height={78} style={{ width: 140, height: "auto" }} />
      <div><small>ROOMS & REVENUE</small><h1>Inventory studio</h1><p>Control sellable units, live operational status, approved media and spatial experiences.</p></div>
    </header>
    <RoomManager superadmin={session.role === "superadmin"} />
  </main>;
}
