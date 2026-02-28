"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import RotatingText from "./RotatingText";
import dynamic from "next/dynamic";
import LightRays from "./LightRays";
import TargetCursor from "./TargetCursor";
import Ballpit from './Ballpit'


const PDFViewer = dynamic(() => import("./PDFViewer"), { ssr: false });

// ============================================================================
// DUTHEESH C. KARUNARATHNE — PORTFOLIO v5.0
// Vibrant Colorful Edition — HR Magnet
// ============================================================================

// Vibrant warm palette — approachable yet professional
const CORAL = "#FF6B6B";
const SUNSET = "#FF8E53";
const VIOLET = "#845EC2";
const TEAL = "#00C9A7";
const SKY = "#4D8AF0";
const PINK = "#F472B6";
const GOLD = "#FBBF24";
const LIME = "#34D399";

const BG = "#FFFBF7"; // warm white
const TEXT = "#1A1A2E";
const MUTED = "#6B7280";
const CARD_BG = "#FFFFFF";

const GRADIENT_PRIMARY = "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 50%, #FBBF24 100%)";
const GRADIENT_HERO = "linear-gradient(135deg, #1A1A2E 0%, #16213E 30%, #0F3460 60%, #533483 100%)";
const GRADIENT_ACCENT = "linear-gradient(135deg, #845EC2 0%, #4D8AF0 100%)";
const GRADIENT_WARM = "linear-gradient(135deg, #FF6B6B 0%, #F472B6 100%)";
const GRADIENT_COOL = "linear-gradient(135deg, #00C9A7 0%, #4D8AF0 100%)";

const TAG_COLORS = {
  PRODUCTION: { bg: "#DCFCE7", text: "#166534", border: "#BBF7D0" },
  "IN PROGRESS": { bg: "#FEF3C7", text: "#92400E", border: "#FDE68A" },
  FREELANCE: { bg: "#EDE9FE", text: "#5B21B6", border: "#DDD6FE" },
  "TEAM LEAD": { bg: "#FFE4E6", text: "#9F1239", border: "#FECDD3" },
};

const PROJECTS = [
  { title: "AIM Academy", tag: "PRODUCTION", desc: "Full-stack e-learning platform serving 200+ students with PayHere payments, 2FA auth, and 40+ REST endpoints across 12 data models.", tech: ["Next.js 14", "NestJS", "PostgreSQL", "Prisma", "PayHere"], link: "https://aimacademy.lk", metric: "200+", metricLabel: "students", year: "2024", color: TEAL },
  { title: "StudyHive", tag: "IN PROGRESS", desc: "Real-time virtual study rooms with shared Pomodoro timers, live chat, leaderboards. WebSocket architecture with Redis pub/sub.", tech: ["Next.js 14", "NestJS", "PostgreSQL", "Redis", "Socket.io"], link: "https://github.com/DutheeshChelaka/StudyNest", metric: "Real-time", metricLabel: "collab", year: "2025", color: VIOLET },
  { title: "Premier Scales", tag: "FREELANCE", desc: "Repair management system that reduced manual processing by 40% and improved tracking accuracy by 30%. Mentored a junior developer.", tech: ["Laravel", "MongoDB", "Jest", "Docker"], link: "https://github.com/DutheeshChelaka/premier-scales", metric: "-40%", metricLabel: "manual work", year: "2024", color: CORAL },
  { title: "SROW", tag: "FREELANCE", desc: "E-commerce clothing store with Stripe Checkout and webhook processing. Payment completion up 25%, reconciliation down 50%.", tech: ["React", "Node.js", "Express", "Stripe"], link: "https://github.com/DutheeshChelaka/srow", metric: "+25%", metricLabel: "payments", year: "2023", color: SUNSET },
  { title: "Rapid Rent", tag: "TEAM LEAD", desc: "AI-powered vehicle rental platform. Led 4-member Agile team. OpenAI recommendations improved conversion by 20%.", tech: ["React", "Express.js", "PostgreSQL", "OpenAI API"], link: "https://github.com/DutheeshChelaka/rapid-rent", metric: "+20%", metricLabel: "conversion", year: "2024", color: SKY },
];

const CAT_ICONS = {
  Frontend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  ),
  Backend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><circle cx="6" cy="6" r="1" fill="currentColor"/><circle cx="6" cy="18" r="1" fill="currentColor"/></svg>
  ),
  Database: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
  ),
  "DevOps & Cloud": (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>
  ),
};

const CAT_GRADIENTS = {
  Frontend: "linear-gradient(135deg, #FF6B6B, #FF8E53)",
  Backend: "linear-gradient(135deg, #845EC2, #4D8AF0)",
  Database: "linear-gradient(135deg, #00C9A7, #34D399)",
  "DevOps & Cloud": "linear-gradient(135deg, #F472B6, #FBBF24)",
};

const TECH_STACK = [
  { category: "Frontend", items: [
    { name: "React", color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
    { name: "Next.js", color: "#000000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
    { name: "TypeScript", color: "#3178C6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
    { name: "JavaScript", color: "#F7DF1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
    { name: "Tailwind", color: "#06B6D4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
    { name: "HTML5", color: "#E34F26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
    { name: "CSS3", color: "#1572B6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  ]},
  { category: "Backend", items: [
    { name: "Node.js", color: "#339933", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
    { name: "NestJS", color: "#E0234E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg" },
    { name: "Express", color: "#000000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
    { name: "Laravel", color: "#FF2D20", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg" },
    { name: "PHP", color: "#777BB4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
    { name: "Spring", color: "#6DB33F", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg" },
  ]},
  { category: "Database", items: [
    { name: "PostgreSQL", color: "#4169E1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
    { name: "MongoDB", color: "#47A248", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
    { name: "MySQL", color: "#4479A1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
    { name: "Redis", color: "#DC382D", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
    { name: "Firebase", color: "#FFCA28", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
    { name: "Prisma", color: "#2D3748", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" },
  ]},
  { category: "DevOps & Cloud", items: [
    { name: "Docker", color: "#2496ED", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
    { name: "AWS", color: "#FF9900", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    { name: "GCP", color: "#4285F4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
    { name: "Vercel", color: "#000000", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" },
    { name: "Actions", color: "#2088FF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
    { name: "Git", color: "#F05032", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
    { name: "Jest", color: "#C21325", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" },
  ]},
];

const EXPERIENCE = [
  { role: "Freelance Full-Stack Developer", company: "Self-employed", period: "2022 – Present", color: CORAL, highlights: ["Shipped 4 production web apps for real paying clients", "Built AIM Academy — serving 200+ active students", "Integrated payment gateways (PayHere, Stripe) with webhook automation", "Mentored junior developers on REST API design and testing"] },
  { role: "Electronics Repair Technician", company: "Premier Scales Pvt Ltd", period: "2023 (8 months)", color: VIOLET, highlights: ["Circuit-level repairs including PCB fault fixing and soldering", "Domain knowledge that later informed the Premier Scales software project"] },
];

const CERTIFICATES = [
  { title: "JavaScript - The Complete Guide 2024", issuer: "Udemy", date: "January 2025", pdf: "/certificates/Udemy-JavaScript-Complete-Guide-2024-Dutheesh-Jan2025.pdf", thumbnail: "/certificates/thumbnails/js-complete-guide-thumbnail.png", link: "https://ude.my/UC-55ebb397-430a-4625-9434-e34cb2e623f4/", color: GOLD },
  { title: "MERN Fullstack Guide", issuer: "Udemy", date: "July 2024", pdf: "/certificates/Udemy-MERN-Fullstack-Dutheesh-July2024.pdf", thumbnail: "/certificates/thumbnails/mern-fullstack-thumbnail.png", link: "https://ude.my/UC-b13099-75f4-4781-91e8-378beb77f4c5/", color: TEAL },
  { title: "Google Cloud Fundamentals", issuer: "Coursera (Google Cloud)", date: "August 2025", pdf: "/certificates/Coursera-Google-Cloud-Fundamentals-Dutheesh-Aug2025.pdf", thumbnail: "/certificates/thumbnails/google-cloud-thumbnail.png", link: "https://coursera.org/verify/L1NWRL73TD8F", color: SKY },
  { title: "AI For Everyone", issuer: "Coursera (DeepLearning.AI)", date: "December 2025", pdf: "/certificates/Coursera-Andrew-Ng-AI-For-Everyone-Dutheesh-2025.pdf", thumbnail: "/certificates/thumbnails/ai-for-everyone-thumbnail.png", link: "https://coursera.org/verify/Z9ZY2SGE8F9G", color: VIOLET },
];

// ── Responsive hook ──────────────────────────────────────────
function useIsMobile(breakpoint = 768) {
  const [m, setM] = useState(false);
  useEffect(() => {
    const check = () => setM(window.innerWidth < breakpoint);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [breakpoint]);
  return m;
}

// ── FADE SECTION ─────────────────────────────────────────────
function FadeSection({ children, delay = 0, direction = "up", style = {} }) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setV(true), { threshold: 0.08 }); obs.observe(el); return () => obs.disconnect(); }, []);
  const t = { up: "translateY(50px)", down: "translateY(-50px)", left: "translateX(50px)", right: "translateX(-50px)" };
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translate(0)" : t[direction], transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`, willChange: "opacity, transform", ...style }}>{children}</div>;
}

// ── COLORFUL BUTTON ──────────────────────────────────────────
function ColorButton({ children, href, gradient = GRADIENT_PRIMARY, style = {}, ariaLabel }) {
  const ref = useRef(null);
  const [o, setO] = useState({ x: 0, y: 0 });
  const [h, setH] = useState(false);
  const Tag = href ? "a" : "button";
  return (
    <Tag ref={ref} href={href} target={href ? "_blank" : undefined} rel={href ? "noopener noreferrer" : undefined} aria-label={ariaLabel || (typeof children === "string" ? children : undefined)} data-hover
      onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setO({ x: (e.clientX - r.left - r.width / 2) * 0.12, y: (e.clientY - r.top - r.height / 2) * 0.12 }); }}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => { setO({ x: 0, y: 0 }); setH(false); }}
      style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "14px 32px", border: "none", borderRadius: 50,
        color: "#fff", background: gradient,
        fontSize: 14, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
        letterSpacing: 0.5, textTransform: "uppercase", textDecoration: "none",
        cursor: "pointer",
        transform: `translate(${o.x}px, ${o.y}px) scale(${h ? 1.05 : 1})`,
        boxShadow: h ? "0 12px 40px rgba(255,107,107,0.3)" : "0 4px 16px rgba(255,107,107,0.15)",
        transition: "transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s",
        whiteSpace: "nowrap", ...style,
      }}
    >{children}</Tag>
  );
}

function OutlineButton({ children, href, color = CORAL, style = {}, ariaLabel }) {
  const [h, setH] = useState(false);
  const Tag = href ? "a" : "button";
  return (
    <Tag href={href} target={href ? "_blank" : undefined} rel={href ? "noopener noreferrer" : undefined} aria-label={ariaLabel} data-hover
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        padding: "12px 28px", border: `2px solid ${color}`, borderRadius: 50,
        color: h ? "#fff" : color, background: h ? color : "transparent",
        fontSize: 13, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600,
        letterSpacing: 0.5, textTransform: "uppercase", textDecoration: "none",
        cursor: "pointer",
        transform: h ? "scale(1.03)" : "scale(1)",
        transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
        whiteSpace: "nowrap", ...style,
      }}
    >{children}</Tag>
  );
}

// ── LOADER ───────────────────────────────────────────────────
function Loader({ onComplete }) {
  const [p, setP] = useState(0);
  const [exit, setExit] = useState(false);
  useEffect(() => {
    const iv = setInterval(() => { setP((v) => { if (v >= 100) { clearInterval(iv); setTimeout(() => setExit(true), 300); setTimeout(onComplete, 800); return 100; } return Math.min(v + Math.floor(Math.random() * 10) + 5, 100); }); }, 50);
    return () => clearInterval(iv);
  }, [onComplete]);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100000, background: BG, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: exit ? "translateY(-100%)" : "translateY(0)", transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)" }}>
      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "clamp(28px,6vw,64px)", fontWeight: 800, letterSpacing: -1, marginBottom: 32 }}>
        {"DUTHEESH".split("").map((ch, i) => {
          const colors = [CORAL, SUNSET, GOLD, TEAL, SKY, VIOLET, PINK, CORAL];
          return <span key={i} style={{ display: "inline-block", color: p > i * 14 ? colors[i] : `${MUTED}30`, opacity: p > i * 14 ? 1 : 0.3, transition: `all 0.4s ease-out ${i * 0.05}s` }}>{ch}</span>;
        })}
      </div>
      <div style={{ width: "min(240px, 60vw)", height: 6, background: `${MUTED}15`, borderRadius: 6, overflow: "hidden" }}>
        <div style={{ width: `${p}%`, height: "100%", background: GRADIENT_PRIMARY, borderRadius: 6, transition: "width 0.2s" }} />
      </div>
      <div style={{ marginTop: 16, fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: MUTED, fontWeight: 500 }}>{p}%</div>
    </div>
  );
}

// ── FLOATING SHAPES (decorative) ─────────────────────────────
function FloatingShapes() {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: `${CORAL}08`, animation: "floatBlob 20s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: -150, left: -150, width: 500, height: 500, borderRadius: "50%", background: `${VIOLET}06`, animation: "floatBlob 25s ease-in-out infinite reverse" }} />
      <div style={{ position: "absolute", top: "40%", left: "60%", width: 300, height: 300, borderRadius: "50%", background: `${TEAL}05`, animation: "floatBlob 18s ease-in-out infinite 5s" }} />
    </div>
  );
}

// ── SCROLL GRADIENT BACKGROUND ───────────────────────────────
function ScrollGradientBG() {
  const ref = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!ref.current || typeof window === "undefined") return;
      const totalHeight = (document.body.scrollHeight || 1) - (window.innerHeight || 1);
      const progress = totalHeight > 0 ? Math.min(Math.max(window.scrollY / totalHeight, 0), 1) : 0;

      // Warm → Peach → Cool Blue → Mint → Violet → Warm
      const stops = [
        [255, 251, 247], // #FFFBF7 warm white
        [255, 243, 235], // warm peach
        [237, 242, 255], // cool blue tint
        [235, 255, 245], // mint fresh
        [243, 237, 255], // soft violet
        [255, 248, 242], // back to warm
      ];

      const len = stops.length;
      if (len < 2) return;
      const segment = progress * (len - 1);
      const idx = Math.min(Math.floor(segment), len - 2);
      const t = segment - idx;
      const s1 = stops[idx];
      const s2 = stops[idx + 1];
      if (!s1 || !s2) return;
      const r = Math.round(s1[0] + (s2[0] - s1[0]) * t);
      const g = Math.round(s1[1] + (s2[1] - s1[1]) * t);
      const b = Math.round(s1[2] + (s2[2] - s1[2]) * t);

      ref.current.style.background = `rgb(${r},${g},${b})`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} style={{
      position: "fixed", inset: 0, zIndex: -1,
      pointerEvents: "none",
      background: BG,
    }} />
  );
}

// ── SECTION LABEL ────────────────────────────────────────────
function SectionLabel({ number, label, color = CORAL }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}12`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: color }}>{number}</div>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: color, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>{label}</span>
      <div style={{ width: 40, height: 2, background: `${color}30`, borderRadius: 2 }} />
    </div>
  );
}

// ── NAV ──────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = useIsMobile(900);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const close = () => setMenuOpen(false);
      window.addEventListener("scroll", close);
      return () => window.removeEventListener("scroll", close);
    }
  }, [menuOpen]);

  const links = ["About", "Stack", "Work", "Experience", "Certifications", "Contact"];
  const linkColors = [CORAL, SUNSET, VIOLET, TEAL, SKY, PINK];

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 9990,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: scrolled ? "12px 24px" : "20px 24px",
        background: scrolled ? "rgba(255,251,247,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? `1px solid rgba(0,0,0,0.05)` : "none",
        transition: "all 0.3s ease",
      }}>
        <a href="#hero" style={{ textDecoration: "none" }} aria-label="Home">
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: 22, letterSpacing: -0.5, transition: "color 0.3s" }}>
            <span style={{ color: scrolled ? TEXT : "#fff" }}>D</span>
            <span style={{ background: GRADIENT_PRIMARY, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>.</span>
          </span>
        </a>

        {isMobile ? (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8, zIndex: 9999 }}
          >
            <div style={{ width: 26, display: "flex", flexDirection: "column", gap: menuOpen ? 0 : 6, alignItems: "flex-end" }}>
              <div style={{ width: 26, height: 2.5, borderRadius: 2, background: menuOpen ? CORAL : (scrolled ? TEXT : "#fff"), transition: "all 0.3s", transform: menuOpen ? "rotate(45deg) translateY(1px)" : "rotate(0)", transformOrigin: "center" }} />
              <div style={{ width: 18, height: 2.5, borderRadius: 2, background: menuOpen ? CORAL : (scrolled ? TEXT : "#fff"), transition: "all 0.3s", opacity: menuOpen ? 0 : 1 }} />
              <div style={{ width: 26, height: 2.5, borderRadius: 2, background: menuOpen ? CORAL : (scrolled ? TEXT : "#fff"), transition: "all 0.3s", transform: menuOpen ? "rotate(-45deg) translateY(-1px)" : "rotate(0)", transformOrigin: "center" }} />
            </div>
          </button>
        ) : (
          <div style={{ display: "flex", gap: 28, alignItems: "center" }}>
            {links.map((l, i) => (
              <a key={l} href={`#${l.toLowerCase()}`}
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: scrolled ? MUTED : "rgba(255,255,255,0.75)", textDecoration: "none", letterSpacing: 0.5, fontWeight: 500, transition: "color 0.2s", position: "relative" }}
                onMouseEnter={(e) => (e.target.style.color = linkColors[i])}
                onMouseLeave={(e) => (e.target.style.color = scrolled ? MUTED : "rgba(255,255,255,0.75)")}
              >{l}</a>
            ))}
          </div>
        )}
      </nav>

      {isMobile && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 9985,
          background: "rgba(255,251,247,0.98)", backdropFilter: "blur(24px)",
          display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 36,
          opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "all" : "none",
          transition: "opacity 0.3s ease",
        }}>
          {links.map((l, i) => (
            <a key={l} href={`#${l.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Syne', sans-serif", fontSize: 32, fontWeight: 700, color: TEXT, textDecoration: "none",
                opacity: menuOpen ? 1 : 0, transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                transition: `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s`,
              }}
              onMouseEnter={(e) => (e.target.style.color = linkColors[i])}
              onMouseLeave={(e) => (e.target.style.color = TEXT)}
            >{l}</a>
          ))}
        </div>
      )}
    </>
  );
}

// ── HERO ─────────────────────────────────────────────────────
function Hero() {
  const isMobile = useIsMobile();
  return (
    <section id="hero" style={{
      minHeight: "100vh", position: "relative", display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "center", textAlign: "center",
      padding: isMobile ? "0 20px" : "0 32px", background: GRADIENT_HERO, overflow: "hidden",
    }}>
      {/* Ballpit background */}
      <div style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        pointerEvents: "none"
      }}>
        <Ballpit
          count={100}
          gravity={0.01}
          friction={0.9975}
          wallBounce={0.95}
          followCursor={false}
        />
      </div>

      {/* Colorful gradient orbs */}
      <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "10%", left: "10%", width: isMobile ? 200 : 400, height: isMobile ? 200 : 400, borderRadius: "50%", background: `radial-gradient(circle, ${CORAL}25, transparent 70%)`, animation: "floatBlob 15s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "15%", right: "5%", width: isMobile ? 250 : 500, height: isMobile ? 250 : 500, borderRadius: "50%", background: `radial-gradient(circle, ${VIOLET}20, transparent 70%)`, animation: "floatBlob 20s ease-in-out infinite reverse" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", width: isMobile ? 150 : 300, height: isMobile ? 150 : 300, borderRadius: "50%", background: `radial-gradient(circle, ${TEAL}15, transparent 70%)`, animation: "floatBlob 18s ease-in-out infinite 3s" }} />
      </div>

      {/* Light rays */}
      <div style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}>
        <LightRays raysOrigin="top-center" raysColor="#ffffff" raysSpeed={0.8} lightSpread={0.8}
          rayLength={isMobile ? 3 : 4} followMouse={!isMobile} mouseInfluence={0.15}
          noiseAmount={0.1} distortion={0.2} fadeDistance={1} saturation={1} />
      </div>

      {/* Foreground content */}
      <div style={{ position: "relative", zIndex: 3, width: "100%", maxWidth: 1200, margin: "0 auto" }}>
        <FadeSection delay={0.4}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 24px", borderRadius: 50,
            background: "rgba(255,255,255,0.08)", backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
            marginBottom: isMobile ? 32 : 48,
            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: LIME, boxShadow: `0 0 16px ${LIME}80`, animation: "pulse 1.8s infinite" }} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: isMobile ? 12 : 14, color: "#fff", letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 600 }}>Available for work</span>
          </div>
        </FadeSection>

        <FadeSection delay={0.1}>
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            margin: "0 0 24px 0",
          }}>
            <span style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: isMobile ? "clamp(36px, 12vw, 56px)" : "clamp(52px, 7.5vw, 120px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "0.15em",
              lineHeight: 1,
              textShadow: "0 8px 32px rgba(0,0,0,0.3)",
              display: "block",
              textAlign: "center",
            }}>
              DUTHEESH
            </span>
            <span style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: isMobile ? "clamp(18px, 6vw, 28px)" : "clamp(24px, 3.2vw, 52px)",
              fontWeight: 800,
              letterSpacing: isMobile ? "0.35em" : "0.45em",
              lineHeight: 1,
              marginTop: isMobile ? 8 : 12,
              background: GRADIENT_PRIMARY,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "block",
              textAlign: "center",
            }}>
              KARUNARATHNE
            </span>
          </div>
        </FadeSection>

        <FadeSection delay={0.3}>
          <div style={{ marginTop: isMobile ? 20 : 32, display: "flex", alignItems: "center", justifyContent: "center", gap: isMobile ? 8 : 16, minHeight: 48, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: isMobile ? 14 : 17, color: "rgba(255,255,255,0.6)", letterSpacing: 1, fontWeight: 500 }}>I am a</span>
            <RotatingText texts={["Full-Stack Developer", "Problem Solver", "Creative Builder", "Freelance Engineer"]} mainClassName="rotating-role" staggerFrom="last" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-120%" }} staggerDuration={0.02} splitLevelClassName="overflow-hidden" transition={{ type: "spring", damping: 35, stiffness: 450 }} rotationInterval={2500} />
          </div>
        </FadeSection>

        <FadeSection delay={0.5}>
          <div style={{ marginTop: isMobile ? 48 : 72, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <ColorButton href="#work" gradient={GRADIENT_PRIMARY}>View My Work</ColorButton>
            <OutlineButton href="#contact" color="#fff">Get In Touch</OutlineButton>
          </div>
        </FadeSection>

        <FadeSection delay={0.6}>
          <div style={{ marginTop: isMobile ? 48 : 72 }}>
            <div style={{ width: 1, height: 48, background: "linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)", margin: "0 auto" }} />
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

// ── SPOTLIGHT PHOTO CARD ──────────────────────────────────────
function SpotlightCard({ children, style = {} }) {
  const cardRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: "relative", borderRadius: 20, overflow: "hidden",
        border: `1px solid ${isHovered ? CORAL : "rgba(0,0,0,0.08)"}`,
        background: `linear-gradient(145deg, ${CORAL}08, ${VIOLET}05)`,
        transition: "border-color 0.4s, box-shadow 0.4s, transform 0.4s",
        boxShadow: isHovered ? `0 24px 64px ${CORAL}18` : "0 8px 30px rgba(0,0,0,0.06)",
        transform: isHovered ? "translateY(-6px)" : "translateY(0)",
        ...style,
      }}
    >
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 2,
        background: `radial-gradient(circle 180px at ${mouse.x}px ${mouse.y}px, ${CORAL}20, transparent 70%)`,
        opacity: isHovered ? 1 : 0,
        transition: "opacity 0.3s",
      }} />
      <div style={{
        position: "absolute", inset: -1, borderRadius: 21, zIndex: -1,
        background: isHovered ? GRADIENT_PRIMARY : "transparent",
        transition: "background 0.4s",
        filter: "blur(1px)",
      }} />
      {children}
    </div>
  );
}

// ── ABOUT ────────────────────────────────────────────────────
function About() {
  const isMobile = useIsMobile();

  return (
    <section id="about" style={{ padding: isMobile ? "80px 20px" : "120px 32px", maxWidth: 1100, margin: "0 auto", position: "relative" }}>
      <FloatingShapes />
      <div style={{ position: "relative", zIndex: 1 }}>
        <FadeSection><SectionLabel number="01" label="About" color={CORAL} /></FadeSection>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 2fr", gap: isMobile ? 32 : 72, alignItems: "start" }}>
          <FadeSection delay={0.1} direction="left">
            <SpotlightCard style={{ maxWidth: isMobile ? 300 : "100%", margin: isMobile ? "0 auto" : 0 }}>
              <div style={{ padding: 10 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/photo.jpeg"
                  alt="Dutheesh C. Karunarathne"
                  style={{ width: "100%", height: "auto", objectFit: "cover", borderRadius: 12, display: "block" }}
                />
              </div>
              <div style={{
                padding: "12px 16px 16px",
                background: `linear-gradient(145deg, ${CORAL}08, ${VIOLET}06)`,
              }}>
                <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 700, color: TEXT }}>
                  Dutheesh C. Karunarathne
                </div>
                <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, color: CORAL, fontWeight: 600, marginTop: 2 }}>
                  Full-Stack Developer
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 12, color: MUTED, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}>
                  <span>📍</span> Colombo, Sri Lanka
                </div>
              </div>
            </SpotlightCard>
          </FadeSection>

          <div>
            <FadeSection delay={0.15}>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(32px,4vw,52px)", fontWeight: 800, color: TEXT, lineHeight: 1.1, marginBottom: 28 }}>
                Building reliable<br />
                <span style={{ background: GRADIENT_WARM, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>software solutions</span>.
              </h2>
            </FadeSection>
            <FadeSection delay={0.2}><p style={{ fontFamily: "'Outfit', sans-serif", fontSize: isMobile ? 15 : 17, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>I'm a full-stack developer from <strong style={{ color: TEXT }}>Colombo, Sri Lanka</strong> with 3+ years of freelance experience building production web applications.</p></FadeSection>
            <FadeSection delay={0.25}><p style={{ fontFamily: "'Outfit', sans-serif", fontSize: isMobile ? 15 : 17, color: MUTED, lineHeight: 1.8, marginBottom: 16 }}>Currently pursuing my <strong style={{ color: TEXT }}>BSc (Hons) in IT at SLIIT</strong> while shipping apps that people actually use.</p></FadeSection>
            <FadeSection delay={0.3}><p style={{ fontFamily: "'Outfit', sans-serif", fontSize: isMobile ? 15 : 17, color: MUTED, lineHeight: 1.8, marginBottom: 36 }}>Currently diving deep into <strong style={{ color: TEXT }}>System Design, Kubernetes, and Event-Driven Architecture</strong>.</p></FadeSection>
            <FadeSection delay={0.35}>
              <div style={{ display: "flex", gap: isMobile ? 16 : 24, paddingTop: 28, borderTop: `2px solid ${CORAL}10`, flexWrap: "wrap" }}>
                {[
                  { n: "3+", l: "Years", c: CORAL },
                  { n: "5", l: "Apps Shipped", c: VIOLET },
                  { n: "200+", l: "Users Served", c: TEAL },
                ].map((s, i) => (
                  <div key={i} style={{
                    padding: "20px 28px", borderRadius: 16,
                    background: `${s.c}08`, border: `1px solid ${s.c}15`,
                    textAlign: "center", flex: 1, minWidth: isMobile ? 90 : 120,
                  }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? 32 : 40, fontWeight: 800, color: s.c, lineHeight: 1 }}>{s.n}</div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, color: MUTED, letterSpacing: 0.5, marginTop: 6, fontWeight: 500 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </FadeSection>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── TECH STACK ───────────────────────────────────────────────
function TechIcon({ item }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      data-hover
      style={{
        display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
        padding: "16px 12px", borderRadius: 16, width: 88,
        background: h ? `${item.color}10` : "white",
        border: `1.5px solid ${h ? `${item.color}40` : "rgba(0,0,0,0.04)"}`,
        boxShadow: h ? `0 12px 32px ${item.color}20` : "0 2px 8px rgba(0,0,0,0.03)",
        transform: h ? "translateY(-8px) scale(1.06)" : "translateY(0) scale(1)",
        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
        cursor: "pointer",
      }}
    >
      <div style={{
        width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center",
        borderRadius: 10, background: h ? `${item.color}15` : "#F8FAFC",
        transition: "background 0.3s",
      }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.icon} alt={item.name} width={26} height={26} style={{ filter: h ? "none" : "grayscale(0.3)", transition: "filter 0.3s" }} />
      </div>
      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, color: h ? item.color : MUTED, fontWeight: 600, letterSpacing: 0.3, textAlign: "center", transition: "color 0.3s", lineHeight: 1.2 }}>
        {item.name}
      </span>
    </div>
  );
}

function TechStack() {
  const isMobile = useIsMobile();
  return (
    <section id="stack" style={{ padding: isMobile ? "80px 20px" : "120px 32px", background: "transparent" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeSection><SectionLabel number="02" label="Tech Stack" color={SUNSET} /></FadeSection>
        <FadeSection delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(32px,4vw,52px)", fontWeight: 800, color: TEXT, lineHeight: 1.1, marginBottom: isMobile ? 40 : 56 }}>
            Tools I <span style={{ background: GRADIENT_COOL, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>build</span> with
          </h2>
        </FadeSection>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(2, 1fr)", gap: isMobile ? 24 : 28 }}>
          {TECH_STACK.map((cat, ci) => (
            <FadeSection key={cat.category} delay={0.08 * ci}>
              <div style={{
                background: "rgba(255,255,255,0.8)", backdropFilter: "blur(10px)",
                borderRadius: 20, padding: isMobile ? 20 : 28,
                border: "1px solid rgba(0,0,0,0.04)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
                transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.08)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.03)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: CAT_GRADIENTS[cat.category],
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", boxShadow: `0 4px 12px ${CORAL}20`,
                  }}>
                    {CAT_ICONS[cat.category]}
                  </div>
                  <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 17, fontWeight: 700, color: TEXT }}>
                    {cat.category}
                  </span>
                  <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.05)", marginLeft: 8 }} />
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: isMobile ? "center" : "flex-start" }}>
                  {cat.items.map((item) => <TechIcon key={item.name} item={item} />)}
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── PROJECTS ─────────────────────────────────────────────────
function Projects() {
  const isMobile = useIsMobile();
  return (
    <section id="work" style={{ padding: isMobile ? "80px 20px" : "120px 32px", position: "relative" }}>
      <FloatingShapes />
      <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeSection><SectionLabel number="03" label="Featured Work" color={VIOLET} /></FadeSection>
        <FadeSection delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(32px,4vw,52px)", fontWeight: 800, color: TEXT, lineHeight: 1.1, marginBottom: isMobile ? 32 : 64 }}>
            Selected <span style={{ background: GRADIENT_ACCENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>projects</span>
          </h2>
        </FadeSection>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {PROJECTS.map((p, i) => {
            const tagStyle = TAG_COLORS[p.tag] || TAG_COLORS.PRODUCTION;
            return (
              <FadeSection key={p.title} delay={0.1 + i * 0.06}>
                <div style={{
                  background: CARD_BG, borderRadius: 20, padding: isMobile ? 20 : 28,
                  border: `1px solid rgba(0,0,0,0.04)`,
                  boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
                  height: "100%", display: "flex", flexDirection: "column",
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  position: "relative", overflow: "hidden",
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 20px 60px ${p.color}18`; e.currentTarget.style.transform = "translateY(-6px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${p.color}, ${p.color}60)`, borderRadius: "20px 20px 0 0" }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, marginTop: 4 }}>
                    <span style={{
                      fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, fontWeight: 700,
                      color: tagStyle.text, background: tagStyle.bg,
                      padding: "5px 14px", borderRadius: 50, border: `1px solid ${tagStyle.border}`,
                      letterSpacing: 0.5,
                    }}>{p.tag}</span>
                    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: MUTED, fontWeight: 500 }}>{p.year}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? 22 : 26, fontWeight: 700, color: TEXT, marginBottom: 10 }}>{p.title}</h3>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: MUTED, lineHeight: 1.7, marginBottom: 20, flex: 1 }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                    {p.tech.slice(0, 4).map((t) => (
                      <span key={t} style={{
                        fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, fontWeight: 500,
                        color: p.color, padding: "4px 12px",
                        background: `${p.color}08`, border: `1px solid ${p.color}20`,
                        borderRadius: 50,
                      }}>{t}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid rgba(0,0,0,0.05)`, paddingTop: 18 }}>
                    <div>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 24, fontWeight: 800, color: p.color, lineHeight: 1 }}>{p.metric}</div>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, color: MUTED, marginTop: 2 }}>{p.metricLabel}</div>
                    </div>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" data-hover
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 600,
                        color: "#fff", textDecoration: "none",
                        display: "flex", alignItems: "center", gap: 6,
                        padding: "8px 18px", borderRadius: 50,
                        background: p.color, transition: "all 0.3s",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.gap = "10px"; e.currentTarget.style.boxShadow = `0 4px 16px ${p.color}40`; }}
                      onMouseLeave={(e) => { e.currentTarget.style.gap = "6px"; e.currentTarget.style.boxShadow = "none"; }}
                    >View <span>→</span></a>
                  </div>
                </div>
              </FadeSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── EXPERIENCE ───────────────────────────────────────────────
function Experience() {
  const isMobile = useIsMobile();
  return (
    <section id="experience" style={{ padding: isMobile ? "80px 20px" : "120px 32px", maxWidth: 1000, margin: "0 auto" }}>
      <FadeSection><SectionLabel number="04" label="Experience" color={TEAL} /></FadeSection>
      <FadeSection delay={0.1}>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(32px,4vw,52px)", fontWeight: 800, color: TEXT, lineHeight: 1.1, marginBottom: isMobile ? 40 : 64 }}>
          Where I've <span style={{ background: GRADIENT_COOL, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>worked</span>
        </h2>
      </FadeSection>
      <div style={{ position: "relative", paddingLeft: isMobile ? 28 : 40 }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, background: `linear-gradient(to bottom, ${CORAL}, ${VIOLET}, ${TEAL})`, borderRadius: 4 }} />
        {EXPERIENCE.map((exp, i) => (
          <FadeSection key={i} delay={0.1 * i} direction="right">
            <div style={{ marginBottom: 48, position: "relative" }}>
              <div style={{
                position: "absolute", left: isMobile ? -33 : -45, top: 6,
                width: 14, height: 14, borderRadius: "50%",
                background: exp.color, border: `3px solid ${BG}`,
                boxShadow: `0 0 0 3px ${exp.color}30, 0 4px 12px ${exp.color}20`,
              }} />
              <div style={{
                background: CARD_BG, borderRadius: 16, padding: isMobile ? 20 : 28,
                border: `1px solid rgba(0,0,0,0.04)`,
                boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
                transition: "all 0.3s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 12px 40px ${exp.color}12`; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.03)"; e.currentTarget.style.transform = "translateX(0)"; }}
              >
                <div style={{
                  display: "inline-block", fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 600,
                  color: exp.color, background: `${exp.color}10`, padding: "4px 12px", borderRadius: 50, marginBottom: 10,
                }}>{exp.period}</div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? 20 : 24, fontWeight: 700, color: TEXT, marginBottom: 4 }}>{exp.role}</h3>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, color: MUTED, marginBottom: 16 }}>{exp.company}</div>
                <ul style={{ padding: 0, margin: 0, listStyle: "none" }}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} style={{ fontFamily: "'Outfit', sans-serif", fontSize: isMobile ? 14 : 15, color: MUTED, lineHeight: 1.7, paddingLeft: 24, position: "relative", marginBottom: 6 }}>
                      <span style={{ position: "absolute", left: 0, top: 3, width: 8, height: 8, borderRadius: "50%", background: `${exp.color}20`, border: `2px solid ${exp.color}` }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeSection>
        ))}
        <FadeSection delay={0.2} direction="right">
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: isMobile ? -33 : -45, top: 6,
              width: 14, height: 14, borderRadius: "50%",
              background: SKY, border: `3px solid ${BG}`,
              boxShadow: `0 0 0 3px ${SKY}30, 0 4px 12px ${SKY}20`,
            }} />
            <div style={{
              background: CARD_BG, borderRadius: 16, padding: isMobile ? 20 : 28,
              border: `1px solid rgba(0,0,0,0.04)`,
              boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
            }}>
              <div style={{
                display: "inline-block", fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 600,
                color: SKY, background: `${SKY}10`, padding: "4px 12px", borderRadius: 50, marginBottom: 10,
              }}>2022 – 2026 (Expected)</div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? 20 : 24, fontWeight: 700, color: TEXT, marginBottom: 4 }}>BSc (Hons) Information Technology</h3>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, color: MUTED, marginBottom: 12 }}>SLIIT, Colombo</div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: isMobile ? 14 : 15, color: MUTED, lineHeight: 1.7 }}><strong style={{ color: SKY }}>Coursework:</strong> DSA, Software Engineering, Architecture, Distributed Systems, Database Management, Mobile Dev, Cloud Computing</p>
            </div>
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

// ── CERTIFICATIONS ───────────────────────────────────────────
function Certifications() {
  const isMobile = useIsMobile();
  return (
    <section id="certifications" style={{ padding: isMobile ? "80px 20px" : "120px 32px", background: "transparent" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <FadeSection><SectionLabel number="05" label="Certifications" color={SKY} /></FadeSection>
        <FadeSection delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? "clamp(26px,7vw,38px)" : "clamp(32px,4vw,52px)", fontWeight: 800, color: TEXT, lineHeight: 1.1, marginBottom: isMobile ? 32 : 64 }}>
            Professional <span style={{ background: GRADIENT_ACCENT, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>certifications</span>
          </h2>
        </FadeSection>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(340px, 1fr))", gap: isMobile ? 20 : 32 }}>
          {CERTIFICATES.map((cert, i) => (
            <FadeSection key={cert.title} delay={0.1 + i * 0.06}>
              <div style={{
                background: CARD_BG, borderRadius: 20, padding: isMobile ? 16 : 24,
                border: `1px solid rgba(0,0,0,0.04)`,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)", overflow: "hidden",
                position: "relative",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 20px 60px ${cert.color}15`; e.currentTarget.style.transform = "translateY(-6px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: cert.color }} />
                <PDFViewer pdfUrl={cert.pdf} thumbnail={cert.thumbnail} title={cert.title} />
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? 17 : 20, fontWeight: 700, color: TEXT, margin: "18px 0 6px", textAlign: "center" }}>{cert.title}</h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, color: MUTED, marginBottom: 8, textAlign: "center" }}>{cert.issuer} • {cert.date}</p>
                <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
                  <OutlineButton href={cert.link} color={cert.color} ariaLabel={`Verify ${cert.title}`} style={{ padding: "10px 22px", fontSize: 12 }}>Verify</OutlineButton>
                  <OutlineButton href={cert.pdf} color={MUTED} ariaLabel={`Download ${cert.title}`} style={{ padding: "10px 22px", fontSize: 12 }}>Download</OutlineButton>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CONTACT ──────────────────────────────────────────────────
function Contact() {
  const isMobile = useIsMobile();
  return (
    <section id="contact" style={{
      padding: isMobile ? "80px 20px" : "160px 32px", textAlign: "center",
      background: "linear-gradient(135deg, #1A1A2E 0%, #16213E 40%, #0F3460 70%, #533483 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "20%", left: "-5%", width: 300, height: 300, borderRadius: "50%", background: `radial-gradient(circle, ${CORAL}20, transparent 70%)`, animation: "floatBlob 18s ease-in-out infinite" }} />
        <div style={{ position: "absolute", bottom: "10%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${VIOLET}15, transparent 70%)`, animation: "floatBlob 22s ease-in-out infinite reverse" }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <FadeSection>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 28 }}>
            <div style={{ width: 40, height: 2, background: `rgba(255,255,255,0.2)`, borderRadius: 2 }} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>06 — Contact</span>
            <div style={{ width: 40, height: 2, background: `rgba(255,255,255,0.2)`, borderRadius: 2 }} />
          </div>
        </FadeSection>
        <FadeSection delay={0.1}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", fontSize: isMobile ? "clamp(32px,9vw,48px)" : "clamp(40px,6vw,80px)", fontWeight: 800, color: "#fff", lineHeight: 1.05, marginBottom: 24 }}>
            Let's build<br />
            <span style={{ background: GRADIENT_PRIMARY, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>something great</span>
          </h2>
        </FadeSection>
        <FadeSection delay={0.2}><p style={{ fontFamily: "'Outfit', sans-serif", fontSize: isMobile ? 16 : 18, color: "rgba(255,255,255,0.6)", maxWidth: 500, margin: "0 auto 48px auto", lineHeight: 1.7 }}>Have a project in mind? I'm open to new ideas, freelance opportunities, or collaborations.</p></FadeSection>
        <FadeSection delay={0.3}>
          <div style={{ display: "flex", gap: isMobile ? 12 : 16, justifyContent: "center", flexWrap: "wrap" }}>
            <ColorButton href="mailto:sldckarunarathne@gmail.com" gradient={GRADIENT_PRIMARY} style={{ fontSize: isMobile ? 13 : 14, padding: isMobile ? "12px 24px" : "16px 36px" }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              Email Me
            </ColorButton>
            <OutlineButton href="https://linkedin.com/in/dutheesh-karunarathne" color="#fff" style={{ fontSize: isMobile ? 13 : 14, padding: isMobile ? "12px 24px" : "14px 32px" }}>LinkedIn</OutlineButton>
            <OutlineButton href="https://github.com/DutheeshChelaka" color="#fff" style={{ fontSize: isMobile ? 13 : 14, padding: isMobile ? "12px 24px" : "14px 32px" }}>GitHub</OutlineButton>
          </div>
        </FadeSection>
        <FadeSection delay={0.4}>
          <div style={{ marginTop: 72, fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.35)" }}>
            Colombo, Sri Lanka — 6.9271°N, 79.8612°E
            <div style={{ marginTop: 10, color: "rgba(255,255,255,0.2)" }}>© {new Date().getFullYear()} Dutheesh C. Karunarathne</div>
          </div>
        </FadeSection>
      </div>
    </section>
  );
}

// ── GLOBAL STYLES ────────────────────────────────────────────
function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap');
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body { background: transparent; color: ${TEXT}; font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased; }
      ::selection { background: ${CORAL}; color: #fff; }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: ${BG}; }
      ::-webkit-scrollbar-thumb { background: ${CORAL}; border-radius: 6px; }
      .rotating-role {
        font-family: 'Space Grotesk', sans-serif !important;
        font-size: 14px !important;
        color: #fff !important;
        background: ${GRADIENT_PRIMARY} !important;
        padding: 6px 18px !important;
        border-radius: 50px !important;
        letter-spacing: 0.5px !important;
        text-transform: uppercase !important;
        overflow: hidden !important;
        display: inline-flex !important;
        align-items: center !important;
        white-space: nowrap !important;
        font-weight: 600 !important;
        box-shadow: 0 4px 20px rgba(255,107,107,0.3) !important;
      }
      .rotating-role .text-rotate-element { color: #fff !important; }
      .overflow-hidden { overflow: hidden; }
      section[id] { scroll-margin-top: 80px; }
      @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.6; transform: scale(0.95); } }
      @keyframes floatBlob {
        0%, 100% { transform: translate(0, 0) scale(1); }
        25% { transform: translate(20px, -30px) scale(1.05); }
        50% { transform: translate(-15px, 20px) scale(0.95); }
        75% { transform: translate(25px, 15px) scale(1.03); }
      }

      @media (max-width: 768px) {
        .rotating-role { font-size: 11px !important; padding: 4px 12px !important; }
      }
    `}</style>
  );
}

// ── MAIN ─────────────────────────────────────────────────────
export default function Portfolio() {
  const [loaded, setLoaded] = useState(false);
  const done = useCallback(() => setLoaded(true), []);

  return (
    <>
      <GlobalStyles />
      <ScrollGradientBG />
      {!loaded && <Loader onComplete={done} />}
      <TargetCursor
        targetSelector="a, button, [data-hover]"
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />
      <Nav />
      <main>
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
    </>
  );
}