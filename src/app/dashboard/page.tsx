import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  BarChart3, BedDouble, CalendarCheck, ChevronRight, ClipboardCheck, ConciergeBell,
  BrushCleaning, CreditCard, HeartHandshake, LogOut, MessageSquareText, Settings2,
  ShieldCheck, Sparkles, Truck, UserCog, UserRound, Users, Utensils, Wrench,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { getDashboardData } from "@/lib/dashboard-data";
import "./dashboard.css";
import "./world-class.css";

export const metadata: Metadata = { title: "Command Centre" };

const adminModules = [
  [BedDouble, "Room inventory", "Units, status, media & spatial tours", "/dashboard/rooms"],
  [CalendarCheck, "Reservations", "Bookings, arrivals & availability", "/dashboard/operations/reservations"],
  [ClipboardCheck, "Digital check-in", "Verify contactless arrivals", "/dashboard/operations/check-ins"],
  [Utensils, "Dining operations", "Kitchen and service workflow", "/dashboard/operations/orders"],
  [CreditCard, "Payments", "Revenue, invoices & receipts", "/dashboard/operations/payments"],
  [Users, "Events", "Conferences and celebrations", "/dashboard/operations/events"],
  [BrushCleaning, "Housekeeping", "Rooms and cleaning schedules", "/dashboard/operations/housekeeping"],
  [Wrench, "Maintenance", "Issues and asset care", "/dashboard/operations/maintenance"],
  [Truck, "Airport shuttle", "Transfers and live trips", "/dashboard/operations/shuttle"],
  [MessageSquareText, "Guest feedback", "Satisfaction and recovery", "/dashboard/operations/feedback"],
  [ConciergeBell, "AI concierge", "Guest conversations", "/dashboard/operations/concierge"],
] as const;

const guestModules = [
  [CalendarCheck, "My stays", "Book and manage reservations", "/dashboard/operations/reservations"],
  [ClipboardCheck, "Digital check-in", "Prepare before arrival", "/dashboard/operations/check-ins"],
  [Sparkles, "Stay preferences", "Personalise every detail", "/dashboard/guest/preferences"],
  [Utensils, "Dining", "Order to your room or table", "/dashboard/operations/orders"],
  [Truck, "Airport pickup", "Request and track transfers", "/dashboard/operations/shuttle"],
  [CreditCard, "Payments & receipts", "View your transactions", "/dashboard/operations/payments"],
  [HeartHandshake, "Guest services", "Housekeeping and assistance", "/dashboard/guest/services"],
  [ConciergeBell, "AI concierge", "Your digital host, 24/7", "/dashboard/operations/concierge"],
] as const;

function formatUGX(value: number) {
  return new Intl.NumberFormat("en-UG", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export default async function DashboardPage() {
  const user = await getSession();
  if (!user) redirect("/login");
  const admin = user.role !== "guest";
  const superadmin = user.role === "superadmin";
  const data = await getDashboardData(user.id, admin);
  const modules = admin ? adminModules : guestModules;
  const maxChart = Math.max(...data.monthlyReservations.map(item => item.value), 1);

  return <main className="dashboard world-dashboard">
    <aside className="dash-side">
      <Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={155} height={90} style={{ width: 155, height: "auto" }} />
      <div className="side-role"><span title={`${user.name}, ${user.role}`}>{user.name.slice(0, 2).toUpperCase()}</span><div><strong>{user.name}</strong><small>{user.role}</small></div></div>
      <nav>
        <Link className="active" href="/dashboard"><BedDouble /> Command centre</Link>
        {admin && <Link href="/dashboard/analytics"><BarChart3 /> Executive analytics</Link>}
        {admin && <Link href="/dashboard/rooms"><BedDouble /> Room inventory</Link>}
        <Link href="/dashboard/operations/reservations"><CalendarCheck /> Reservations</Link>
        <Link href="/dashboard/operations/check-ins"><ClipboardCheck /> Check-in</Link>
        <Link href="/dashboard/operations/orders"><Utensils /> Dining</Link>
        <Link href="/dashboard/operations/concierge"><ConciergeBell /> Concierge</Link>
        {!admin && <Link href="/dashboard/guest/preferences"><Sparkles /> My preferences</Link>}
        {!superadmin && <Link href="/dashboard/profile"><UserRound /> Profile & security</Link>}
        {superadmin && <Link href="/dashboard/users"><UserCog /> Accounts & access</Link>}
        {superadmin && <Link href="/dashboard/system"><Settings2 /> Platform control</Link>}
      </nav>
      <form action="/api/auth/logout" method="post"><button><LogOut /> Sign out</button></form>
    </aside>
    <section className="dash-main">
      <header className="executive-head"><div><small>{superadmin ? "EXECUTIVE CONTROL CENTRE" : admin ? "HOTEL OPERATIONS" : "MY CONFIDENTIEL"}</small><h1>{admin ? "Good day, " : "Welcome back, "}{user.name.split(" ")[0]}.</h1><p>{admin ? "A live view of guests, service and performance across the hotel." : "Your stays, preferences and hotel services in one beautiful place."}</p></div><div className="head-actions"><Link href={admin ? "/dashboard/analytics" : "/#stay"}>{admin ? "View analytics" : "Book a stay"} <ChevronRight /></Link><span className="identity-avatar" title={`${user.name}, ${user.role}`} aria-label={`Signed in as ${user.name}, ${user.role}`}>{user.name.slice(0, 2).toUpperCase()}</span></div></header>

      <div className="executive-kpis">
        <article><span>01</span><small>{admin ? "Reservations" : "My stays"}</small><strong>{data.reservations}</strong><p>{data.arrivals} arriving today</p></article>
        <article><span>02</span><small>{admin ? "Monthly revenue" : "Paid to date"}</small><strong><sup>UGX</sup>{formatUGX(data.revenue)}</strong><p>{data.payments} successful payments</p></article>
        <article><span>03</span><small>{admin ? "Active service" : "My requests"}</small><strong>{data.openRequests}</strong><p>{data.urgentRequests} urgent</p></article>
        <article><span>04</span><small>{admin ? "Live dining orders" : "Active orders"}</small><strong>{data.orders}</strong><p>Kitchen and room service</p></article>
      </div>

      <div className="dashboard-insight-grid">
        <section className="performance-panel">
          <div className="panel-title"><div><small>PERFORMANCE</small><h2>{admin ? "Reservation momentum" : "Your journey"}</h2></div><Link href={admin ? "/dashboard/analytics" : "/dashboard/operations/reservations"}>View details <ChevronRight /></Link></div>
          <div className="bar-chart">{data.monthlyReservations.map(item => <div key={item.label}><span style={{ height: `${Math.max(8, item.value / maxChart * 100)}%` }}><i>{item.value}</i></span><small>{item.label}</small></div>)}</div>
        </section>
        <section className="attention-panel"><div className="panel-title"><div><small>NEEDS ATTENTION</small><h2>Service pulse</h2></div></div>
          <div className="pulse-row"><Wrench /><span><strong>{data.openRequests} open requests</strong><small>Across housekeeping, maintenance and concierge</small></span><ChevronRight /></div>
          <div className="pulse-row"><Users /><span><strong>{data.events} active events</strong><small>Inquiries, proposals and confirmed functions</small></span><ChevronRight /></div>
          <div className="pulse-row"><ShieldCheck /><span><strong>{data.checkIns} check-ins</strong><small>Submitted identity and arrival workflows</small></span><ChevronRight /></div>
        </section>
      </div>

      <section className="module-section"><div className="panel-title"><div><small>{admin ? "HOTEL MODULES" : "YOUR STAY"}</small><h2>Everything in one place</h2></div></div><div className="module-grid">{modules.map(([Icon, title, copy, href]) => <Link href={href} key={title}><Icon /><span><strong>{title}</strong><small>{copy}</small></span><ChevronRight /></Link>)}</div></section>
    </section>
  </main>;
}
