"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BedDouble, Check, Clock3, Coffee, Compass, Eye, Leaf, LoaderCircle, Moon, Save, ShieldCheck, Sparkles, Sun, UtensilsCrossed, Volume2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const intents = [
  { id: "restore", label: "Restore", copy: "Deep rest and a slower rhythm", icon: Moon },
  { id: "focus", label: "Focus", copy: "Quiet, connected and work-ready", icon: Coffee },
  { id: "celebrate", label: "Celebrate", copy: "A memorable, elevated occasion", icon: Sparkles },
  { id: "explore", label: "Explore", copy: "Arua and West Nile, thoughtfully", icon: Compass },
];
const comfortOptions = [
  { id: "quiet-zone", label: "Quiet-zone room", icon: Volume2 },
  { id: "cool-room", label: "Cool room on arrival", icon: Sun },
  { id: "low-light", label: "Low-light evening", icon: Moon },
  { id: "fragrance-free", label: "Fragrance-free setup", icon: Leaf },
  { id: "firm-pillow", label: "Firm pillow", icon: BedDouble },
  { id: "soft-pillow", label: "Soft pillow", icon: BedDouble },
];
const careOptions = [
  { id: "airport-pickup", label: "Airport pickup", icon: Compass },
  { id: "step-free", label: "Step-free guidance", icon: ShieldCheck },
  { id: "dietary-care", label: "Dietary consultation", icon: UtensilsCrossed },
  { id: "text-first", label: "Text-first service", icon: Eye },
];

export function StayBlueprint() {
  const [intent, setIntent] = useState("restore");
  const [comfort, setComfort] = useState<string[]>(["quiet-zone", "cool-room"]);
  const [care, setCare] = useState<string[]>([]);
  const [privacy, setPrivacy] = useState<"private" | "balanced" | "social">("balanced");
  const [arrival, setArrival] = useState("18:00");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "signin" | "error">("idle");
  const restored = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem("hlc-stay-blueprint");
    if (!stored) { restored.current = true; return; }
    try {
      const value = JSON.parse(stored);
      window.setTimeout(() => {
        if (value.intent) setIntent(value.intent);
        if (Array.isArray(value.comfort)) setComfort(value.comfort);
        if (Array.isArray(value.care)) setCare(value.care);
        if (value.privacy) setPrivacy(value.privacy);
        if (value.arrival) setArrival(value.arrival);
        restored.current = true;
      }, 0);
    } catch { restored.current = true; }
  }, []);

  useEffect(() => {
    if (!restored.current) return;
    localStorage.setItem("hlc-stay-blueprint", JSON.stringify({ intent, comfort, care, privacy, arrival }));
  }, [intent, comfort, care, privacy, arrival]);

  function toggle(value: string, setter: React.Dispatch<React.SetStateAction<string[]>>) {
    setter(items => items.includes(value) ? items.filter(item => item !== value) : [...items, value]);
    setStatus("idle");
  }

  const selectedIntent = intents.find(item => item.id === intent)!;
  const plan = useMemo(() => {
    const arrivalHour = Number(arrival.split(":")[0]);
    const welcome = care.includes("airport-pickup") ? "Private pickup coordination and a tracked arrival welcome." : "A direct arrival welcome with fast orientation.";
    const room = [
      comfort.includes("quiet-zone") ? "quiet-zone allocation" : "best available location",
      comfort.includes("cool-room") ? "pre-cooled atmosphere" : "natural arrival temperature",
      comfort.includes("fragrance-free") ? "fragrance-free preparation" : "signature room preparation",
    ].join(", ");
    const evening = intent === "focus" ? "A work-ready desk, strong connectivity and discreet evening service." :
      intent === "celebrate" ? "A celebration-ready welcome and dining coordination." :
      intent === "explore" ? "A locally grounded West Nile briefing and next-day route ideas." :
      "A low-friction wind-down designed around deeper sleep.";
    return [
      { time: arrivalHour >= 21 ? "Late arrival" : arrival, title: "Arrival without friction", copy: welcome },
      { time: "+ 10 min", title: "Your room, already listening", copy: `Prepared with ${room}.` },
      { time: "+ 45 min", title: selectedIntent.label + " mode", copy: evening },
      { time: "Tomorrow", title: "A considered morning", copy: intent === "focus" ? "Early coffee and a protected focus window." : intent === "explore" ? "Breakfast followed by a locally paced Arua itinerary." : "Breakfast timed around your preferred pace." },
    ];
  }, [arrival, care, comfort, intent, selectedIntent.label]);

  async function saveBlueprint() {
    setStatus("saving");
    const pillowPreference = comfort.includes("firm-pillow") ? "Firm" : comfort.includes("soft-pillow") ? "Soft" : "";
    const payload = {
      bedArrangement: "", roomTemperature: comfort.includes("cool-room") ? 20 : 23, pillowPreference,
      dietaryRequirements: care.includes("dietary-care") ? ["Consult guest before arrival"] : [],
      allergies: [], accessibilityRequirements: care.includes("step-free") ? ["Step-free guidance requested"] : [],
      housekeepingSchedule: privacy === "private" ? "On request only" : "Standard schedule", minibarPreferences: [],
      airportPickup: care.includes("airport-pickup"), communicationChannel: care.includes("text-first") ? "whatsapp" : "email",
      stayIntent: intent, privacyLevel: privacy, expectedArrival: arrival,
      sensoryPreferences: comfort.filter(item => ["quiet-zone", "low-light", "fragrance-free", "cool-room"].includes(item)),
    };
    try {
      const response = await fetch("/api/preferences", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      if (response.status === 401 || response.status === 403) { setStatus("signin"); return; }
      if (!response.ok) throw new Error("Unable to save");
      setStatus("saved");
    } catch { setStatus("error"); }
  }

  return <main className="blueprint-page">
    <header><Link href="/"><ArrowLeft /> Hotel home</Link><div><small>LE&apos; CONFIDENTIEL STAY INTELLIGENCE</small><h1>Don&apos;t just book a room.<br /><em>Design how you feel.</em></h1><p>A private, guest-controlled blueprint for the details traditional booking forms overlook. Your choices stay on this device until you choose to share them.</p></div><span className="blueprint-orbit"><i /><i /><i /><Sparkles /></span></header>
    <section className="blueprint-workspace">
      <div className="blueprint-controls">
        <section><div className="blueprint-step"><b>01</b><span><small>YOUR INTENTION</small><h2>What should this stay give back?</h2></span></div><div className="intent-grid">{intents.map(({ id, label, copy, icon: Icon }) => <button className={intent === id ? "active" : ""} onClick={() => { setIntent(id); setStatus("idle"); }} key={id}><Icon /><span><strong>{label}</strong><small>{copy}</small></span>{intent === id && <Check />}</button>)}</div></section>
        <section><div className="blueprint-step"><b>02</b><span><small>SLEEP & SENSORY COMFORT</small><h2>Make the room feel right.</h2></span></div><div className="choice-cloud">{comfortOptions.map(({ id, label, icon: Icon }) => <button aria-pressed={comfort.includes(id)} onClick={() => toggle(id, setComfort)} key={id}><Icon />{label}<Check /></button>)}</div></section>
        <section><div className="blueprint-step"><b>03</b><span><small>CARE WITHOUT ASSUMPTIONS</small><h2>Where should we remove friction?</h2></span></div><div className="choice-cloud">{careOptions.map(({ id, label, icon: Icon }) => <button aria-pressed={care.includes(id)} onClick={() => toggle(id, setCare)} key={id}><Icon />{label}<Check /></button>)}</div></section>
        <section className="blueprint-final-controls"><label><span><Clock3 /> Expected arrival</span><input type="time" value={arrival} onChange={event => { setArrival(event.target.value); setStatus("idle"); }} /></label><fieldset><legend>Service presence</legend>{(["private", "balanced", "social"] as const).map(value => <button className={privacy === value ? "active" : ""} onClick={() => { setPrivacy(value); setStatus("idle"); }} key={value}>{value}</button>)}</fieldset></section>
      </div>
      <aside className="blueprint-plan"><div><small>LIVE STAY BLUEPRINT</small><strong>{selectedIntent.label}</strong><span>{comfort.length + care.length + 2} personal signals</span></div><ol>{plan.map((item, index) => <li key={item.title}><b>0{index + 1}</b><span><small>{item.time}</small><h3>{item.title}</h3><p>{item.copy}</p></span></li>)}</ol><button onClick={saveBlueprint} disabled={status === "saving"}>{status === "saving" ? <LoaderCircle /> : status === "saved" ? <Check /> : <Save />}{status === "saving" ? "Saving…" : status === "saved" ? "Blueprint shared" : "Share with the hotel"}<ArrowRight /></button>{status === "signin" && <p className="blueprint-notice">Your draft is safe on this device. <Link href="/login">Sign in</Link> as a guest to share it with the hotel.</p>}{status === "error" && <p className="blueprint-notice error">We could not share this yet. Your local draft is still safe.</p>}<footer><ShieldCheck /> Explicit choices only. No hidden profiling.</footer></aside>
    </section>
  </main>;
}
