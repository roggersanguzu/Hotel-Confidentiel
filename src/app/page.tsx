"use client";

import Image from "next/image";
import {
  ArrowRight,
  Accessibility,
  BriefcaseBusiness,
  CalendarDays,
  ChevronDown,
  CirclePlay,
  Clock3,
  Dumbbell,
  Heart,
  MapPin,
  Maximize2,
  Menu,
  MessageCircle,
  Moon,
  LogIn,
  Phone,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  UtensilsCrossed,
  Waves,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { FloatingAssistants } from "@/components/FloatingAssistants";

const rooms = [
  {
    name: "Penthouse",
    price: "UGX 7,500,000",
    usd: "$2,000",
    capacity: "1 to 3 guests",
    image: "/images/rooms/penthouse.jpg",
    tag: "The signature stay",
  },
  {
    name: "Presidential Suite",
    price: "UGX 1,000,000",
    usd: "$300",
    capacity: "1 to 2 guests",
    image: "/images/rooms/presidential.jpg",
    tag: "Grand & exclusive",
  },
  {
    name: "Executive Suite",
    price: "UGX 560,000",
    usd: "$155",
    capacity: "1 to 2 guests",
    image: "/images/rooms/executive.jpg",
    tag: "Refined comfort",
  },
  {
    name: "Double Deluxe",
    price: "UGX 410,000",
    usd: "$122",
    capacity: "1 to 2 guests",
    image: "/images/rooms/double-deluxe.jpg",
    tag: "Space to unwind",
  },
  {
    name: "Deluxe Suite",
    price: "UGX 310,000",
    usd: "$92",
    capacity: "1 to 2 guests",
    image: "/images/rooms/deluxe.jpg",
    tag: "Easy, elegant living",
  },
  {
    name: "Suite Room",
    price: "UGX 210,000",
    usd: "$62",
    capacity: "1 to 2 guests",
    image: "/images/rooms/suite.jpg",
    tag: "A restful essential",
  },
];

const experiences = [
  {
    title: "24/7 Fine Dining",
    copy: "A culinary journey through local flavour and international favourites.",
    image: "/images/experiences/restaurant.jpg",
    icon: UtensilsCrossed,
  },
  {
    title: "Poolside Serenity",
    copy: "A sparkling open-air retreat made for sunlit afternoons.",
    image: "/images/experiences/pool.jpg",
    icon: Waves,
  },
  {
    title: "Meet & Celebrate",
    copy: "Versatile, modern spaces for conferences, weddings and landmark moments.",
    image: "/images/experiences/conference.jpg",
    icon: Users,
  },
  {
    title: "Health Club",
    copy: "Train, recharge and restore with our gym, spa and sauna facilities.",
    image: "/images/experiences/gym.jpg",
    icon: Dumbbell,
  },
];

const diningMenu = [
  { name: "West Nile breakfast", detail: "Rolex, seasonal fruit, spiced breakfast potatoes and fresh juice", price: "UGX 38,000", image: "/images/events/dining-01.jpg", tag: "Morning" },
  { name: "Arua garden tilapia", detail: "Chargrilled whole tilapia, cassava crisps, greens and citrus relish", price: "UGX 58,000", image: "/images/events/dining-02.jpg", tag: "Signature" },
  { name: "Coffee-crusted fillet", detail: "Ugandan beef, fondant potato, garden vegetables and pepper jus", price: "UGX 72,000", image: "/images/events/dining-03.jpg", tag: "Chef's table" },
  { name: "Tropical indulgence", detail: "Passion fruit crémeux, dark chocolate, coconut and vanilla", price: "UGX 32,000", image: "/images/experiences/restaurant-2.jpg", tag: "Dessert" },
];

const heroScenes = [
  { src: "/images/experiences/pool.jpg", position: "center 55%" },
  { src: "/images/experiences/restaurant-2.jpg", position: "center 52%" },
  { src: "/images/events/conference-01.jpg", position: "center 50%" },
  { src: "/images/events/wedding-01.jpg", position: "center 42%" },
];

const immersiveScenes = [
  { name: "Signature suite", image: "/images/room-gallery/01-penthouse.jpg", focus: "Your private world", detail: "Step into the scale, light and quiet of our signature accommodation." },
  { name: "Pool terrace", image: "/images/experiences/pool.jpg", focus: "A slower afternoon", detail: "Look across the open-air pool terrace before choosing your place to unwind." },
  { name: "All-day dining", image: "/images/experiences/restaurant-2.jpg", focus: "A table at any hour", detail: "Preview the atmosphere behind breakfast, dinner and 24-hour service." },
  { name: "Celebrations", image: "/images/events/wedding-02.jpg", focus: "Picture the occasion", detail: "Explore how a gathering can feel before our events team shapes the details." },
] as const;

const stayMoods = [
  { key: "restore", label: "Rest & restore", icon: Moon, room: "Presidential Suite", experience: "Pool, sauna and an unhurried breakfast", service: "Quiet-floor room and pillow preferences", image: "/images/rooms/presidential.jpg", href: "/book?room=presidential-suite" },
  { key: "work", label: "Focus & work", icon: BriefcaseBusiness, room: "Executive Suite", experience: "A calm workspace with high-speed Wi-Fi", service: "Airport transfer and express check-in", image: "/images/rooms/executive.jpg", href: "/book?room=executive-suite" },
  { key: "celebrate", label: "Meet & celebrate", icon: Sparkles, room: "Penthouse", experience: "Private dining and a tailored occasion", service: "Dedicated events planning", image: "/images/rooms/penthouse.jpg", href: "/events/request" },
  { key: "explore", label: "Explore West Nile", icon: Plane, room: "Double Deluxe", experience: "Arua discoveries with a restful return", service: "Airport pickup and local concierge", image: "/images/rooms/double-deluxe.jpg", href: "/book?room=double-deluxe" },
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [themeReady, setThemeReady] = useState(false);
  const [accessOpen, setAccessOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [heroScene, setHeroScene] = useState(0);
  const [quickCheckIn, setQuickCheckIn] = useState("");
  const [quickCheckOut, setQuickCheckOut] = useState("");
  const [quickGuests, setQuickGuests] = useState("2");
  const [bookingResult, setBookingResult] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingBusy, setBookingBusy] = useState(false);
  const [immersiveScene, setImmersiveScene] = useState(0);
  const [stayMood, setStayMood] = useState(0);
  function tiltCard(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
    card.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
    card.style.setProperty("--glare-x", `${((x + 0.5) * 100).toFixed(0)}%`);
    card.style.setProperty("--glare-y", `${((y + 0.5) * 100).toFixed(0)}%`);
  }
  function resetTilt(event: React.PointerEvent<HTMLElement>) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }
  async function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingBusy(true);
    setBookingError("");
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const room = rooms.find(item => item.name === values.room);
    const roomSlug = room?.name.toLowerCase().replaceAll(" ", "-") || "suite-room";
    try {
      const response = await fetch("/api/booking-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, roomSlug, guests: Number(values.guests) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "We could not send your request.");
      setBookingResult(data.reference);
    } catch (error) {
      setBookingError(error instanceof Error ? error.message : "We could not send your request.");
    } finally {
      setBookingBusy(false);
    }
  }
  function animatePreference(change: () => void) {
    document.documentElement.classList.add("preference-changing");
    window.setTimeout(() => {
      change();
      window.setTimeout(() => document.documentElement.classList.remove("preference-changing"), 280);
    }, 90);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => setHeroScene(scene => (scene + 1) % heroScenes.length), 6500);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("hlc-theme");
    const preferred = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    // Restore the shared application theme after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(preferred);
    document.documentElement.dataset.theme = preferred;
    setThemeReady(true);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    if (themeReady) localStorage.setItem("hlc-theme", theme);
    root.classList.toggle("large-text", largeText);
    root.classList.toggle("high-contrast", highContrast);
  }, [theme, themeReady, largeText, highContrast]);

  useEffect(() => {
    const targets = document.querySelectorAll(".section-heading,.center-heading,.intro-art,.intro-copy,.room-card,.dining-heading,.dish-card,.immersive-copy,.immersive-stage,.stay-compass-copy,.stay-recommendation,.experience-card,.events-card,.smart-grid a,.footer-top>div");
    targets.forEach((target, index) => {
      target.classList.add("scroll-reveal");
      target.classList.add(["reveal-rise", "reveal-left", "reveal-right", "reveal-depth"][index % 4]);
      (target as HTMLElement).style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
    });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px" });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="brand" aria-label="Hotel Le' Confidentiel home">
          <Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={158} height={94} loading="eager" fetchPriority="high" />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <div className="nav-item">
            <a href="/location">Visit <ChevronDown size={12} /></a>
            <div className="mega-menu compact-menu">
              <div><small>Find your way</small><h3>Arrive with confidence.</h3><p>See the verified hotel map or open live directions from Arua City and Arua Airport.</p></div>
              <div className="mega-links"><a href="/location">Hotel map & location</a><a href="/location#routes">Route from Arua City</a><a href="/location#routes">Route from Arua Airport</a><a href="/virtual-tour">Explore the hotel in 360°</a></div>
            </div>
          </div>
          <div className="nav-item">
            <a href="#stay">Stay <ChevronDown size={12} /></a>
            <div className="mega-menu">
              <div><small>Accommodation</small><h3>Your room, your retreat.</h3><p>Discover four distinctive categories, from refined executive comfort to our signature penthouse.</p></div>
              <div className="mega-links"><a href="#stay">Penthouse <span>From $2,000</span></a><a href="#stay">Presidential Suite <span>From $300</span></a><a href="#stay">Executive Suite <span>From $155</span></a><a href="#stay">Double Deluxe <span>From $122</span></a></div>
              <div className="mega-image"><Image src="/images/rooms/presidential.jpg" alt="" fill sizes="260px" /></div>
            </div>
          </div>
          <div className="nav-item">
            <a href="#experiences">Experience <ChevronDown size={12} /></a>
            <div className="mega-menu compact-menu">
              <div><small>At the hotel</small><h3>Every hour, considered.</h3><p>Dine, restore, swim or simply slow down.</p></div>
              <div className="mega-links"><a href="#dining">24/7 Restaurant</a><a href="#pool">Swimming Pool</a><a href="#wellness">Health Club & Spa</a><a href="/virtual-tour">Official 360° tour</a></div>
            </div>
          </div>
          <div className="nav-item">
            <a href="#events">Gather <ChevronDown size={12} /></a>
            <div className="mega-menu compact-menu">
              <div><small>Meet & celebrate</small><h3>Moments made memorable.</h3><p>Flexible spaces and thoughtful planning in the heart of West Nile.</p></div>
              <div className="mega-links"><a href="/events/request?type=conference">Conferences</a><a href="/events/request?type=wedding">Weddings</a><a href="/events/request?type=private-dining">Private Dining</a><a href="/events/request">Request a proposal</a></div>
            </div>
          </div>
          <a href="#about">Our story</a>
          <a href="#smart-stay">Smart stay</a>
        </nav>
        <div className="header-actions">
          <button className="utility-button theme-toggle" onClick={() => animatePreference(() => setTheme(theme === "light" ? "dark" : "light"))} aria-label={`Use ${theme === "light" ? "dark" : "light"} theme`}>{theme === "light" ? <Moon /> : <Sun />}</button>
          <LanguageSelector />
          <button className="utility-button accessibility-toggle" onClick={() => setAccessOpen(!accessOpen)} aria-expanded={accessOpen} aria-label="Open accessibility preferences"><Accessibility /></button>
          <a className="utility-button account-link" href="/login" aria-label="Guest sign in"><LogIn /></a>
          <button className="button button-gold compact premium-book" onClick={() => setBookingOpen(true)}><span>Book your stay</span><ArrowRight /></button>
          <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-navigation"><Menu /></button>
        </div>
      </header>

      {accessOpen && <aside className="access-panel" aria-label="Accessibility preferences">
        <div><strong>Inclusive viewing</strong><button onClick={() => setAccessOpen(false)} aria-label="Close accessibility preferences"><X /></button></div>
        <p>Personalise this page for more comfortable reading.</p>
        <button onClick={() => animatePreference(() => setLargeText(!largeText))} aria-pressed={largeText}>Larger text <span>{largeText ? "On" : "Off"}</span></button>
        <button onClick={() => animatePreference(() => setHighContrast(!highContrast))} aria-pressed={highContrast}>High contrast <span>{highContrast ? "On" : "Off"}</span></button>
        <button onClick={() => animatePreference(() => { setLargeText(false); setHighContrast(false); })}>Reset preferences</button>
      </aside>}

      <button className={`drawer-backdrop ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)} aria-label="Close navigation" tabIndex={menuOpen ? 0 : -1} />
      <aside id="mobile-navigation" className={`mobile-menu ${menuOpen ? "open" : ""}`} aria-hidden={!menuOpen}>
        <div className="drawer-head"><Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={132} height={73} style={{ width: 132, height: "auto" }} /><button className="menu-close" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button></div>
        <p className="drawer-kicker">EXPLORE LE&apos; CONFIDENTIEL</p>
        <nav aria-label="Mobile navigation">
          <a className="drawer-direct drawer-home" href="#home" onClick={() => setMenuOpen(false)}>Home <ArrowRight /></a>
          {[
            { key: "visit", label: "Visit", links: [["Hotel map & location", "/location"], ["Route from Arua City", "/location#routes"], ["Route from Arua Airport", "/location#routes"], ["Official 360° tour", "/virtual-tour"]] },
            { key: "stay", label: "Stay", links: [["All rooms & suites", "/rooms"], ["Book a room", "/book"], ["Penthouse", "/rooms"], ["Create account", "/register"]] },
            { key: "experience", label: "Experience", links: [["Fine dining", "#dining"], ["Swimming pool", "#pool"], ["Health club & spa", "#wellness"], ["Smart stay", "#smart-stay"]] },
            { key: "gather", label: "Gather", links: [["Conferences", "/events/request?type=conference"], ["Weddings", "/events/request?type=wedding"], ["Private dining", "/events/request?type=private-dining"], ["Request a proposal", "/events/request"]] },
          ].map(group => <div className={`drawer-group ${mobileGroup === group.key ? "expanded" : ""}`} key={group.key}>
            <button onClick={() => setMobileGroup(mobileGroup === group.key ? null : group.key)} aria-expanded={mobileGroup === group.key}>{group.label}<ChevronDown /></button>
            <div>{group.links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}<ArrowRight /></a>)}</div>
          </div>)}
          <a className="drawer-direct" href="#about" onClick={() => setMenuOpen(false)}>Our story <ArrowRight /></a>
          <a className="drawer-direct" href="#contact" onClick={() => setMenuOpen(false)}>Contact & location <ArrowRight /></a>
          <a className="drawer-direct drawer-login" href="/login" onClick={() => setMenuOpen(false)}><span><LogIn /> Sign in</span><ArrowRight /></a>
        </nav>
        <div className="drawer-foot"><button className="button button-gold premium-book" onClick={() => { setMenuOpen(false); setBookingOpen(true); }}><span>Book your stay</span><ArrowRight /></button><span><Phone /> +256 708 808 182</span></div>
      </aside>

      <section className="hero" id="home">
        <div className="hero-scenes" aria-hidden="true">{heroScenes.map((scene, index) => <Image key={scene.src} src={scene.src} alt="" fill priority={index === 0} className={`hero-image ${heroScene === index ? "active" : ""}`} sizes="100vw" style={{ objectPosition: scene.position }} />)}</div>
        <div className="hero-shade" />
        <div className="hero-content reveal">
          <p className="eyebrow light"><span /> Welcome to Arua, Uganda</p>
          <h1>Where every stay<br />feels <em>confidential.</em></h1>
          <p className="hero-copy">An elevated retreat where warm Ugandan hospitality meets quiet luxury, ten minutes from the heart of Arua City.</p>
          <div className="hero-buttons">
            <button className="button button-gold premium-book hero-book" onClick={() => setBookingOpen(true)}><span>Reserve your escape</span><ArrowRight size={17} /></button>
            <a className="watch-link" href="#about"><CirclePlay /> Discover our story</a>
          </div>
        </div>
        <div className="hero-meta">
          <span><MapPin size={16} /> Pakwach Road, Arua</span>
          <span><Clock3 size={16} /> Open 24 hours</span>
          <span><Star size={16} fill="currentColor" /> Luxury, made personal</span>
        </div>
        <div className="hero-scene-nav" aria-label="Hero scenes">{heroScenes.map((scene, index) => <button key={scene.src} className={heroScene === index ? "active" : ""} onClick={() => setHeroScene(index)} aria-label={`Show hotel scene ${index + 1}`} aria-pressed={heroScene === index}><span /></button>)}</div>
        <div className="scroll-cue"><span>Explore</span><i /></div>
      </section>

      <section className="booking-strip" aria-label="Check room availability">
        <label className="booking-field"><span>Check in</span><input aria-label="Choose check-in date" type="date" min={new Date().toISOString().slice(0, 10)} value={quickCheckIn} onChange={event => { setQuickCheckIn(event.target.value); if (quickCheckOut && quickCheckOut <= event.target.value) setQuickCheckOut(""); }} /><CalendarDays /></label>
        <label className="booking-field"><span>Check out</span><input aria-label="Choose check-out date" type="date" min={quickCheckIn || new Date().toISOString().slice(0, 10)} value={quickCheckOut} onChange={event => setQuickCheckOut(event.target.value)} /><CalendarDays /></label>
        <label className="booking-field"><span>Guests</span><select aria-label="Choose number of guests" value={quickGuests} onChange={event => setQuickGuests(event.target.value)}><option value="1">1 guest, 1 room</option><option value="2">2 guests, 1 room</option><option value="3">3 guests, 1 room</option></select><Users /></label>
        <button className="availability" onClick={() => setBookingOpen(true)}>Check availability <ArrowRight /></button>
      </section>
      <div className="destination-ribbon" aria-hidden="true"><div><span>Authentic West Nile welcome</span><i>◆</i><span>Ugandan flavours</span><i>◆</i><span>84 distinctive rooms</span><i>◆</i><span>Ten minutes from Arua City</span><i>◆</i><span>Authentic West Nile welcome</span><i>◆</i><span>Ugandan flavours</span></div></div>

      <section className="intro section" id="about">
        <div className="intro-art">
          <div className="image-frame">
            <Image src="/images/about.jpg" alt="Hotel Le' Confidentiel luxury interior" fill sizes="(max-width: 900px) 90vw, 42vw" />
          </div>
          <div className="award-card"><strong>84+</strong><span>rooms & a<br />signature penthouse</span></div>
          <span className="vertical-word">SINCE 2023 • ARUA</span>
        </div>
        <div className="intro-copy">
          <p className="eyebrow"><span /> A private world of comfort</p>
          <h2>Luxury that feels<br /><em>like it knows you.</em></h2>
          <p>Hotel Le&apos; Confidentiel is a refined sanctuary in Eruba, along Pakwach Road. Close to Arua City and the Democratic Republic of Congo border, it brings together spacious accommodation, attentive service and every modern comfort.</p>
          <p>From continental breakfast and high-speed Wi-Fi to a fully equipped health club, each detail is designed to make your stay effortless.</p>
          <div className="signature">Le&apos; Confidentiel <span>Your secret sanctuary</span></div>
          <a className="text-link" href="#stay">Explore the hotel <ArrowRight /></a>
        </div>
      </section>

      <section className="rooms section" id="stay">
        <div className="section-heading">
          <div><p className="eyebrow light"><span /> Suites & rooms</p><h2>Rest, beautifully.</h2></div>
          <p>Spaces with an unmistakable sense of calm, designed for slow mornings, focused work and deep rest.</p>
        </div>
        <div className="room-grid">
          {rooms.map((room, index) => (
            <article className="room-card interactive-card depth-card" key={room.name} role="link" tabIndex={0} aria-label={`Explore ${room.name} in 3D`} onPointerMove={tiltCard} onPointerLeave={resetTilt} onClick={event => { if (!(event.target as HTMLElement).closest("a,button")) window.location.href = `/rooms#${room.name.toLowerCase().replaceAll(" ", "-")}`; }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") window.location.href = `/rooms#${room.name.toLowerCase().replaceAll(" ", "-")}`; }}>
              <Image src={room.image} alt={room.name} fill sizes="(max-width: 800px) 90vw, 25vw" />
              <div className="room-overlay" />
              <span className="room-number">0{index + 1}</span>
              <a className="room-3d-badge" href="/virtual-tour" onClick={event => event.stopPropagation()}><span className="cube-icon"><i /><i /><i /></span> Explore 3D / 360°</a>
              <div className="room-info">
                <small>{room.tag}</small>
                <h3>{room.name}</h3>
                <p><Users size={15} /> {room.capacity}</p>
                <div><strong>{room.price}</strong><span> / {room.usd} per night</span></div>
              </div>
              <button aria-label={`Book ${room.name}`} onClick={event => { event.stopPropagation(); window.location.href = `/book?room=${room.name.toLowerCase().replaceAll(" ", "-")}`; }}><ArrowRight /></button>
            </article>
          ))}
        </div>
        <div className="room-catalogue-link"><a className="button button-gold premium-book" href="/rooms"><span>Explore all rooms</span><ArrowRight /></a></div>
        <p className="rate-note">Published rates are shown as listed by the hotel and may change. Confirm your travel dates for live availability.</p>
      </section>

      <section className="dining-showcase section" id="dining">
        <div className="dining-heading">
          <div><p className="eyebrow light"><span /> From our kitchen</p><h2>Uganda on the plate.<br /><em>The world at the table.</em></h2></div>
          <p>From sunrise breakfast to late-night room service, our chefs pair local produce with confident, contemporary cooking. Available daily, around the clock.</p>
        </div>
        <div className="menu-grid">
          {diningMenu.map((dish, index) => <article className="dish-card interactive-card depth-card" key={dish.name} role="link" tabIndex={0} aria-label={`Order ${dish.name}`} onPointerMove={tiltCard} onPointerLeave={resetTilt} onClick={() => { window.location.href = "/dashboard/guest/services"; }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") window.location.href = "/dashboard/guest/services"; }}>
            <div className="dish-image"><Image src={dish.image} alt={dish.name} fill sizes="(max-width: 700px) 100vw, 24vw" /></div>
            <div className="dish-copy"><span>{dish.tag} · 0{index + 1}</span><h3>{dish.name}</h3><p>{dish.detail}</p><strong>{dish.price}</strong></div>
          </article>)}
        </div>
        <div className="dining-actions"><a className="button button-gold premium-book" href="/dashboard/guest/services"><span>Order dining</span><ArrowRight /></a><a className="text-link dining-event-link" href="/events/request?type=private-dining">Plan private dining <ArrowRight /></a></div>
      </section>

      <section className="immersive-discovery section" id="look-around">
        <div className="immersive-copy">
          <p className="eyebrow light"><span /> See before you stay</p>
          <h2>Move through<br /><em>the moment.</em></h2>
          <p>Choose a scene, then move across the image for a wider look. When you are ready, enter the hotel&apos;s verified panoramic collection for the complete 360° experience.</p>
          <div className="immersive-tabs" role="tablist" aria-label="Choose a hotel scene">
            {immersiveScenes.map((scene, index) => <button key={scene.name} role="tab" aria-selected={immersiveScene === index} onClick={() => setImmersiveScene(index)}><span>0{index + 1}</span>{scene.name}</button>)}
          </div>
          <a className="button button-gold" href="/virtual-tour"><Maximize2 /> Enter verified 360° tour <ArrowRight /></a>
        </div>
        <div className="immersive-stage" onPointerDown={event => {
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.classList.add("dragging");
        }} onPointerMove={event => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--panorama-x", `${Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100))}%`);
        }} onPointerUp={event => {
          event.currentTarget.releasePointerCapture(event.pointerId);
          event.currentTarget.classList.remove("dragging");
        }} onPointerCancel={event => event.currentTarget.classList.remove("dragging")}>
          {immersiveScenes.map((scene, index) => <Image key={scene.image} src={scene.image} alt={scene.name} fill sizes="(max-width: 900px) 100vw, 58vw" className={immersiveScene === index ? "active" : ""} style={{ objectPosition: "var(--panorama-x, 50%) center" }} />)}
          <div className="immersive-shade" />
          <div className="viewfinder" aria-hidden="true"><i /><span><b>Click and drag to move around</b></span><i /></div>
          <div className="scene-caption"><small>{immersiveScenes[immersiveScene].name}</small><strong>{immersiveScenes[immersiveScene].focus}</strong><p>{immersiveScenes[immersiveScene].detail}</p></div>
          <a href="/virtual-tour" aria-label="Open the full 360 degree hotel tour"><span>360°</span><Maximize2 /></a>
        </div>
      </section>

      <section className="stay-compass section" id="stay-compass">
        <div className="stay-compass-copy">
          <p className="eyebrow"><span /> Your stay compass</p>
          <h2>Not every guest<br /><em>travels the same.</em></h2>
          <p>Tell us what brings you to Arua. We will connect the room, experience and thoughtful service that fit your rhythm.</p>
          <div className="mood-options" role="tablist" aria-label="Choose the purpose of your stay">
            {stayMoods.map((mood, index) => {
              const MoodIcon = mood.icon;
              return <button key={mood.key} role="tab" aria-selected={stayMood === index} onClick={() => setStayMood(index)}><MoodIcon /><span>{mood.label}</span><ArrowRight /></button>;
            })}
          </div>
        </div>
        <article className="stay-recommendation">
          <div className="recommendation-image">{stayMoods.map((mood, index) => <Image key={mood.image} src={mood.image} alt="" fill sizes="(max-width: 800px) 100vw, 48vw" className={stayMood === index ? "active" : ""} />)}<span>Matched for you</span></div>
          <div className="recommendation-details">
            <small>YOUR CONFIDENTIEL MATCH</small>
            <h3>{stayMoods[stayMood].room}</h3>
            <dl><div><dt>Stay experience</dt><dd>{stayMoods[stayMood].experience}</dd></div><div><dt>Thoughtful extra</dt><dd>{stayMoods[stayMood].service}</dd></div></dl>
            <div><a className="button button-gold" href={stayMoods[stayMood].href}>Start this stay <ArrowRight /></a><a className="text-link" href="/stay-blueprint">Personalise further <ArrowRight /></a></div>
          </div>
        </article>
      </section>

      <section className="experiences section" id="experiences">
        <div className="center-heading">
          <p className="eyebrow"><span /> More than a stay <span /></p>
          <h2>Make yourself at home.<br /><em>Then go beyond.</em></h2>
        </div>
        <div className="experience-grid">
          {experiences.map(({ title, copy, image, icon: Icon }) => (
            <article className="experience-card interactive-card depth-card" role="link" tabIndex={0} aria-label={`Explore ${title}`} onPointerMove={tiltCard} onPointerLeave={resetTilt} onClick={event => { if (!(event.target as HTMLElement).closest("a")) (event.currentTarget.querySelector("a") as HTMLAnchorElement)?.click(); }} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") (event.currentTarget.querySelector("a") as HTMLAnchorElement)?.click(); }} id={title === "Poolside Serenity" ? "pool" : title === "Health Club" ? "wellness" : undefined} key={title}>
              <div className="experience-image"><Image src={image} alt={title} fill sizes="(max-width: 700px) 90vw, 25vw" /></div>
              <span className="icon-box"><Icon /></span>
              <h3>{title}</h3><p>{copy}</p>
              <a href={title === "24/7 Fine Dining" ? "#dining" : title === "Meet & Celebrate" ? "#events" : title === "Poolside Serenity" ? "#pool" : "#wellness"}>Discover more <ArrowRight /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="events" id="events">
        <Image src="/images/experiences/wedding.jpg" alt="A wedding celebration at Hotel Le' Confidentiel" fill sizes="100vw" />
        <div className="events-overlay" />
        <div className="events-card">
          <p className="eyebrow light"><span /> Unforgettable occasions</p>
          <h2>Your moment.<br /><em>Our masterpiece.</em></h2>
          <p>From elegant conferences to celebrations under the Arua sky, our team shapes every detail around your vision.</p>
          <div className="event-actions"><a href="/events/request?type=conference" className="button button-outline">Conference request <ArrowRight /></a><a href="/events/request?type=wedding" className="button button-outline">Wedding request <ArrowRight /></a><a href="/events/request?type=private-dining" className="button button-outline">Private dining <ArrowRight /></a></div>
        </div>
      </section>

      <section className="smart-stay section" id="smart-stay">
        <div>
          <p className="eyebrow"><span /> A smarter way to stay</p>
          <h2>Hospitality,<br /><em>one step ahead.</em></h2>
          <p>Our next generation guest experience puts your stay in your hands, from preferences and contactless arrival to instant concierge support.</p>
        </div>
        <div className="smart-grid">
          {[
            [Sparkles, "AI Concierge", "Personal support, whenever you need it.", "/dashboard/operations/concierge"],
            [ShieldCheck, "Digital Check-in", "Arrive prepared and settle in sooner.", "/dashboard/operations/check-ins"],
            [MessageCircle, "WhatsApp Service", "Hotel assistance in a conversation you know.", "https://wa.me/256708808182"],
            [Heart, "Stay Blueprint", "Design your sleep, privacy, arrival and sensory comfort.", "/stay-blueprint"],
          ].map(([Icon, title, copy, href]) => {
            const ItemIcon = Icon as typeof Sparkles;
            return <a className="smart-card interactive-card" key={title as string} href={href as string}><article><ItemIcon /><h3>{title as string}</h3><p>{copy as string}</p><span>Explore <ArrowRight /></span></article></a>;
          })}
        </div>
      </section>

      <footer id="contact">
        <div className="footer-top">
          <div className="footer-brand"><Image src="/images/brand/logo.png" alt="Hotel Le' Confidentiel" width={190} height={112} /><p>Find your bliss. Serenity, peace and warm Ugandan hospitality await.</p></div>
          <div><h4>Explore</h4><a href="#stay">Accommodation</a><a href="#dining">Restaurant</a><a href="#pool">Swimming pool</a><a href="#events">Conferences & weddings</a></div>
          <div><h4>Visit</h4><p>Pakwach Road, Eruba<br />P.O. Box 340020<br />Arua, Uganda</p><a href="/location">Map & directions →</a><a href="/virtual-tour">Official 360° tour →</a></div>
          <div><h4>Talk to us</h4><a href="tel:+256708808182"><Phone size={14} /> +256 708 808 182</a><a href="tel:+256761688181"><Phone size={14} /> +256 761 688 181</a><a href="mailto:reservations@hotelleconfidentiel.com">reservations@hotelleconfidentiel.com</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Hotel Le&apos; Confidentiel. All rights reserved.</span><span>Privacy · Terms · Guest policies</span></div>
      </footer>

      <FloatingAssistants />

      {bookingOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Book your stay">
          <div className="booking-modal">
            <button className="modal-close" onClick={() => setBookingOpen(false)} aria-label="Close booking form"><X /></button>
            <p className="eyebrow"><span /> Your stay begins here</p>
            <h2>Reserve your room</h2>
            <p>Tell us your dates and our reservations team will confirm availability and the latest rate.</p>
            {bookingResult ? <div className="modal-success"><ShieldCheck /><h3>Request received</h3><p>Booking reference <strong>{bookingResult}</strong>. The hotel team can now see it in the admin Reservations dashboard.</p><button className="button button-gold" onClick={() => setBookingOpen(false)}>Done</button></div> : <form onSubmit={submitBooking}>
              <label>Check in<input name="checkIn" type="date" min={new Date().toISOString().slice(0, 10)} value={quickCheckIn} onChange={event => setQuickCheckIn(event.target.value)} required /></label>
              <label>Check out<input name="checkOut" type="date" min={quickCheckIn || new Date().toISOString().slice(0, 10)} value={quickCheckOut} onChange={event => setQuickCheckOut(event.target.value)} required /></label>
              <label>Guests<select name="guests" value={quickGuests} onChange={event => setQuickGuests(event.target.value)}><option value="1">1 guest</option><option value="2">2 guests</option><option value="3">3 guests</option></select></label>
              <label>Room<select name="room">{rooms.map((room) => <option key={room.name}>{room.name}</option>)}</select></label>
              <label>Full name<input name="guestName" autoComplete="name" required /></label>
              <label>Telephone<input name="phone" type="tel" autoComplete="tel" required /></label>
              <label className="full">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              {bookingError && <p className="booking-error full">{bookingError}</p>}
              <button className="button button-gold full submit-link premium-book" disabled={bookingBusy}>{bookingBusy ? "Sending securely…" : "Send booking request"} <ArrowRight /></button>
            </form>}
          </div>
        </div>
      )}
    </main>
  );
}
