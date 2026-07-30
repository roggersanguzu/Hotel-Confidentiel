import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { redirect } from "next/navigation";
import {
  BarChart3, BedDouble, CalendarCheck, ChevronRight, ClipboardCheck, Compass, ConciergeBell,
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
  [Compass, "My journey", "Your next step, itinerary and stay controls", "/dashboard/guest/journey"],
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
  const chartPoints = data.monthlyReservations.map((item, index, items) => ({
    ...item,
    x: 24 + index * (552 / Math.max(items.length - 1, 1)),
    y: 168 - (item.value / maxChart) * 128,
  }));
  const linePath = chartPoints.map((point, index) => `${index ? "L" : "M"} ${point.x} ${point.y}`).join(" ");
  const areaPath = chartPoints.length ? `M ${chartPoints[0].x} 178 ${chartPoints.map(point => `L ${point.x} ${point.y}`).join(" ")} L ${chartPoints.at(-1)!.x} 178 Z` : "";
  const latestValue = chartPoints.at(-1)?.value ?? 0;
  const previousValue = chartPoints.at(-2)?.value ?? 0;
  const momentum = previousValue ? Math.round(((latestValue - previousValue) / previousValue) * 100) : latestValue ? 100 : 0;
  const serviceHealth = data.openRequests ? Math.max(0, Math.round(100 - data.urgentRequests / data.openRequests * 100)) : 100;
  const serviceHref = admin ? "/dashboard/operations/maintenance" : "/dashboard/guest/services";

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
        <Link href="/dashboard/operations/reservations"><span>01</span><small>{admin ? "Reservations" : "My stays"}</small><strong>{data.reservations}</strong><p>{data.arrivals} arriving today</p><ChevronRight /></Link>
        <Link href="/dashboard/operations/payments"><span>02</span><small>{admin ? "Monthly revenue" : "Paid to date"}</small><strong><sup>UGX</sup>{formatUGX(data.revenue)}</strong><p>{data.payments} successful payments</p><ChevronRight /></Link>
        <Link href={serviceHref}><span>03</span><small>{admin ? "Active service" : "My requests"}</small><strong>{data.openRequests}</strong><p>{data.urgentRequests} urgent</p><ChevronRight /></Link>
        <Link href="/dashboard/operations/orders"><span>04</span><small>{admin ? "Live dining orders" : "Active orders"}</small><strong>{data.orders}</strong><p>Kitchen and room service</p><ChevronRight /></Link>
      </div>

      <div className="dashboard-insight-grid">
        <section className="performance-panel">
          <div className="panel-title"><div><small>PERFORMANCE</small><h2>{admin ? "Reservation momentum" : "Your journey"}</h2></div><Link href="/dashboard/analytics">{admin ? "View intelligence" : "My insights"} <ChevronRight /></Link></div>
          <Link className="momentum-chart" href="/dashboard/analytics" aria-label="Open detailed reservation analytics">
            <div className="chart-stat"><span className={momentum >= 0 ? "trend-up" : "trend-down"}>{momentum >= 0 ? "+" : ""}{momentum}%</span><small>vs previous period</small></div>
            <svg viewBox="0 0 600 190" role="img" aria-label={`Reservation trend, latest value ${latestValue}`}>
              <defs><linearGradient id="momentumFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#c89b55" stopOpacity=".42" /><stop offset="100%" stopColor="#c89b55" stopOpacity=".02" /></linearGradient></defs>
              {[42, 86, 130, 174].map(y => <line className="chart-grid-line" key={y} x1="18" y1={y} x2="582" y2={y} />)}
              <path className="chart-area" d={areaPath} />
              <path className="chart-line" d={linePath} />
              {chartPoints.map(point => <g className="chart-point" key={point.label}><circle cx={point.x} cy={point.y} r="5" /><title>{point.label}: {point.value} reservations</title></g>)}
            </svg>
            <div className="chart-labels">{chartPoints.map(point => <small key={point.label}>{point.label}</small>)}</div>
          </Link>
        </section>
        <section className="attention-panel"><div className="panel-title"><div><small>NEEDS ATTENTION</small><h2>Service pulse</h2></div><div className="health-ring" style={{ "--health": `${serviceHealth * 3.6}deg` } as CSSProperties}><strong>{serviceHealth}%</strong><small>healthy</small></div></div>
          <Link href={serviceHref} className="pulse-row"><Wrench /><span><strong>{data.openRequests} open requests</strong><small>Across housekeeping, maintenance and concierge</small></span><ChevronRight /></Link>
          <Link href="/dashboard/operations/events" className="pulse-row"><Users /><span><strong>{data.events} active events</strong><small>Inquiries, proposals and confirmed functions</small></span><ChevronRight /></Link>
          <Link href="/dashboard/operations/check-ins" className="pulse-row"><ShieldCheck /><span><strong>{data.checkIns} check-ins</strong><small>Submitted identity and arrival workflows</small></span><ChevronRight /></Link>
        </section>
      </div>

      <section className="module-section"><div className="panel-title"><div><small>{admin ? "HOTEL MODULES" : "YOUR STAY"}</small><h2>Everything in one place</h2></div></div><div className="module-grid">{modules.map(([Icon, title, copy, href]) => <Link href={href} key={title}><Icon /><span><strong>{title}</strong><small>{copy}</small></span><ChevronRight /></Link>)}</div></section>
    </section>
  </main>;
}
