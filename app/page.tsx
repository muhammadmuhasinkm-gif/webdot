"use client";

import {
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  Clapperboard,
  Globe,
  Layers,
  Mail,
  Menu,
  MessageCircle,
  Palette,
  Sparkles,
  Star,
  Ticket,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { MotionConfig, motion, useReducedMotion, useScroll } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";

const whatsappUrl = "https://wa.me/917034467589";
const whatsappDisplay = "+91 7034467589";
const detailedWebsiteUrl = "https://web-dot.vercel.app/";
const emailAddress = "web.dot.03@gmail.com";

function buildGmailComposeUrl(userEmail = "") {
  const subject = encodeURIComponent("New Project Inquiry — Web.");
  const body = encodeURIComponent(
    `HI web. team,\ni'd like to inquire further about your services!\ncontact: \nemail: ${userEmail}`
  );
  const authParam = userEmail ? `&authuser=${encodeURIComponent(userEmail)}` : "";
  return `https://mail.google.com/mail/?view=cm&fs=1${authParam}&to=${encodeURIComponent(
    emailAddress
  )}&su=${subject}&body=${body}`;
}

const metrics = [
  { value: "03", label: "Core Studio Divisions" },
  { value: "07", label: "Creative Formats" },
  { value: "100%", label: "Custom Crafted" },
  { value: "24h", label: "Direct Studio Response" },
];

const services = [
  {
    number: "01",
    name: "Business Solutions",
    badge: "Division 01 · Growth",
    description:
      "Strategic digital foundations, high-converting landing pages, and brand positioning built to help modern businesses scale with clarity.",
    tags: ["Brand Strategy", "Landing Pages", "Conversion UX", "Digital Presence"],
  },
  {
    number: "02",
    name: "Creative Studio & Identity",
    badge: "Division 02 · Identity",
    description:
      "Distinctive visual identities, typography systems, and design languages that make your brand unmistakable at first glance.",
    tags: ["Brand Identity", "Visual Systems", "Art Direction", "Social Kits"],
  },
  {
    number: "03",
    name: "Websites, Shops & Menus",
    badge: "Division 03 · Commerce",
    description:
      "Fast, responsive websites, curated online storefronts, and interactive digital menus crafted for effortless everyday use.",
    tags: ["Custom Websites", "Online Shops", "Digital Menus", "Mobile First"],
  },
  {
    number: "04",
    name: "Mini Experiences & Motion",
    badge: "Division 04 · Interactive",
    description:
      "Poster-to-mini-site launches, digital invitations, and scroll-stopping motion reels that turn moments into shareable experiences.",
    tags: ["Mini-Sites", "Digital Invites", "Motion Reels", "Interactive Campaigns"],
  },
];

const creations = [
  {
    title: "Brand Identities",
    subtitle: "A new point of view",
    description:
      "Logos, color systems, and cohesive visual worlds that give new and growing brands a clear, memorable voice.",
    icon: Palette,
  },
  {
    title: "Websites & Shops",
    subtitle: "Made to move",
    description:
      "Tailored web experiences and storefronts engineered for speed, storytelling, and seamless customer journeys.",
    icon: Globe,
  },
  {
    title: "Social Campaigns",
    subtitle: "Scroll-stopping ideas",
    description:
      "Coordinated launch visuals, carousels, and campaign assets designed to stand out in crowded feeds.",
    icon: Sparkles,
  },
  {
    title: "Digital Invitations",
    subtitle: "A little moment, made",
    description:
      "Bespoke interactive event invites and RSVP micro-sites that feel personal from the very first tap.",
    icon: Ticket,
  },
  {
    title: "Digital Menus",
    subtitle: "Good things, served",
    description:
      "Clean, appetizing QR and web menus for cafes, restaurants, and supper clubs that elevate the dining experience.",
    icon: UtensilsCrossed,
  },
  {
    title: "Mini Experiences & Motion",
    subtitle: "Designed in motion",
    description:
      "Compact interactive web moments and dynamic reels that bring posters, launches, and stories to life.",
    icon: Clapperboard,
  },
];

const philosophyLines = [
  {
    index: "01",
    lead: "Every business starts with an",
    highlight: "idea.",
    note: "We help shape raw concepts into clear creative direction.",
  },
  {
    index: "02",
    lead: "Every idea deserves an",
    highlight: "identity.",
    note: "From typography to tone, we craft visuals people remember.",
  },
  {
    index: "03",
    lead: "Every identity deserves an",
    highlight: "experience.",
    note: "We turn static brands into living, interactive digital moments.",
  },
];

const tickerItems = [
  "Brand Identity",
  "Web Design",
  "Digital Menus",
  "Mini Experiences",
  "Motion & Reels",
  "Social Campaigns",
  "Digital Invitations",
  "E-Commerce",
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.08 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="pill-header">
        <nav className="nav-group" aria-label="Primary left">
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
        </nav>

        <a className="nav-brand" href="#home" aria-label="Webdot home">
          <span className="brand-wordmark">Web.</span>
        </a>

        <div className="nav-group nav-group-right">
          <a href="#showcase">Showcase</a>
          <a href="#signature">Experience</a>
          <a className="nav-pill-cta" href="#contact">
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {menuOpen && (
        <div className="mobile-drawer">
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#showcase" onClick={() => setMenuOpen(false)}>Showcase</a>
          <a href="#signature" onClick={() => setMenuOpen(false)}>Experience</a>
          <a className="nav-pill-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </div>
      )}
    </>
  );
}

function HeroSection() {
  return (
    <section className="hero-wrapper" id="home">
      <Header />

      <div className="hero-inner">
        <motion.div
          className="hero-headline-wrap"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.08 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-burst-left" aria-hidden="true">
            <Asterisk size={48} strokeWidth={1.8} />
          </span>
          <h1 className="hero-title text-balance">
            Empowering Ideas Through{" "}
            <span className="lime-highlight">Creative</span> Solutions
          </h1>
          <span className="hero-burst-right" aria-hidden="true">
            <Sparkles size={32} strokeWidth={1.8} />
          </span>
        </motion.div>

        <div className="hero-stage-grid">
          <motion.div
            className="hero-left-col"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="hero-desc">
              From web development to brand identity, Webdot turns ideas into bold identities and engaging digital experiences.
            </p>
            <a className="hero-outline-pill" href="#services">
              Elevate Your Brand <ArrowRight size={15} />
            </a>
          </motion.div>

          <motion.div
            className="hero-center-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-studio-card">
              <div className="studio-card-topbar">
                <div className="studio-dots">
                  <span /><span /><span />
                </div>
                <span>webdot.studio</span>
                <span>WD—001</span>
              </div>
              <div className="studio-card-body">
                <span className="studio-card-tag">
                  <Asterisk size={12} /> Independent Creative Studio
                </span>
                <h2 className="studio-card-headline">
                  From an idea to an <span>experience.</span>
                </h2>
                <p className="studio-card-sub">
                  Business solutions, creative studio craft, and mini digital experiences — built under one roof.
                </p>
              </div>
            </div>

            <div className="hero-dual-cta">
              <a className="cta-lime-pill" href={whatsappUrl} target="_blank" rel="noreferrer">
                Start Your Project <ArrowUpRight size={15} />
              </a>
              <a className="cta-dark-pill" href="#showcase">
                Explore Work
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-right-col"
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.08 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-stars" aria-label="5 out of 5 studio rating">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} size={16} fill="currentColor" strokeWidth={1.5} />
              ))}
            </div>
            <div className="hero-stat-big">3 Divisions</div>
            <div className="hero-stat-sub">
              Brand · Design · Digital<br />Crafted for modern teams
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MetricsBar() {
  return (
    <section className="metrics-section">
      <div className="container-shell">
        <Reveal>
          <div className="metrics-bar">
            {metrics.map((item) => (
              <div className="metric-item" key={item.label}>
                <span className="metric-value">{item.value}</span>
                <span className="metric-label">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="container-shell">
        <Reveal className="about-header">
          <h2 className="section-title">
            Turning Ideas Into<br />
            <span className="lime-pill-word">Masterpieces</span>
          </h2>
          <p className="about-copy">
            We may be a focused studio, but our creativity knows no bounds. By staying agile and working hand-in-hand with our clients, Webdot transforms raw ideas into cutting-edge designs and digital experiences that make a lasting impression.
          </p>
        </Reveal>

        <div className="about-cards-grid">
          <Reveal>
            <div className="about-card about-card-wide">
              <div className="about-card-visual">
                <div className="mini-frame-tile">
                  <Layers size={18} color="#eaff00" />
                  <strong>01 · Strategy</strong>
                  <span>Building brands and positioning businesses for growth.</span>
                </div>
                <div className="mini-frame-tile">
                  <Palette size={18} color="#eaff00" />
                  <strong>02 · Identity</strong>
                  <span>Designing visual systems that leave an unmistakable mark.</span>
                </div>
                <div className="mini-frame-tile">
                  <Sparkles size={18} color="#eaff00" />
                  <strong>03 · Digital</strong>
                  <span>Turning everyday moments into interactive experiences.</span>
                </div>
              </div>

              <div className="about-lime-banner">
                <span>Webdot — A Creative Digital Agency</span>
                <ArrowUpRight size={20} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="about-card about-card-tall">
              <span className="idea-sketch-badge">
                <Asterisk size={13} /> Idea in Motion
              </span>
              <p className="about-tall-quote">
                One idea. A whole world of ways to <span>bring it to life.</span>
              </p>
              <div className="about-tall-meta">
                <span>BRAND / DESIGN / DIGITAL</span>
                <span>EST. WEBDOT</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section className="services-section" id="services">
      <div className="container-shell">
        <Reveal>
          <div className="services-container">
            <div className="services-side-tab" aria-hidden="true">
              WHAT WE DO
            </div>

            <div className="services-left">
              <div>
                <h2 className="section-title">
                  Our <span className="lime-pill-word">Services</span>
                </h2>
                <p className="services-subtitle">
                  We offer a focused range of creative and digital services designed to help your brand stand out.
                </p>
              </div>

              <div className="service-list" role="tablist" aria-label="Webdot Services">
                {services.map((service, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={service.number}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`service-pill-btn${isActive ? " active" : ""}`}
                      onClick={() => setActiveIndex(index)}
                    >
                      <span className="service-pill-left">
                        <span className="service-num">{service.number}</span>
                        <span className="service-name">{service.name}</span>
                      </span>
                      <span className="service-arrow">
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="service-preview-card" role="tabpanel">
              <div>
                <span className="preview-badge">{activeService.badge}</span>
                <h3 className="preview-title">{activeService.name}</h3>
                <p className="preview-desc">{activeService.description}</p>
              </div>

              <div className="preview-tags">
                {activeService.tags.map((tag) => (
                  <span className="preview-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="services-right-stack">
              <a className="stack-card-dark" href="#signature">
                <p>Ever wondered how a simple poster becomes an interactive mini-site?</p>
                <div className="stack-action-row">
                  <span>See how we work</span>
                  <span className="circle-icon-btn">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>

              <a
                className="stack-card-lime"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <p>Looking for design &amp; web experts who can bring your vision to life?</p>
                <div className="stack-action-row">
                  <span>Meet our studio</span>
                  <span className="circle-icon-btn">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function StatementDivider() {
  return (
    <section className="statement-strip" aria-label="Studio mantra">
      <div className="container-shell">
        <Reveal>
          <div className="statement-text">
            <span>Innovate</span>
            <span className="statement-spark" aria-hidden="true">
              <Sparkles size={32} fill="currentColor" />
            </span>
            <span>Inspire</span>
            <span className="statement-spark" aria-hidden="true">
              <Sparkles size={32} fill="currentColor" />
            </span>
            <span>Create</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ShowcaseSection() {
  return (
    <section className="showcase-section" id="showcase">
      <div className="container-shell">
        <Reveal className="showcase-header">
          <h2 className="section-title">
            What We <span className="lime-pill-word">Create</span>
          </h2>
          <a className="showcase-cta-pill" href={whatsappUrl} target="_blank" rel="noreferrer">
            Start a Project
            <span className="showcase-cta-dot">
              <ArrowUpRight size={14} />
            </span>
          </a>
        </Reveal>

        <div className="creations-grid">
          {creations.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={(index % 3) * 0.07}>
                <article className="creation-white-card">
                  <div className="creation-card-top">
                    <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                      <div className="creation-icon-badge">
                        <Icon size={22} strokeWidth={2} />
                      </div>
                      <div className="creation-card-title">
                        <h3>{item.title}</h3>
                        <span>{item.subtitle}</span>
                      </div>
                    </div>
                    <a
                      className="creation-card-arrow"
                      href="#contact"
                      aria-label={`Inquire about ${item.title}`}
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  </div>
                  <p className="creation-card-desc">{item.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SignatureSection() {
  const [transformed, setTransformed] = useState(false);

  return (
    <section className="signature-section" id="signature">
      <div className="container-shell">
        <Reveal>
          <div className="signature-card">
            <div>
              <div className="signature-kicker">
                <Asterisk size={14} /> A little Webdot thinking
              </div>
              <h2 className="section-title">
                Not just a poster.<br />
                <span className="lime-pill-word">An experience.</span>
              </h2>
              <p className="signature-desc">
                One design, more possibilities. We turn static posters and announcements into living mini-sites built for RSVPs, tickets, menus, and moments.
              </p>
              <button
                type="button"
                className="cta-lime-pill"
                aria-pressed={transformed}
                onClick={() => setTransformed((prev) => !prev)}
              >
                {transformed ? "Reset Preview" : "See the Transformation"}
                <ArrowRight size={15} />
              </button>
            </div>

            <div className="signature-stage">
              <div
                className="poster-panel"
                style={{
                  transform: transformed ? "scale(0.96)" : "scale(1)",
                  opacity: transformed ? 0.85 : 1,
                }}
              >
                <small>01 · THE POSTER</small>
                <strong>
                  GOOD<br />things<br />ARE<br />GROWING.
                </strong>
                <small>SPRING MARKET · 2026</small>
              </div>

              <div className={`minisite-panel${transformed ? " active" : ""}`}>
                <div className="minisite-top">
                  <span>02 · MINI-SITE</span>
                  <span>LIVE</span>
                </div>
                <div>
                  <h4>Come for the good stuff.</h4>
                  <p>Interactive schedule, RSVP pass, location map, and instant sharing in one link.</p>
                </div>
                <a className="minisite-btn" href="#contact">
                  Get a Mini-Site <ArrowUpRight size={13} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className="philosophy-section">
      <div className="container-shell">
        <div className="philosophy-grid">
          {philosophyLines.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.08}>
              <div className="philosophy-card">
                <div className="philosophy-card-top">
                  <span className="philosophy-num">PHILOSOPHY / {item.index}</span>
                  <span className="philosophy-quote-mark" aria-hidden="true">“</span>
                </div>
                <p>
                  {item.lead} <span>{item.highlight}</span>
                </p>
                <span style={{ fontSize: "13px", color: "var(--muted-light)", lineHeight: 1.55 }}>
                  {item.note}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TickerStrip() {
  const repeated = [...tickerItems, ...tickerItems];
  return (
    <Reveal>
      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker-track">
          {repeated.map((label, idx) => (
            <span className="ticker-item" key={`${label}-${idx}`}>
              {label}
              <span className="ticker-dot" />
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function ContactFooterSection() {
  const [emailInput, setEmailInput] = useState("");

  const handleQuickStart = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const userEmail = emailInput.trim();
    window.open(buildGmailComposeUrl(userEmail), "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container-shell">
        <Reveal>
          <div className="prefooter-cta">
            <div>
              <h2 className="prefooter-title">Get in Touch Today!</h2>
              <p className="prefooter-sub">
                Ready to transform your idea into an exceptional digital experience? Whether you&apos;re launching a brand or refreshing your web presence, we&apos;re one message away.
              </p>
              <form className="inline-cta-form" onSubmit={handleQuickStart}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email to start..."
                  aria-label="Your email address"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                />
                <button type="submit" className="cta-lime-pill">
                  Get Started <ArrowUpRight size={14} />
                </button>
              </form>
            </div>

            <div className="prefooter-right-card">
              <a className="prefooter-contact-row" href={whatsappUrl} target="_blank" rel="noreferrer">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  <MessageCircle size={18} color="#eaff00" /> Chat on WhatsApp
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {whatsappDisplay} <ArrowUpRight size={15} />
                </span>
              </a>
              <a
                className="prefooter-contact-row"
                href={buildGmailComposeUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  <Mail size={18} color="#eaff00" /> Send an Email
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {emailAddress} <ArrowUpRight size={15} />
                </span>
              </a>
              <a className="prefooter-contact-row" href={detailedWebsiteUrl} target="_blank" rel="noreferrer">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                  <Globe size={18} color="#eaff00" /> Detailed Website
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  web-dot.vercel.app <ArrowUpRight size={15} />
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        <footer className="lime-footer">
          <div className="footer-top-grid">
            <div>
              <span className="brand-wordmark">Web.</span>
              <p className="footer-brand-desc">
                From an idea to an identity. From an identity to an experience.
              </p>
            </div>

            <div className="footer-col">
              <h4>Studio</h4>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#about">About Us</a>
                <a href="#services">Services</a>
                <a href="#showcase">Showcase</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              <div className="footer-links">
                <a href="#services">Business Solutions</a>
                <a href="#services">Creative Studio</a>
                <a href="#services">Websites &amp; Shops</a>
                <a href="#signature">Mini Experiences</a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Connect</h4>
              <div className="footer-links">
                <a href={buildGmailComposeUrl()} target="_blank" rel="noreferrer">
                  {emailAddress}
                </a>
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  {whatsappDisplay}
                </a>
                <a
                  href={detailedWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}
                >
                  Detailed Website <ArrowUpRight size={14} />
                </a>
                <a href="#home">Back to top ↑</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© Webdot 2026. All rights reserved.</span>
            <span>Brand · Design · Digital Experiences</span>
          </div>
        </footer>
      </div>
    </section>
  );
}

const INTRO_COLS = 12;
const INTRO_ROWS = 8;
const INTRO_PIXEL_COUNT = INTRO_COLS * INTRO_ROWS;

function getPixelDelayMs(index: number) {
  const col = index % INTRO_COLS;
  const row = Math.floor(index / INTRO_COLS);
  const dx = (col - (INTRO_COLS - 1) / 2) / (INTRO_COLS / 2);
  const dy = (row - (INTRO_ROWS - 1) / 2) / (INTRO_ROWS / 2);
  const radial = Math.sqrt(dx * dx + dy * dy);
  const jitter = ((index * 37 + row * 13) % 11) * 24;
  return Math.round(radial * 320 + jitter);
}

function IntroCurtain({ onFinish }: { onFinish: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      onFinish();
      return undefined;
    }

    document.body.classList.add("intro-active");
    const leaveTimer = window.setTimeout(() => setLeaving(true), 200);
    const finishTimer = window.setTimeout(() => {
      document.body.classList.remove("intro-active");
      onFinish();
    }, 1250);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(finishTimer);
      document.body.classList.remove("intro-active");
    };
  }, [onFinish, shouldReduceMotion]);

  return (
    <div
      className={`intro-screen${leaving ? " intro-screen-leaving" : ""}`}
      aria-hidden="true"
    >
      {Array.from({ length: INTRO_PIXEL_COUNT }, (_, index) => (
        <div
          key={index}
          className="intro-pixel"
          style={{ transitionDelay: `${getPixelDelayMs(index)}ms` }}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const [introComplete, setIntroComplete] = useState(false);
  const completeIntro = useCallback(() => setIntroComplete(true), []);
  const { scrollYProgress } = useScroll();

  return (
    <MotionConfig reducedMotion="user">
      {!introComplete && <IntroCurtain onFinish={completeIntro} />}
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <main
        className="page-shell"
        id="top"
        onCopy={(event) => {
          if (
            !(
              event.target instanceof HTMLInputElement ||
              event.target instanceof HTMLTextAreaElement
            )
          ) {
            event.preventDefault();
          }
        }}
        onCut={(event) => {
          if (
            !(
              event.target instanceof HTMLInputElement ||
              event.target instanceof HTMLTextAreaElement
            )
          ) {
            event.preventDefault();
          }
        }}
      >
        <HeroSection />
        <MetricsBar />
        <AboutSection />
        <ServicesSection />
        <StatementDivider />
        <ShowcaseSection />
        <SignatureSection />
        <PhilosophySection />
        <TickerStrip />
        <ContactFooterSection />
      </main>
    </MotionConfig>
  );
}
