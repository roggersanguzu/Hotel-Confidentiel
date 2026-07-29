import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Headphones, LayoutTemplate, UtensilsCrossed } from "lucide-react";
import { BackLink } from "@/components/BackLink";
import { EventRequestForm } from "./request-form";
import "./request.css";

export const metadata: Metadata = {
  title: "Plan an Event", description: "Request a tailored conference, wedding or private dining proposal in Arua.",
  alternates: { canonical: "/events/request" },
  openGraph: { title: "Plan an Event at Hotel Le' Confidentiel", description: "Conferences, weddings and private dining shaped around your occasion in Arua.", url: "/events/request", images: ["/images/experiences/wedding.jpg"] },
};

export default async function EventRequestPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const initialType = ["conference", "wedding", "private-dining"].includes(type || "") ? type! : "conference";
  const occasions = [
    { type: "conference", eyebrow: "Meet with purpose", title: "Conferences", images: ["/images/events/conference-01.jpg", "/images/events/conference-02.jpg", "/images/events/conference-03.jpg"], copy: "Sophisticated, functional spaces for meetings, seminars and conferences, supported by versatile layouts and modern audiovisual facilities.", icon: LayoutTemplate },
    { type: "wedding", eyebrow: "Celebrate beautifully", title: "Weddings", images: ["/images/events/wedding-01.jpg", "/images/events/wedding-02.jpg", "/images/events/wedding-03.jpg"], copy: "A memorable setting in the heart of West Nile, with attentive planning that gives every defining detail the care it deserves.", icon: Headphones },
    { type: "private-dining", eyebrow: "Gather around the table", title: "Private dining", images: ["/images/events/dining-01.jpg", "/images/events/dining-02.jpg", "/images/events/dining-03.jpg"], copy: "Elegant surroundings, carefully prepared menus and personal service for intimate dinners and meaningful celebrations.", icon: UtensilsCrossed },
  ];
  return <main className="event-request-page">
    <header className="event-hero">
      <Image src="/images/experiences/wedding.jpg" alt="An elegant celebration at Hotel Le' Confidentiel" fill priority sizes="100vw" />
      <div className="event-hero-shade" />
      <nav><BackLink fallback="/#events">Hotel home</BackLink><Link href="/rooms">Explore rooms</Link></nav>
      <div className="event-hero-copy"><small>GATHER AT LE&apos; CONFIDENTIEL</small><h1>Moments made<br /><em>memorable.</em></h1><p>Flexible spaces and thoughtful planning in the heart of West Nile.</p><a href="#proposal">Start your request <ArrowDown /></a></div>
      <div className="event-hero-note"><span>ARUA · UGANDA</span><strong>Conferences · Weddings · Private dining</strong></div>
    </header>

    <section className="proposal-section" id="proposal">
      <div className="proposal-intro"><small>YOUR OCCASION STARTS HERE</small><h2>Request a tailored<br /><em>proposal.</em></h2><p>Tell us what you are planning and our events team will review the details, shape the right setting and respond through your preferred contact channel.</p><ul><li><Check /> Versatile room and seating arrangements</li><li><Check /> Modern audiovisual support</li><li><Check /> Catering and accommodation coordination</li><li><Check /> Attentive on-site event assistance</li></ul><div><span>Prefer to speak now?</span><a href="tel:+256708808182">+256 708 808 182</a><a href="mailto:reservations@hotelleconfidentiel.com">reservations@hotelleconfidentiel.com</a></div></div>
      <EventRequestForm initialType={initialType} />
    </section>

    <section className="occasion-section">
      <div className="occasion-heading"><small>SPACES WITH PURPOSE</small><h2>Choose the shape of<br /><em>your gathering.</em></h2><p>From focused business sessions to intimate tables and landmark celebrations, every occasion receives personal attention.</p></div>
      <div className="occasion-grid">{occasions.map(({ type: eventType, eyebrow, title, images, copy, icon: Icon }) => <article key={eventType}>
        <div className="occasion-gallery">{images.map((image, index) => <div key={image}><Image src={image} alt={`${title} at Hotel Le' Confidentiel, view ${index + 1}`} fill sizes={index === 0 ? "(max-width: 800px) 100vw, 33vw" : "(max-width: 800px) 50vw, 17vw"} /></div>)}<span><Icon /></span></div>
        <div><small>{eyebrow}</small><h3>{title}</h3><p>{copy}</p><Link href={`/events/request?type=${eventType}#proposal`}>Request this experience <ArrowRight /></Link></div>
      </article>)}</div>
    </section>

    <section className="event-assurance"><div><small>THE PROFESSIONAL TOUCH</small><h2>Prepared with care.<br />Delivered with confidence.</h2></div><p>Our attentive team supports event coordination from the first conversation to the final guest departure, helping business professionals and private hosts enjoy a seamless experience.</p><Link href="#proposal">Plan your event <ArrowRight /></Link></section>
  </main>;
}
