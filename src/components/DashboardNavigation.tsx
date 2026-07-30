"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  BarChart3, BedDouble, CalendarCheck, ClipboardCheck, Compass, ConciergeBell, CreditCard,
  HeartHandshake, Home, Menu, MessageSquareText, Settings2, Sparkles,
  Truck, UserCog, UserRound, Users, Utensils, Wrench, X,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { LogoutButton } from "@/components/LogoutButton";

type NavItem = [typeof Home, string, string];
const common: NavItem[] = [
  [Home, "Command centre", "/dashboard"],
  [CalendarCheck, "Reservations", "/dashboard/operations/reservations"],
  [ClipboardCheck, "Digital check-in", "/dashboard/operations/check-ins"],
  [Utensils, "Dining", "/dashboard/operations/orders"],
  [CreditCard, "Payments", "/dashboard/operations/payments"],
  [ConciergeBell, "AI concierge", "/dashboard/operations/concierge"],
];
const team: NavItem[] = [
  [BarChart3, "Executive analytics", "/dashboard/analytics"],
  [HeartHandshake, "Stay blueprints", "/dashboard/operations/blueprints"],
  [BedDouble, "Room inventory", "/dashboard/rooms"],
  [Users, "Events", "/dashboard/operations/events"],
  [Sparkles, "Housekeeping", "/dashboard/operations/housekeeping"],
  [Wrench, "Maintenance", "/dashboard/operations/maintenance"],
  [Truck, "Airport shuttle", "/dashboard/operations/shuttle"],
  [MessageSquareText, "Guest feedback", "/dashboard/operations/feedback"],
];
const guest: NavItem[] = [
  [Compass, "My journey", "/dashboard/guest/journey"],
  [BarChart3, "My stay insights", "/dashboard/analytics"],
  [Sparkles, "Stay preferences", "/dashboard/guest/preferences"],
  [HeartHandshake, "Guest services", "/dashboard/guest/services"],
  [Truck, "Airport pickup", "/dashboard/operations/shuttle"],
  [UserRound, "Profile & security", "/dashboard/profile"],
];

export function DashboardNavigation({ user }: { user: SessionUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const initials = user.name.split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
  const admin = user.role !== "guest";
  const nav = admin ? [...common, ...team] : [...common, ...guest];
  if (user.role === "admin") nav.push([UserRound, "Profile & security", "/dashboard/profile"]);
  if (user.role === "superadmin") nav.push([UserCog, "Accounts & access", "/dashboard/users"], [Settings2, "Platform control", "/dashboard/system"]);
  useEffect(() => {
    document.body.classList.toggle("dashboard-menu-open", open);
    return () => document.body.classList.remove("dashboard-menu-open");
  }, [open]);
  return <>
    <button className={`dashboard-nav-trigger ${pathname === "/dashboard" ? "overview-trigger" : ""}`} onClick={() => setOpen(true)} aria-label="Open dashboard navigation" aria-expanded={open}>
      <Menu /><span className="trigger-avatar">{initials}</span><span className="trigger-copy"><strong>{user.name}</strong><small>{user.role}</small></span>
    </button>
    <button className={`dashboard-nav-scrim ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-label="Close dashboard navigation" tabIndex={open ? 0 : -1} />
    <aside className={`dashboard-nav-drawer ${open ? "open" : ""}`} aria-hidden={!open}>
      <header><Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={132} height={74} style={{ width: 132, height: "auto" }} /><button onClick={() => setOpen(false)} aria-label="Close dashboard navigation"><X /></button></header>
      <section className="dashboard-identity"><span>{initials}</span><div><strong>{user.name}</strong><small>{user.email}</small><b>{user.role}</b></div></section>
      <nav aria-label="Dashboard navigation">
        {nav.map(([Icon, label, href]) => {
          const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
          return <Link className={active ? "active" : ""} href={href} key={`${href}-${label}`} onClick={() => setOpen(false)}><Icon /><span>{label}</span></Link>;
        })}
      </nav>
      <footer><Link href="/" onClick={() => setOpen(false)}><Home /> Hotel website</Link><LogoutButton /></footer>
    </aside>
  </>;
}
