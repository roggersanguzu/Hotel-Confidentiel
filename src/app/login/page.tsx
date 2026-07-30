"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, EyeOff, LockKeyhole, Mail, X } from "lucide-react";
import { BackLink } from "@/components/BackLink";
import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [welcomeName, setWelcomeName] = useState("");

  useEffect(() => {
    const createdName = sessionStorage.getItem("account-created");
    if (!createdName) return;
    sessionStorage.removeItem("account-created");
    const showTimer = window.setTimeout(() => setWelcomeName(createdName), 0);
    const hideTimer = window.setTimeout(() => setWelcomeName(""), 6500);
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true); setError("");
    const form = event.currentTarget;
    const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    const result = await response.json();
    if (!response.ok) { setError(result.error); setLoading(false); return; }
    setEmail("");
    setPassword("");
    setShowPassword(false);
    form.reset();
    router.replace("/dashboard");
    router.refresh();
  }

  return <main className="login-page">
    {welcomeName && <div className="account-toast" role="status" aria-live="polite">
      <CheckCircle2 />
      <span><strong>Welcome, {welcomeName.split(" ")[0]}!</strong><small>Your guest account has been created. Please sign in to continue.</small></span>
      <button type="button" onClick={() => setWelcomeName("")} aria-label="Dismiss account confirmation"><X /></button>
    </div>}
    <section className="login-visual">
      <Image src="/images/experiences/pool.jpg" alt="Hotel Le' Confidentiel pool terrace" fill priority sizes="55vw" />
      <div className="login-shade" />
      <BackLink fallback="/">Return to hotel</BackLink>
      <div><p>YOUR STAY, BEAUTIFULLY CONNECTED</p><h1>Welcome back<br /><em>to your sanctuary.</em></h1><span>Manage reservations, preferences, dining and every detail of your stay.</span></div>
    </section>
    <section className="login-form-wrap">
      <Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={170} height={95} loading="eager" fetchPriority="high" style={{ width: 170, height: "auto" }} />
      <div className="login-form">
        <BackLink className="form-back" fallback="/">Back to website</BackLink>
        <small>GUEST & TEAM PORTAL</small><h2>Sign in</h2><p>Use your registered email to continue.</p>
        <form onSubmit={submit}>
          <label>Email address<div><Mail /><input name="email" type="email" autoComplete="username" required placeholder="name@example.com" value={email} onChange={event => setEmail(event.target.value)} /></div></label>
          <label>Password<div><LockKeyhole /><input name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} /><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff /> : <Eye />}</button></div></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="login-submit" disabled={loading}>{loading ? "Signing in…" : "Enter your portal"} <ArrowRight /></button>
        </form>
        <p className="login-help">New to Hotel Le&apos; Confidentiel? <Link href="/register">Create a guest account</Link></p>
        <p className="login-help">Need assistance? <a href="mailto:reservations@hotelleconfidentiel.com">Contact reservations</a></p>
      </div>
    </section>
  </main>;
}
