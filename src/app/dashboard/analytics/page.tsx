import Link from "next/link";
import type { Metadata } from "next";
import { Activity, ArrowLeft, BarChart3, BedDouble, CalendarDays, CircleDollarSign, Clock3, Gauge, Layers3, MessageSquareText, ShieldCheck, Sparkles, TrendingUp, Users, WalletCards } from "lucide-react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getDashboardData } from "@/lib/dashboard-data";
import "./analytics.css";

export const metadata: Metadata = { title: "Executive Analytics" };

export default async function AnalyticsPage() {
  const session = await getSession();
  if (!session) redirect("/login");
  const admin = session.role !== "guest";
  const data = await getDashboardData(session.id, admin);
  const max = Math.max(...data.monthlyReservations.map(item => item.value), 1);
  const maxRevenue = Math.max(...data.revenueTrend.map(item => item.value), 1);
  const maxHeat = Math.max(...data.heatmap.flat(), 1);
  const maxRoom = Math.max(...data.roomDemand.map(item => item.value), 1);
  const requestResolution = data.openRequests ? Math.max(0, Math.round((1 - data.urgentRequests / data.openRequests) * 100)) : 100;
  const currentDemand = data.monthlyReservations.at(-1)?.value || 0;
  const previousDemand = data.monthlyReservations.at(-2)?.value || 0;
  const demandPace = previousDemand ? Math.round((currentDemand - previousDemand) / previousDemand * 100) : currentDemand ? 100 : 0;
  const rateAction = demandPace > 20 ? "Protect high-demand dates and review premium room rates." : demandPace < -10 ? "Build a value-added direct-booking offer for softer dates." : "Hold positioning and watch booking pace before changing rates.";
  return <main className="analytics-page">
    <header><Link href="/dashboard"><ArrowLeft /> Command centre</Link><div><small>{admin ? "EXECUTIVE INTELLIGENCE" : "PERSONAL STAY INTELLIGENCE"}</small><h1>{admin ? "Hotel analytics" : "My stay insights"}</h1><p>{admin ? "Live operational signals for faster, more confident decisions." : "A private view of your stays, spending and service activity."}</p></div><span><BarChart3 /></span></header>
    <section className="analytics-hero">
      <div><small>{admin ? "MONTHLY REVENUE" : "MY PAID VALUE"}</small><strong><sup>UGX</sup>{new Intl.NumberFormat("en-UG").format(data.revenue)}</strong><p>Captured successful payments during the current month.</p></div>
      <div className="analytics-mini"><article><Users /><span><small>{admin ? "ACTIVE GUESTS" : "SERVICE REQUESTS"}</small><strong>{admin ? data.guests : data.openRequests}</strong></span></article><article><CalendarDays /><span><small>RESERVATIONS</small><strong>{data.reservations}</strong></span></article><article><CircleDollarSign /><span><small>PAYMENTS</small><strong>{data.payments}</strong></span></article></div>
    </section>
    <section className="intelligence-grid">
      <article className="heatmap-card"><div className="analytics-card-head"><div><small>DEMAND HEATMAP</small><h2>{admin ? "When guests book" : "My booking rhythm"}</h2></div><Clock3 /></div><div className="heatmap-shell"><div className="heatmap-periods"><span></span>{["Night", "Morning", "Afternoon", "Evening"].map(label => <span key={label}>{label}</span>)}</div>{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day, dayIndex) => <div className="heatmap-row" key={day}><small>{day}</small>{data.heatmap[dayIndex].map((value, period) => <span key={`${day}-${period}`} title={`${day} ${["night", "morning", "afternoon", "evening"][period]}: ${value} bookings`} style={{ "--heat": `${Math.max(8, value / maxHeat * 100)}%` } as React.CSSProperties}><b>{value}</b></span>)}</div>)}</div><footer><span>Lower activity</span><i /><i /><i /><i /><span>Higher activity</span></footer></article>
      <article className="revenue-card"><div className="analytics-card-head"><div><small>REVENUE VELOCITY</small><h2>Six-month value</h2></div><TrendingUp /></div><div className="revenue-spark">{data.revenueTrend.map(item => <span key={item.label}><i style={{ height: `${Math.max(4, item.value / maxRevenue * 100)}%` }} /><b>{item.value ? new Intl.NumberFormat("en-UG", { notation: "compact" }).format(item.value) : "0"}</b><small>{item.label}</small></span>)}</div></article>
    </section>
    <section className="segment-grid">
      <article><div className="analytics-card-head"><div><small>ROOM DEMAND</small><h2>{admin ? "Category mix" : "Rooms I choose"}</h2></div><BedDouble /></div><div className="rank-list">{data.roomDemand.length ? data.roomDemand.map((item, index) => <div key={item.label}><b>0{index + 1}</b><span><strong>{item.label}</strong><i><em style={{ width: `${item.value / maxRoom * 100}%` }} /></i></span><small>{item.value}</small></div>) : <p className="analytics-empty">Demand appears as reservations are recorded.</p>}</div></article>
      <article><div className="analytics-card-head"><div><small>BOOKING PORTFOLIO</small><h2>Status distribution</h2></div><Layers3 /></div><div className="donut-wrap"><div className="status-donut"><Activity /></div><div>{data.bookingStatus.length ? data.bookingStatus.map(item => <p key={item.label}><span>{item.label}</span><strong>{item.value}</strong></p>) : <p className="analytics-empty">No booking status data yet.</p>}</div></div></article>
      <article><div className="analytics-card-head"><div><small>CHANNEL INTELLIGENCE</small><h2>Payment mix</h2></div><WalletCards /></div><div className="channel-list">{data.paymentMix.length ? data.paymentMix.map(item => <p key={item.label}><span>{item.label}</span><strong>{item.value}</strong></p>) : <p className="analytics-empty">Payment channels appear after successful transactions.</p>}</div><div className="satisfaction"><span>Guest satisfaction</span><strong>{data.satisfaction ? `${data.satisfaction}/5` : "Awaiting ratings"}</strong></div></article>
    </section>
    <section className="analytics-grid">
      <article className="trend-card"><div><small>BOOKING TREND</small><h2>Six-month demand</h2></div><div className="analytics-bars">{data.monthlyReservations.map(item => <span key={item.label}><i style={{ height: `${Math.max(5, item.value / max * 100)}%` }} /><b>{item.value}</b><small>{item.label}</small></span>)}</div></article>
      <article className="quality-card"><small>SERVICE QUALITY</small><h2>Operational health</h2><div className="quality-score" style={{ "--score": `${requestResolution}%` } as React.CSSProperties}><strong>{requestResolution}%</strong><span>service health</span></div><p><MessageSquareText /> {data.openRequests} open service requests</p><p><TrendingUp /> {data.events} active event opportunities</p></article>
    </section>
    {admin && <section className="rate-intelligence">
      <header><div><small>RATE INTELLIGENCE</small><h2>Price with context, not instinct.</h2><p>A decision-support layer using live booking pace and room demand. Recommendations never publish a rate without management approval.</p></div><Gauge /></header>
      <div className="rate-signal-grid">
        <article><TrendingUp /><small>DEMAND PACE</small><strong className={demandPace >= 0 ? "positive" : "negative"}>{demandPace >= 0 ? "+" : ""}{demandPace}%</strong><p>Latest month against the prior month.</p></article>
        <article><BedDouble /><small>CATEGORY SIGNAL</small><strong>{data.roomDemand[0]?.label || "Building data"}</strong><p>{data.roomDemand[0] ? `${data.roomDemand[0].value} recorded reservations lead demand.` : "More reservations will reveal category demand."}</p></article>
        <article className="rate-recommendation"><Sparkles /><small>RECOMMENDED ACTION</small><strong>{rateAction}</strong><Link href="/dashboard/rooms">Review room rates <ArrowLeft /></Link></article>
        <article className="rate-guardrail"><ShieldCheck /><small>MANAGEMENT GUARDRAIL</small><strong>Human approval required</strong><p>Competitor, event, weather and inventory feeds must be verified before automated pricing is enabled.</p></article>
      </div>
    </section>}
    <section className="analytics-table"><div><small>EXECUTIVE SUMMARY</small><h2>What needs attention</h2></div><div><article><span>Arrivals today</span><strong>{data.arrivals}</strong><Link href="/dashboard/operations/reservations">Review</Link></article><article><span>Urgent service requests</span><strong>{data.urgentRequests}</strong><Link href="/dashboard/operations/maintenance">Review</Link></article><article><span>Active dining orders</span><strong>{data.orders}</strong><Link href="/dashboard/operations/orders">Review</Link></article><article><span>Event pipeline</span><strong>{data.events}</strong><Link href="/dashboard/operations/events">Review</Link></article></div></section>
  </main>;
}
