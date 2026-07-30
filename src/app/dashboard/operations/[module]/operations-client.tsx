"use client";

import { FormEvent, useState } from "react";
import { ArrowUp, Bot, CheckCircle2, Clock3, Inbox, Mail, MessageCircle, Phone, Save } from "lucide-react";

type RecordData = Record<string, unknown>;
function value(record: RecordData, key: string) {
  const item = record[key];
  if (item instanceof Date) return item.toLocaleDateString();
  if (typeof item === "string" || typeof item === "number") return String(item);
  return "Not set";
}

export function OperationsClient({ module, initialRecords, admin, initialPrompt = "" }: { module: string; initialRecords: RecordData[]; admin: boolean; initialPrompt?: string }) {
  const [records, setRecords] = useState(initialRecords);
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([{ role: "assistant", content: "Welcome. I can help with rooms, hotel facilities, dining, travel to Arua and planning your stay." }]);
  const [busy, setBusy] = useState(false);
  async function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget; const text = new FormData(form).get("message")?.toString().trim();
    if (!text || busy) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next); setBusy(true); form.reset();
    const response = await fetch("/api/concierge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
    const data = await response.json();
    setMessages([...next, { role: "assistant", content: data.choices?.[0]?.message?.content || data.error || "Please contact reservations for assistance." }]); setBusy(false);
  }
  async function updateEvent(event: FormEvent<HTMLFormElement>, id: string) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch("/api/event-requests", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, ...payload }) });
    const data = await response.json();
    if (response.ok) setRecords(items => items.map(item => String(item._id) === id ? data : item));
  }
  if (module === "concierge") return <section className="portal-concierge"><div className="chat-intro"><Bot /><h2>Your digital host</h2><p>Ask naturally. Important rates and availability are always confirmed by the hotel team.</p></div><div className="portal-messages">{messages.map((message, index) => <p key={index} className={message.role}>{message.content}</p>)}{busy && <p className="assistant">Thinking...</p>}</div><form onSubmit={ask}><input name="message" defaultValue={initialPrompt} required placeholder="How may we help?" /><button><ArrowUp /></button></form></section>;
  if (module === "blueprints") return <section className="blueprint-inbox">{records.length ? records.map((record, index) => {
    const guest = record.guest as { name?: string; email?: string } | undefined;
    const signals = [...(record.sensoryPreferences as string[] || []), ...(record.accessibilityRequirements as string[] || []), ...(record.dietaryRequirements as string[] || [])];
    return <article key={String(record._id || index)}><header><div><small>{String(record.stayIntent || "personal stay").toUpperCase()}</small><h2>{guest?.name || "Guest blueprint"}</h2><p>{guest?.email || "Guest contact attached to profile"}</p></div><strong>{String(record.privacyLevel || "balanced")}</strong></header><div className="blueprint-signal-list">{signals.length ? signals.map(signal => <span key={signal}>{signal.replaceAll("-", " ")}</span>) : <span>Standard sensory preparation</span>}</div><dl><div><dt>Expected arrival</dt><dd>{value(record, "expectedArrival")}</dd></div><div><dt>Room temperature</dt><dd>{value(record, "roomTemperature")}°C</dd></div><div><dt>Pillow</dt><dd>{value(record, "pillowPreference")}</dd></div><div><dt>Housekeeping</dt><dd>{value(record, "housekeepingSchedule")}</dd></div><div><dt>Airport pickup</dt><dd>{record.airportPickup ? "Requested" : "Not requested"}</dd></div><div><dt>Contact</dt><dd>{value(record, "communicationChannel")}</dd></div></dl></article>;
  }) : <div className="empty-records"><Inbox /><h3>No shared blueprints yet</h3><p>Guest-approved pre-arrival signals will appear here.</p></div>}</section>;
  const statusCounts = records.reduce<Record<string, number>>((counts, record) => { const status = String(record.status || "pending"); counts[status] = (counts[status] || 0) + 1; return counts; }, {});
  return <section className="operation-data">
    <div className="operation-stats"><article><Inbox /><span><small>Total records</small><strong>{records.length}</strong></span></article><article><Clock3 /><span><small>Pending / received</small><strong>{(statusCounts.pending || 0) + (statusCounts.received || 0) + (statusCounts.submitted || 0) + (statusCounts.inquiry || 0)}</strong></span></article><article><CheckCircle2 /><span><small>Completed / verified</small><strong>{(statusCounts.completed || 0) + (statusCounts.verified || 0) + (statusCounts.delivered || 0) + (statusCounts.confirmed || 0)}</strong></span></article></div>
    {module === "events" && admin ? <div className="event-inbox">{records.length ? records.map((record, index) => {
      const id = String(record._id || index); const phone = String(record.phone || ""); const email = String(record.email || "");
      return <article key={id}><header><div><small>{value(record, "reference")}</small><h2>{value(record, "contactName")}</h2><p>{String(record.eventType || "event").replace("-", " ")} · {value(record, "attendees")} guests · {value(record, "eventDate").slice(0, 10)}</p></div><span className={`request-state ${record.status}`}>{value(record, "status")}</span></header><p className="event-requirements">{value(record, "requirements")}</p><div className="event-contact-actions"><a href={`tel:${phone}`}><Phone /> Call {phone}</a><a href={`mailto:${email}?subject=Your Hotel Le' Confidentiel event request ${record.reference}`}><Mail /> Email</a><a href={`https://wa.me/${phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer"><MessageCircle /> WhatsApp</a></div><form onSubmit={event => updateEvent(event, id)}><select name="status" defaultValue={String(record.status)}><option value="inquiry">New inquiry</option><option value="proposal">Proposal sent</option><option value="confirmed">Confirmed</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></select><input name="adminNotes" defaultValue={String(record.adminNotes || "")} placeholder="Internal follow-up note" /><button><Save /> Save response</button></form></article>;
    }) : <div className="empty-records"><Inbox /><h3>No event requests yet</h3><p>New proposal requests from the website will appear here.</p></div>}</div> :
      <div className="records"><div className="record-head"><span>Reference</span><span>Guest / service</span><span>Status</span><span>Created</span></div>{records.length ? records.map((record, index) => <div className="record-row" key={String(record._id || index)}><span>{value(record, "reference") !== "Not set" ? value(record, "reference") : `#${String(record._id || "").slice(-6).toUpperCase()}`}</span><span>{value(record, "guestName") !== "Not set" ? value(record, "guestName") : value(record, "servicePoint")}</span><span className="record-status">{value(record, "status")}</span><span>{value(record, "createdAt").slice(0, 10)}</span></div>) : <div className="empty-records"><Inbox /><h3>No records yet</h3><p>{admin ? "New activity will appear here automatically." : "Your activity will appear here after your first request."}</p></div>}</div>}
  </section>;
}
