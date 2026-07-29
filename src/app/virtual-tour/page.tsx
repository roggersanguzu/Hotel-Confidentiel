import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Maximize2 } from "lucide-react";
import { BackLink } from "@/components/BackLink";
import "./tour.css";

export const metadata: Metadata = {
  title: "Official 360° Virtual Tour",
  description: "Explore Hotel Le' Confidentiel through its official immersive 360-degree photography tour.",
  alternates: { canonical: "/virtual-tour" },
};

const tourUrl = "https://kristolklearphotography360.viewin360.co/share/collection/7HDp6?autop=10&card=1&fs=1&info=0&initload=0&logo=1&logosize=112&thumbs=1&vr=1&zoom=1";

export default function VirtualTourPage() {
  return <main className="tour-page">
    <header><BackLink fallback="/rooms">Back to rooms</BackLink><div><small>VERIFIED IMMERSIVE EXPERIENCE</small><h1>Step inside.<br /><em>Look around.</em></h1><p>This is Hotel Le&apos; Confidentiel&apos;s official panoramic collection, captured by Kristol Klear Photography. Use the thumbnails, drag the view, enter full screen or switch to VR on a supported device.</p><div><span><BadgeCheck /> Hotel-published tour</span><span><Maximize2 /> Full-screen enabled</span></div></div><Link href="/book">Book your stay <ArrowRight /></Link></header>
    <section className="tour-stage"><iframe src={tourUrl} title="Official 360-degree virtual tour of Hotel Le' Confidentiel" allow="fullscreen; accelerometer; gyroscope" allowFullScreen loading="eager" /></section>
    <aside><strong>About this experience</strong><p>The embedded collection is the hotel&apos;s real 360° photography tour. Individual views depend on the scenes published by hotel management; it is not a synthetic Matterport model or an AI-generated reconstruction.</p><a href={tourUrl} target="_blank" rel="noreferrer">Open the original tour <ArrowRight /></a></aside>
  </main>;
}
