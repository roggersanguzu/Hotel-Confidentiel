"use client";

import { Bot, LoaderCircle, SendHorizontal, Sparkles, X } from "lucide-react";
import { FormEvent, useState } from "react";
import { BackgroundAmbience } from "./BackgroundAmbience";

type Message = { role: "user" | "assistant"; content: string };

export function FloatingAssistants() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "assistant", content: "Welcome to Hotel Le' Confidentiel. How may I help with your stay?" }]);
  const [draft, setDraft] = useState("");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = draft.trim();
    if (!input || loading) return;
    const next: Message[] = [...messages, { role: "user", content: input }];
    setMessages(next); setLoading(true); setDraft(""); form.reset();
    try {
      const response = await fetch("/api/concierge", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-12) }) });
      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || data.output?.text || data.message?.content || data.error || "Please contact our reservations team for personal assistance.";
      setMessages([...next, { role: "assistant", content }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "I’m unable to connect just now. Please use WhatsApp for immediate assistance." }]);
    } finally { setLoading(false); }
  }

  return <>
    <BackgroundAmbience />
    {open && <section className="concierge-panel" aria-label="AI guest concierge">
      <header><span><span className="concierge-avatar"><Sparkles /><Bot /></span><span><strong>Amara, your digital host</strong><small><i /> Online · here whenever you need me</small></span></span><button onClick={() => setOpen(false)} aria-label="Close concierge"><X /></button></header>
      <div className="concierge-messages" aria-live="polite">{messages.map((message, index) => <p key={index} className={message.role}>{message.content}</p>)}{loading && <p className="assistant typing"><LoaderCircle /> Thinking…</p>}</div>
      {messages.length === 1 && <div className="concierge-suggestions">{["Which room suits me?", "Tell me about dining", "Plan an airport pickup"].map(prompt => <button key={prompt} onClick={() => setDraft(prompt)}>{prompt}</button>)}</div>}
      <form onSubmit={send}><input name="message" value={draft} onChange={event => setDraft(event.target.value)} maxLength={3000} placeholder="Ask Amara anything about your stay…" aria-label="Message" /><button className={draft.trim() ? "ready" : ""} aria-label="Send message" disabled={!draft.trim() || loading}><SendHorizontal /></button></form>
      <footer>AI responses may need confirmation from hotel staff.</footer>
    </section>}
    <button className="ai-launcher" onClick={() => setOpen(!open)} aria-label="Open AI guest concierge"><span className="ai-status" /><Sparkles className="ai-spark" /><Bot /><span>Chat with Amara</span></button>
    <a className="whatsapp" href="https://wa.me/256708808182" target="_blank" rel="noreferrer" aria-label="Chat with Hotel Le' Confidentiel on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3A12.88 12.88 0 0 0 5.1 22.7L3.25 29l6.45-1.8A12.98 12.98 0 1 0 16.04 3Zm0 23.77a10.7 10.7 0 0 1-5.45-1.49l-.39-.23-3.83 1.07 1.02-3.73-.25-.4a10.72 10.72 0 1 1 8.9 4.78Zm5.88-8.02c-.32-.16-1.91-.94-2.2-1.05-.3-.11-.52-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-1.9-.95-3.15-1.7-4.41-3.86-.33-.57.33-.53.95-1.76.11-.22.06-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.73s1.17 3.16 1.34 3.38c.16.21 2.3 3.51 5.58 4.93 2.07.9 2.88.97 3.91.82 1.19-.18 1.91-1.22 2.18-2.4.27-1.2.27-2.22.19-2.41-.08-.19-.3-.3-.62-.46Z"/></svg>
    </a>
  </>;
}
