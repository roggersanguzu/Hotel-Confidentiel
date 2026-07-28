import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BarChart3, CalendarDays, CircleDollarSign, MessageSquareText, TrendingUp, Users } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getDashboardData } from "@/lib/dashboard-data";
import "./analytics.css";

export const metadata: Metadata = { title: "Executive Analytics" };

export default async function AnalyticsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  if (session.role === "guest") redirect("/dashboard");
  const data = await getDashboardData(session.id, true);
  const max = Math.max(...data.monthlyReservations.map(item => item.value), 1);
  const requestResolution = data.openRequests ? Math.max(0, Math.round((1 - data.urgentRequests / data.openRequests) * 100)) : 100;
  return <main className="analytics-page">
    <header><Link href="/dashboard"><ArrowLeft /> Command centre</Link><div><small>EXECUTIVE INTELLIGENCE</small><h1>Hotel analytics</h1><p>Live operational signals for faster, more confident decisions.</p></div><span><BarChart3 /></span></header>
    <section className="analytics-hero">
      <div><small>MONTHLY REVENUE</small><strong><sup>UGX</sup>{new Intl.NumberFormat("en-UG").format(data.revenue)}</strong><p>Captured successful payments during the current month.</p></div>
      <div className="analytics-mini"><article><Users /><span><small>ACTIVE GUESTS</small><strong>{data.guests}</strong></span></article><article><CalendarDays /><span><small>RESERVATIONS</small><strong>{data.reservations}</strong></span></article><article><CircleDollarSign /><span><small>PAYMENTS</small><strong>{data.payments}</strong></span></article></div>
    </section>
    <section className="analytics-grid">
      <article className="trend-card"><div><small>BOOKING TREND</small><h2>Six-month demand</h2></div><div className="analytics-bars">{data.monthlyReservations.map(item => <span key={item.label}><i style={{ height: `${Math.max(5, item.value / max * 100)}%` }} /><b>{item.value}</b><small>{item.label}</small></span>)}</div></article>
      <article className="quality-card"><small>SERVICE QUALITY</small><h2>Operational health</h2><div className="quality-score" style={{ "--score": `${requestResolution}%` } as React.CSSProperties}><strong>{requestResolution}%</strong><span>service health</span></div><p><MessageSquareText /> {data.openRequests} open service requests</p><p><TrendingUp /> {data.events} active event opportunities</p></article>
    </section>
    <section className="analytics-table"><div><small>EXECUTIVE SUMMARY</small><h2>What needs attention</h2></div><div><article><span>Arrivals today</span><strong>{data.arrivals}</strong><Link href="/dashboard/operations/reservations">Review</Link></article><article><span>Urgent service requests</span><strong>{data.urgentRequests}</strong><Link href="/dashboard/operations/maintenance">Review</Link></article><article><span>Active dining orders</span><strong>{data.orders}</strong><Link href="/dashboard/operations/orders">Review</Link></article><article><span>Event pipeline</span><strong>{data.events}</strong><Link href="/dashboard/operations/events">Review</Link></article></div></section>
  </main>;
}
