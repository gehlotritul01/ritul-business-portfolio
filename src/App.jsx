import { useState, useEffect } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const EXPERIENCES = [
  {
    company: "IBM India Pvt. Ltd.",
    role: "Business Analyst (Technical)",
    period: "Jul 2024 – Present",
    location: "Mumbai · On-site",
    color: "#FF2D78",
    logo: "🔵",
    tag: "CURRENT",
    clients: [
      { name: "Mahindra Finance Super App", tags: ["React.js", "Redux", "REST APIs", "AWS S3"] },
      { name: "Unity Small Finance Bank", tags: ["OpenShift", "IBM API Connect", "DataPower", "GitOps"] },
      { name: "JSW Mumbai", tags: ["Power BI", "SQL", "WatsonX", "Excel"] },
      { name: "IndusInd Bank", tags: ["Dynatrace", "ELK", "Jira", "OpenShift"] },
    ],
    bullets: [
      "Bridge between business stakeholders & engineering teams for BFSI digital platforms.",
      "Documented end-to-end digital loan journeys — PAN, Aadhaar OTP, DigiLocker, Video KYC.",
      "Authored BRDs, user stories, and acceptance criteria across Agile sprints.",
      "Supported UAT cycles: validating scenarios, identifying gaps, coordinating fixes.",
      "Delivered impact analysis for performance optimizations across 4 client projects.",
    ],
  },
  {
    company: "Calibre, DTU Innovation & Incubation",
    role: "Technical Analyst",
    period: "Sept 2023 – Apr 2024",
    location: "Delhi · Hybrid",
    color: "#00E5FF",
    logo: "🔬",
    tag: "RESEARCH",
    bullets: [
      "Gathered and analyzed business & functional requirements for customer-facing applications.",
      "Translated product requirements into interactive user flows and functional UI specs.",
      "Conducted data & SEO analysis to improve platform visibility and user engagement.",
    ],
  },
  {
    company: "Microsoft",
    role: "Technical Analyst · Summer Intern",
    period: "May 2023 – Jul 2023",
    location: "Hyderabad · On-site",
    color: "#BF5FFF",
    logo: "🪟",
    tag: "INTERN",
    bullets: [
      "Mapped business use cases for intelligent file recommendation system to system requirements.",
      "Worked with 55M+ file share interactions — validated accuracy, performance, reliability.",
      "Supported design of data processing APIs and ML inference workflows.",
    ],
  },
  {
    company: "DRDO – Solid State Physics Lab",
    role: "Research Analyst Intern",
    period: "Jun 2022 – Aug 2022",
    location: "Delhi · Ministry of Defence",
    color: "#FF2D78",
    logo: "🛡️",
    tag: "DEFENCE",
    bullets: [
      "Translated defence research objectives into structured engineering workflows.",
      "Performed data analysis & modeling for high-frequency and defense-grade applications.",
    ],
  },
];

const SKILLS = [
  { cat: "Requirements & BA", icon: "📋", color: "#FF2D78", items: ["Requirement Elicitation", "Gap Analysis", "Impact Analysis", "BRD / FRD", "User Stories", "Acceptance Criteria", "UAT"] },
  { cat: "Tools & Agile", icon: "🛠️", color: "#00E5FF", items: ["Jira", "Agile / Scrum", "Postman", "Swagger", "SQL", "Dynatrace", "ELK Stack", "SharePoint"] },
  { cat: "BFSI Domain", icon: "🏦", color: "#BF5FFF", items: ["Digital Lending", "Regulatory Compliance", "KYC / AML", "API Integration", "Audit-driven Systems"] },
  { cat: "Cloud & DevOps", icon: "☁️", color: "#FF2D78", items: ["Red Hat OpenShift", "Kubernetes", "Docker", "Argo CD", "AWS S3/EC2", "CI/CD", "GitOps"] },
  { cat: "AI & Data", icon: "🤖", color: "#00E5FF", items: ["WatsonX", "LLMs (Claude)", "Agentic AI", "Power BI", "SQL Analytics", "Excel Dashboards"] },
  { cat: "Observability", icon: "📡", color: "#BF5FFF", items: ["IBM API Connect", "DataPower", "IBM MQ", "Prometheus", "Grafana", "REST APIs"] },
];

const PROJECTS = [
  { title: "Customer Support Chatbot", sub: "LLM · Requirements & Delivery", desc: "Defined business workflows, API contracts & conversation flows for an AI chatbot. Translated customer support use cases into functional LLM-based system specs.", tags: ["Requirements", "LLM", "API Design", "Specs"], icon: "💬", color: "#FF2D78" },
  { title: "Next Word Predictor", sub: "NLP System · BA Lead", desc: "Documented functional requirements for real-time text prediction. Defined I/O specs for NLP-driven services and maintained full system traceability.", tags: ["NLP", "Docs", "API Specs", "Validation"], icon: "⌨️", color: "#00E5FF" },
  { title: "Healthcare Recommender", sub: "Healthcare Domain Analysis", desc: "Designed functional workflows for disease classification across 10+ conditions. Defined data processing logic, validation rules & analytical requirements.", tags: ["Healthcare", "Data", "Workflows", "REST API"], icon: "🏥", color: "#BF5FFF" },
  { title: "AI Drive Cycle — HEV", sub: "Published · ICEECT-2024", desc: "Published at International Conference on Electrical, Electronics & Computing Technologies. AI-based drive cycle prediction for HEV — Paper ID: 1229, Record No.: 61758.", tags: ["Research", "AI/ML", "HEV", "Published"], icon: "🚗", color: "#FF2D78", badge: "PUBLISHED" },
];

const CERTIFICATIONS = [
  { name: "Databricks Fundamentals", issuer: "Databricks", date: "Jun 2026", icon: "🟥" },
  { name: "Knowledge Sharing for Business Impact", issuer: "IBM", date: "Mar 2026", icon: "🔵" },
  { name: "DevOps Loop Sales Foundation", issuer: "IBM", date: "Feb 2026", icon: "🔵" },
  { name: "IBM Generative AI Foundations", issuer: "IBM", date: "Oct 2025", icon: "🔵" },
  { name: "watsonx: Technical Essentials", issuer: "IBM", date: "Oct 2025", icon: "🔵" },
  { name: "IBM Garage Foundation", issuer: "IBM", date: "Oct 2025", icon: "🔵" },
  { name: "Plan Agile with GitHub & Azure Boards", issuer: "Microsoft", date: "Oct 2025", icon: "🪟" },
  { name: "Introduction to DevOps", issuer: "Microsoft", date: "Oct 2025", icon: "🪟" },
  { name: "Data Science Orientation", issuer: "Coursera", date: "Mar 2024", icon: "🎓" },
  { name: "GRE General Test", issuer: "ETS", date: "Nov 2023", icon: "📝" },
  { name: "AWS Data Engineer – Associate", issuer: "Amazon Web Services", date: "Expected Jul 2026", icon: "🏅", status: "in-progress" },
];

// ─── TYPEWRITER ───────────────────────────────────────────────────────────────
function TW({ texts, speed = 68 }) {
  const [disp, setDisp] = useState("");
  const [idx, setIdx] = useState(0);
  const [ch, setCh] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = texts[idx]; let tm;
    if (!del && ch < cur.length) tm = setTimeout(() => setCh(c => c + 1), speed);
    else if (!del && ch === cur.length) tm = setTimeout(() => setDel(true), 2200);
    else if (del && ch > 0) tm = setTimeout(() => setCh(c => c - 1), speed / 2.5);
    else if (del) { setDel(false); setIdx(i => (i + 1) % texts.length); }
    setDisp(cur.slice(0, ch));
    return () => clearTimeout(tm);
  }, [ch, del, idx, texts, speed]);
  return (
    <span style={{ color: "#FF2D78" }}>
      {disp}<span style={{ borderRight: "3px solid #FF2D78", marginLeft: 2, animation: "blink 1s step-end infinite" }}> </span>
    </span>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAVS = ["About", "Experience", "Skills", "Projects", "Certifications", "Contact"];

function Nav({ active }) {
  const [sc, setSc] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setSc(window.scrollY > 60);
    window.addEventListener("scroll", h); return () => window.removeEventListener("scroll", h);
  }, []);
  const go = id => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, background: sc ? "rgba(10,4,20,0.97)" : "transparent", backdropFilter: sc ? "blur(18px)" : "none", borderBottom: sc ? "2px solid rgba(255,45,120,0.4)" : "none", transition: "all 0.3s", boxShadow: sc ? "0 2px 30px rgba(255,45,120,0.15)" : "none" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 66 }}>
        <div onClick={() => go("About")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#FF2D78,#BF5FFF)", display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid rgba(255,45,120,0.6)", boxShadow: "0 0 16px rgba(255,45,120,0.5)" }}>
            <span style={{ fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontWeight: 900, fontSize: "0.9rem", color: "#fff" }}>RG</span>
          </div>
          <span style={{ fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontSize: "0.7rem", letterSpacing: 4, color: "#FF2D78", textTransform: "uppercase", fontWeight: 900, textShadow: "0 0 12px rgba(255,45,120,0.6)" }}>Portfolio</span>
        </div>
        <div style={{ display: "flex", gap: "0.2rem" }} className="nav-desk">
          {NAVS.map(n => (
            <button key={n} onClick={() => go(n)} style={{ background: active === n ? "rgba(255,45,120,0.15)" : "transparent", border: "none", borderBottom: "2px solid " + (active === n ? "#FF2D78" : "transparent"), cursor: "pointer", fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontSize: "0.68rem", fontWeight: 900, letterSpacing: 2, textTransform: "uppercase", color: active === n ? "#FF2D78" : "rgba(255,255,255,0.5)", padding: "8px 14px", transition: "all 0.18s", textShadow: active === n ? "0 0 10px rgba(255,45,120,0.7)" : "none" }}>{n}</button>
          ))}
        </div>
        <button onClick={() => setOpen(o => !o)} className="nav-mob" style={{ background: "none", border: "1.5px solid #FF2D78", color: "#FF2D78", fontSize: "1.1rem", cursor: "pointer", display: "none", padding: "4px 10px" }}>{open ? "✕" : "☰"}</button>
      </div>
      {open && (
        <div style={{ background: "rgba(10,4,20,0.98)", padding: "1rem 1.5rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.8rem", borderBottom: "2px solid rgba(255,45,120,0.3)" }}>
          {NAVS.map(n => <button key={n} onClick={() => go(n)} style={{ background: "none", border: "none", color: "#fff", fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontSize: "1rem", textAlign: "left", cursor: "pointer", fontWeight: 900, letterSpacing: 2 }}>{n}</button>)}
        </div>
      )}
    </nav>
  );
}

// ─── PANEL (manga card) ───────────────────────────────────────────────────────
function Panel({ children, glow = "#FF2D78", style = {}, border = true }) {
  return (
    <div style={{
      background: "rgba(15,6,30,0.85)",
      border: border ? `2px solid rgba(255,45,120,0.25)` : "none",
      borderLeft: border ? `4px solid ${glow}` : "none",
      backdropFilter: "blur(14px)",
      boxShadow: `inset 0 0 30px rgba(${glow === "#FF2D78" ? "255,45,120" : glow === "#00E5FF" ? "0,229,255" : "191,95,255"},0.06), 0 4px 24px rgba(0,0,0,0.35)`,
      position: "relative",
      overflow: "hidden",
      ...style,
    }}>
      {/* top shimmer line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(to right, transparent, ${glow}, transparent)`, opacity: 0.5 }} />
      {children}
    </div>
  );
}

// ─── SEC HEAD ─────────────────────────────────────────────────────────────────
function SecHead({ num, label, title, sub, light }) {
  return (
    <div style={{ marginBottom: "3rem" }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: "1rem", marginBottom: "0.4rem" }}>
        <span style={{ fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontSize: "clamp(4rem,10vw,7rem)", fontWeight: 900, color: "rgba(255,45,120,0.1)", lineHeight: 1, userSelect: "none", textShadow: "0 0 60px rgba(255,45,120,0.15)" }}>{num}</span>
        <div style={{ paddingBottom: "0.6rem" }}>
          <div style={{ fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontSize: "0.6rem", letterSpacing: 5, color: "#FF2D78", textTransform: "uppercase", fontWeight: 900, marginBottom: 4, textShadow: "0 0 10px rgba(255,45,120,0.6)" }}>{label}</div>
          <h2 style={{ fontFamily: "'Black Han Sans','Arial Black',sans-serif", fontSize: "clamp(1.6rem,4vw,2.8rem)", fontWeight: 900, color: light ? "#1a1a1a" : "#fff", lineHeight: 1, textTransform: "uppercase", letterSpacing: -1 }}>{title}</h2>
        </div>
      </div>
      {sub && <p style={{ color: light ? "rgba(26,26,26,0.5)" : "rgba(255,255,255,0.38)", fontSize: "0.88rem", borderLeft: "3px solid #FF2D78", paddingLeft: "0.75rem", lineHeight: 1.7 }}>{sub}</p>}
      <div style={{ height: 2, background: "linear-gradient(to right,#FF2D78,#BF5FFF,rgba(255,45,120,0))", marginTop: "1rem", boxShadow: "0 0 10px rgba(255,45,120,0.4)" }} />
    </div>
  );
}

// ─── TAG ─────────────────────────────────────────────────────────────────────
function Tag({ label, color = "#FF2D78", filled }) {
  const rgb = color === "#FF2D78" ? "255,45,120" : color === "#00E5FF" ? "0,229,255" : "191,95,255";
  return (
    <span style={{ background: filled ? color : `rgba(${rgb},0.12)`, border: `1.5px solid rgba(${rgb},0.4)`, color: filled ? "#fff" : color, padding: "3px 10px", fontSize: "0.67rem", fontWeight: 900, fontFamily: "'Black Han Sans','Arial Black',sans-serif", letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap", borderRadius: 0, textShadow: filled ? "none" : `0 0 8px rgba(${rgb},0.5)` }}>{label}</span>
  );
}

// ─── NEON DIVIDER ─────────────────────────────────────────────────────────────
function NeonDiv() {
  return <div style={{ height: 1, background: "linear-gradient(to right,transparent,rgba(255,45,120,0.3),rgba(191,95,255,0.3),transparent)", margin: "0", position: "relative", zIndex: 10 }} />;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [expandedExp, setExpandedExp] = useState(null);
  const [certFilter, setCertFilter] = useState("All");

  useEffect(() => {
    const obs = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1)); }), { threshold: 0.15 });
    NAVS.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const certIssuers = ["All", ...Array.from(new Set(CERTIFICATIONS.map(c => c.issuer)))];
  const filteredCerts = certFilter === "All" ? CERTIFICATIONS : CERTIFICATIONS.filter(c => c.issuer === certFilter);

  return (
    <div style={{ background: "#080314", color: "#fff", fontFamily: "'Inter',sans-serif", minHeight: "100vh", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Inter:wght@300;400;500;600;700&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
        @keyframes blink{50%{opacity:0;}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px);}to{opacity:1;transform:translateY(0);}}
        @keyframes glow-pulse{0%,100%{opacity:0.6;}50%{opacity:1;}}
        @keyframes scanline{0%{transform:translateY(-100%);}100%{transform:translateY(100vh);}}
        @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
        @keyframes panelIn{from{opacity:0;transform:translateX(-16px);}to{opacity:1;transform:translateX(0);}}
        @keyframes shimmer{0%{background-position:-200% center;}100%{background-position:200% center;}}
        .exp-card:hover{border-color:rgba(255,45,120,0.5)!important;transform:translateX(4px);box-shadow:0 0 30px rgba(255,45,120,0.2)!important;}
        .proj-card:hover{transform:translateY(-6px);box-shadow:0 0 40px rgba(255,45,120,0.25)!important;}
        .cert-card:hover{transform:translateY(-4px);box-shadow:0 0 24px rgba(255,45,120,0.2)!important;}
        .exp-card,.proj-card,.cert-card{transition:all 0.22s ease;}
        .skill-pill:hover{background:rgba(255,45,120,0.2)!important;border-color:rgba(255,45,120,0.6)!important;color:#FF2D78!important;text-shadow:0 0 8px rgba(255,45,120,0.5)!important;}
        .skill-pill{transition:all 0.15s;}
        .neon-btn:hover{background:rgba(255,45,120,0.25)!important;box-shadow:0 0 24px rgba(255,45,120,0.5),inset 0 0 12px rgba(255,45,120,0.1)!important;transform:translate(-2px,-2px);}
        .ghost-btn:hover{background:rgba(191,95,255,0.15)!important;box-shadow:0 0 20px rgba(191,95,255,0.4)!important;transform:translate(-2px,-2px);}
        @media(max-width:900px){.nav-desk{display:none!important;}.nav-mob{display:block!important;}.hero-grid{grid-template-columns:1fr!important;}.grid-3{grid-template-columns:1fr 1fr!important;}.grid-2{grid-template-columns:1fr!important;}.skills-grid{grid-template-columns:1fr 1fr!important;}.contact-grid{grid-template-columns:1fr!important;}}
        @media(max-width:560px){.grid-3,.skills-grid{grid-template-columns:1fr!important;}.stats-row{gap:0.7rem!important;flex-wrap:wrap;}}
        ::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:#080314;}::-webkit-scrollbar-thumb{background:linear-gradient(#FF2D78,#BF5FFF);border-radius:2px;}
      `}</style>

      {/* ── GLOBAL BG EFFECTS ─────────────────────────────────────── */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", overflow: "hidden" }}>
        {/* Deep dark base */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(191,95,255,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 20% 80%, rgba(255,45,120,0.07) 0%, transparent 55%), #080314" }} />
        {/* Speed lines top-right */}
        <svg style={{ position: "absolute", top: -60, right: -60, width: 500, height: 500, opacity: 0.04 }} viewBox="0 0 500 500">
          {Array.from({ length: 30 }).map((_, i) => {
            const angle = (i / 30) * Math.PI * 2;
            return <line key={i} x1="500" y1="0" x2={500 + Math.cos(angle) * 700} y2={Math.sin(angle) * 700} stroke="#FF2D78" strokeWidth="1.5" />;
          })}
        </svg>
        {/* Halftone dots bottom-left */}
        <svg style={{ position: "absolute", bottom: 40, left: 0, width: 280, height: 280, opacity: 0.06 }} viewBox="0 0 280 280">
          {Array.from({ length: 9 }).map((_, row) => Array.from({ length: 9 }).map((_, col) => (
            <circle key={`${row}-${col}`} cx={col * 30 + 15} cy={row * 30 + 15} r={Math.max(1, 5 - (row + col) * 0.18)} fill="#BF5FFF" />
          )))}
        </svg>
        {/* Scanline effect */}
        <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.012) 2px, rgba(255,255,255,0.012) 4px)" }} />
        {/* Grid */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,45,120,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,45,120,0.025) 1px,transparent 1px)", backgroundSize: "48px 48px" }} />
        {/* Top neon bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: "linear-gradient(90deg,#FF2D78,#BF5FFF,#00E5FF,#FF2D78)", backgroundSize: "200% 100%", animation: "shimmer 4s linear infinite" }} />
      </div>

      <Nav active={active} />

      {/* ══════════════════════════════════════════════════════════════
          HERO — CHAPTER 01
      ══════════════════════════════════════════════════════════════ */}
      <div id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", padding: "80px 1.5rem 2rem", position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", animation: "fadeUp 0.85s ease forwards" }}>

          {/* Chapter label */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
            <div style={{ background: "#FF2D78", padding: "4px 16px", fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.58rem", letterSpacing: 5, color: "#fff", fontWeight: 900, boxShadow: "0 0 20px rgba(255,45,120,0.7)" }}>✦ CHAPTER 01 ✦</div>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(to right,rgba(255,45,120,0.5),transparent)" }} />
          </div>

          {/* HERO GRID */}
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 420px", gap: "1.4rem", alignItems: "stretch" }}>

            {/* ── LEFT ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>

              {/* Status pill */}
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.7rem", background: "rgba(255,45,120,0.1)", border: "1.5px solid rgba(255,45,120,0.35)", padding: "7px 18px", width: "fit-content", boxShadow: "0 0 20px rgba(255,45,120,0.15)" }}>
                <span style={{ width: 7, height: 7, background: "#FF2D78", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px #FF2D78", animation: "glow-pulse 2s ease-in-out infinite" }} />
                <span style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.58rem", letterSpacing: 4, color: "#FF2D78", textTransform: "uppercase", fontWeight: 900 }}>OPEN TO WORK · MUMBAI | HYBRID | REMOTE</span>
                <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.56rem", letterSpacing: 2, fontFamily: "'Black Han Sans',sans-serif" }}>SHE/HER</span>
              </div>

              {/* Name */}
              <Panel glow="#FF2D78" style={{ padding: "2.2rem 2.4rem" }}>
                <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.68rem", letterSpacing: 5, color: "#FF2D78", textTransform: "uppercase", marginBottom: "0.6rem", textShadow: "0 0 12px rgba(255,45,120,0.7)" }}>Business Analyst · Technical</div>
                <h1 style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "clamp(2.6rem,7.5vw,5rem)", fontWeight: 900, lineHeight: 0.92, textTransform: "uppercase", letterSpacing: -2, marginBottom: "0.6rem" }}>
                  <span style={{ color: "#fff" }}>RITUL</span><br />
                  <span style={{ background: "linear-gradient(120deg,#FF2D78,#BF5FFF,#00E5FF)", backgroundSize: "200% auto", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", animation: "shimmer 4s linear infinite" }}>GEHLOT</span><br />
                  <span style={{ fontSize: "clamp(1.4rem,3.5vw,2.6rem)", color: "#FF2D78", WebkitTextFillColor: "initial", textShadow: "0 0 20px rgba(255,45,120,0.6)" }}>ऋतुल</span>
                </h1>
                <div style={{ fontFamily: "'Inter',sans-serif", fontSize: "clamp(0.9rem,2vw,1.15rem)", color: "rgba(255,255,255,0.55)", marginTop: "0.8rem", minHeight: "1.8rem", fontWeight: 500 }}>
                  <TW texts={["Business Analyst @ IBM", "BFSI Digital Platform Specialist", "Requirements & Strategy Lead", "Agile Product & Delivery", "Cloud · APIs · AI Analysis"]} />
                </div>
              </Panel>

              {/* Bio */}
              <Panel glow="#BF5FFF" style={{ padding: "1.3rem 1.8rem" }}>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.93rem", lineHeight: 1.85 }}>
                  Driving enterprise BFSI platforms at <span style={{ color: "#FF2D78", fontWeight: 700, textShadow: "0 0 10px rgba(255,45,120,0.5)" }}>IBM</span> across Mahindra Finance, Unity SFB, JSW & IndusInd. Translating complex business needs into scalable digital solutions, regulatory-compliant workflows, and Agile delivery.
                </p>
              </Panel>

              {/* Stats */}
              <div className="stats-row" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                {[["2 YRS", "at IBM", "#FF2D78"], ["4", "Clients", "#BF5FFF"], ["55M+", "MSFT Data", "#00E5FF"], ["11", "Certs", "#FF2D78"]].map(([n, l, c]) => (
                  <Panel key={l} glow={c} style={{ padding: "0.9rem 1.2rem", flex: "1 1 90px", textAlign: "center" }}>
                    <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "1.6rem", fontWeight: 900, color: c, lineHeight: 1, textShadow: `0 0 16px ${c}99` }}>{n}</div>
                    <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.55rem", letterSpacing: 2, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginTop: 5 }}>{l}</div>
                  </Panel>
                ))}
              </div>

              {/* CTAs */}
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button className="neon-btn" onClick={() => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" })}
                  style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.72rem", fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", background: "rgba(255,45,120,0.15)", color: "#FF2D78", border: "1.5px solid #FF2D78", padding: "0.9rem 2.2rem", borderRadius: 0, cursor: "pointer", boxShadow: "0 0 18px rgba(255,45,120,0.35)", transition: "all 0.2s", textShadow: "0 0 10px rgba(255,45,120,0.6)" }}>
                  ▶ VIEW WORK
                </button>
                <a href="https://www.linkedin.com/in/ritul-gehlot" target="_blank" rel="noreferrer" className="ghost-btn"
                  style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.72rem", fontWeight: 900, letterSpacing: 3, textTransform: "uppercase", background: "rgba(191,95,255,0.1)", color: "#BF5FFF", border: "1.5px solid rgba(191,95,255,0.5)", padding: "0.9rem 2.2rem", borderRadius: 0, cursor: "pointer", textDecoration: "none", display: "inline-block", transition: "all 0.2s", textShadow: "0 0 10px rgba(191,95,255,0.5)" }}>
                  LINKEDIN ↗
                </a>
              </div>
            </div>

            {/* ── RIGHT — ANIME IMAGE PANEL ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {/* THE IMAGE */}
              <div style={{ position: "relative", flex: 1, border: "2px solid rgba(255,45,120,0.4)", overflow: "hidden", boxShadow: "0 0 40px rgba(255,45,120,0.3), 0 0 80px rgba(191,95,255,0.15), inset 0 0 30px rgba(255,45,120,0.05)", minHeight: 360, animation: "float 5s ease-in-out infinite" }}>
                {/* Image */}
                <img
                  src="https://images4.alphacoders.com/781/thumbbig-781724.webp"
                  alt="Anime character"
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block", minHeight: 360 }}
                  onError={e => {
                    e.target.style.display = "none";
                    const fb = e.target.parentNode.querySelector(".img-fallback");
                    if (fb) fb.style.display = "flex";
                  }}
                />
                {/* Fallback */}
                <div className="img-fallback" style={{ display: "none", position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12, background: "linear-gradient(180deg,rgba(191,95,255,0.15),rgba(255,45,120,0.15))" }}>
                  <div style={{ fontSize: "4rem" }}>🎌</div>
                  <div style={{ fontFamily: "'Black Han Sans',sans-serif", color: "#FF2D78", fontSize: "0.7rem", letterSpacing: 3, textShadow: "0 0 12px rgba(255,45,120,0.8)" }}>IMAGE LOADING...</div>
                </div>
                {/* Overlay gradient bottom */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "45%", background: "linear-gradient(to top,rgba(8,3,20,0.92),transparent)", pointerEvents: "none" }} />
                {/* Overlay gradient sides */}
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(255,45,120,0.08),transparent 50%,rgba(191,95,255,0.06))", pointerEvents: "none" }} />
                {/* Corner accents */}
                <div style={{ position: "absolute", top: 8, left: 8, width: 20, height: 20, borderTop: "2px solid #FF2D78", borderLeft: "2px solid #FF2D78", boxShadow: "0 0 8px rgba(255,45,120,0.6)" }} />
                <div style={{ position: "absolute", top: 8, right: 8, width: 20, height: 20, borderTop: "2px solid #00E5FF", borderRight: "2px solid #00E5FF", boxShadow: "0 0 8px rgba(0,229,255,0.6)" }} />
                <div style={{ position: "absolute", bottom: 8, left: 8, width: 20, height: 20, borderBottom: "2px solid #BF5FFF", borderLeft: "2px solid #BF5FFF", boxShadow: "0 0 8px rgba(191,95,255,0.6)" }} />
                <div style={{ position: "absolute", bottom: 8, right: 8, width: 20, height: 20, borderBottom: "2px solid #FF2D78", borderRight: "2px solid #FF2D78", boxShadow: "0 0 8px rgba(255,45,120,0.6)" }} />
                {/* Chapter badge */}
                <div style={{ position: "absolute", top: 14, left: "50%", transform: "translateX(-50%)", background: "rgba(8,3,20,0.8)", border: "1px solid rgba(255,45,120,0.4)", padding: "3px 14px", fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.52rem", letterSpacing: 4, color: "#FF2D78", textShadow: "0 0 8px rgba(255,45,120,0.8)", backdropFilter: "blur(8px)", whiteSpace: "nowrap" }}>✦ CHAPTER 01 ✦</div>
                {/* Name overlay at bottom */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "1.2rem 1.4rem" }}>
                  <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.58rem", letterSpacing: 4, color: "#FF2D78", textTransform: "uppercase", marginBottom: 4, textShadow: "0 0 10px rgba(255,45,120,0.8)" }}>BFSI · CLOUD · AI</div>
                  <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "1.2rem", fontWeight: 900, color: "#fff", textShadow: "0 0 16px rgba(255,45,120,0.6)", lineHeight: 1.1 }}>Ritul Gehlot ✦</div>
                </div>
              </div>

              {/* Info card */}
              <Panel glow="#00E5FF" style={{ padding: "1rem 1.3rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {[["📍", "Mumbai, India", "#fff"], ["🏢", "IBM · BFSI Digital", "#FF2D78"], ["🎓", "DTU · B.Tech EEE 2024", "#BF5FFF"], ["👥", "6,655 LinkedIn followers", "#00E5FF"]].map(([icon, text, c]) => (
                    <div key={text} style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.78rem", color: c, fontWeight: 500 }}>
                      <span style={{ fontSize: "0.9rem" }}>{icon}</span>
                      <span style={{ textShadow: c !== "#fff" ? `0 0 8px ${c}55` : "none" }}>{text}</span>
                    </div>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </div>

      <NeonDiv />

      {/* ══════════════════════════════════════════════════════════════
          EXPERIENCE
      ══════════════════════════════════════════════════════════════ */}
      <div id="experience" style={{ position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem" }}>
          <SecHead num="01" label="Career Timeline" title="Experience" sub="Business analysis, technical strategy and delivery across BFSI, cloud & AI" />
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {EXPERIENCES.map((e, i) => {
              const isOpen = expandedExp === i;
              const rgb = e.color === "#FF2D78" ? "255,45,120" : e.color === "#00E5FF" ? "0,229,255" : "191,95,255";
              return (
                <div key={i} className="exp-card" onClick={() => setExpandedExp(isOpen ? null : i)}
                  style={{ background: "rgba(15,6,30,0.8)", border: "1.5px solid rgba(255,255,255,0.07)", borderLeft: `4px solid ${e.color}`, backdropFilter: "blur(12px)", cursor: "pointer", boxShadow: `0 0 0px rgba(${rgb},0)` }}>
                  <div style={{ padding: "1.4rem 1.6rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.5rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                        <span style={{ fontSize: "1.3rem" }}>{e.logo}</span>
                        <div>
                          <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontWeight: 900, fontSize: "0.98rem", color: "#fff", textTransform: "uppercase", letterSpacing: 1 }}>{e.company}</div>
                          <div style={{ color: e.color, fontSize: "0.77rem", fontWeight: 700, marginTop: 2, textShadow: `0 0 8px rgba(${rgb},0.5)` }}>{e.role} · {e.location}</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.7rem" }}>
                        <span style={{ background: `rgba(${rgb},0.18)`, color: e.color, border: `1px solid rgba(${rgb},0.4)`, fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.56rem", letterSpacing: 2, padding: "3px 10px", fontWeight: 900, textShadow: `0 0 8px rgba(${rgb},0.6)` }}>{e.tag}</span>
                        <span style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.67rem", color: "rgba(255,255,255,0.3)", letterSpacing: 1 }}>{e.period}</span>
                        <span style={{ color: e.color, fontWeight: 900, textShadow: `0 0 8px rgba(${rgb},0.6)` }}>{isOpen ? "▲" : "▼"}</span>
                      </div>
                    </div>
                  </div>
                  {isOpen && (
                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "1.4rem 1.6rem", animation: "panelIn 0.22s ease" }}>
                      <ul style={{ paddingLeft: "1.2rem", display: "flex", flexDirection: "column", gap: "0.5rem", marginBottom: "1.2rem" }}>
                        {e.bullets.map((b, j) => <li key={j} style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.87rem", lineHeight: 1.72 }}>{b}</li>)}
                      </ul>
                      {e.clients && (
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                          {e.clients.map((c, j) => (
                            <div key={j} style={{ background: "rgba(255,45,120,0.05)", border: "1px solid rgba(255,45,120,0.15)", borderLeft: "3px solid #FF2D78", padding: "0.7rem 1rem" }}>
                              <div style={{ fontFamily: "'Black Han Sans',sans-serif", color: "#FF2D78", fontWeight: 900, fontSize: "0.76rem", marginBottom: "0.5rem", letterSpacing: 1, textShadow: "0 0 8px rgba(255,45,120,0.5)" }}>📂 {c.name}</div>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                                {c.tags.map((t, k) => <Tag key={k} label={t} color="#FF2D78" />)}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <NeonDiv />

      {/* ══════════════════════════════════════════════════════════════
          SKILLS
      ══════════════════════════════════════════════════════════════ */}
      <div id="skills" style={{ position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem" }}>
          <SecHead num="02" label="Capabilities" title="Skills" />
          <div className="skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" }}>
            {SKILLS.map((s, i) => (
              <Panel key={i} glow={s.color} style={{ padding: "1.3rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "1rem", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "0.7rem" }}>
                  <span style={{ fontSize: "1.2rem" }}>{s.icon}</span>
                  <span style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.62rem", fontWeight: 900, color: s.color, letterSpacing: 2, textTransform: "uppercase", textShadow: `0 0 10px ${s.color}88` }}>{s.cat}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {s.items.map((item, j) => (
                    <span key={j} className="skill-pill" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.45)", padding: "3px 9px", fontSize: "0.69rem", fontWeight: 500, cursor: "default" }}>{item}</span>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </div>

      <NeonDiv />

      {/* ══════════════════════════════════════════════════════════════
          PROJECTS
      ══════════════════════════════════════════════════════════════ */}
      <div id="projects" style={{ position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem" }}>
          <SecHead num="03" label="Work & Research" title="Projects" />
          <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "1.2rem" }}>
            {PROJECTS.map((p, i) => {
              const rgb = p.color === "#FF2D78" ? "255,45,120" : p.color === "#00E5FF" ? "0,229,255" : "191,95,255";
              return (
                <div key={i} className="proj-card" style={{ background: "rgba(15,6,30,0.85)", border: "1.5px solid rgba(255,255,255,0.06)", borderTop: `3px solid ${p.color}`, backdropFilter: "blur(12px)", position: "relative", overflow: "hidden", boxShadow: `0 4px 30px rgba(${rgb},0.08)` }}>
                  <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, background: `radial-gradient(circle at top right,rgba(${rgb},0.1),transparent 68%)`, pointerEvents: "none" }} />
                  {p.badge && (
                    <div style={{ position: "absolute", top: 0, right: 0, background: p.color, color: "#fff", fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.56rem", letterSpacing: 2, padding: "4px 14px", fontWeight: 900, boxShadow: `0 0 16px rgba(${rgb},0.6)` }}>{p.badge}</div>
                  )}
                  <div style={{ padding: "1.8rem" }}>
                    <div style={{ fontSize: "2rem", marginBottom: "0.7rem" }}>{p.icon}</div>
                    <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontWeight: 900, fontSize: "1rem", color: "#fff", textTransform: "uppercase", letterSpacing: 1, marginBottom: "0.3rem" }}>{p.title}</div>
                    <div style={{ color: p.color, fontSize: "0.66rem", letterSpacing: 2, marginBottom: "0.9rem", fontFamily: "'Black Han Sans',sans-serif", fontWeight: 900, textTransform: "uppercase", textShadow: `0 0 10px rgba(${rgb},0.5)` }}>{p.sub}</div>
                    <p style={{ color: "rgba(255,255,255,0.42)", fontSize: "0.85rem", lineHeight: 1.78, marginBottom: "1.1rem" }}>{p.desc}</p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem" }}>
                      {p.tags.map((t, j) => <Tag key={j} label={t} color={p.color} filled={j === 0} />)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <NeonDiv />

      {/* ══════════════════════════════════════════════════════════════
          CERTIFICATIONS
      ══════════════════════════════════════════════════════════════ */}
      <div id="certifications" style={{ position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem" }}>
          <SecHead num="04" label="Credentials" title={`Certifications (${CERTIFICATIONS.length})`} sub="Verified credentials from IBM, Microsoft, Databricks, Coursera & more" />
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            {certIssuers.map(iss => (
              <button key={iss} onClick={() => setCertFilter(iss)} style={{ background: certFilter === iss ? "rgba(255,45,120,0.2)" : "rgba(255,255,255,0.04)", border: "1.5px solid " + (certFilter === iss ? "#FF2D78" : "rgba(255,255,255,0.1)"), color: certFilter === iss ? "#FF2D78" : "rgba(255,255,255,0.4)", padding: "5px 16px", cursor: "pointer", fontFamily: "'Black Han Sans',sans-serif", fontWeight: 900, fontSize: "0.66rem", letterSpacing: 1.5, textTransform: "uppercase", transition: "all 0.15s", boxShadow: certFilter === iss ? "0 0 16px rgba(255,45,120,0.3)" : "none", textShadow: certFilter === iss ? "0 0 8px rgba(255,45,120,0.6)" : "none" }}>{iss}</button>
            ))}
          </div>
          <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" }}>
            {filteredCerts.map((c, i) => (
              <div key={i} className="cert-card" style={{ background: "rgba(15,6,30,0.85)", border: "1.5px solid rgba(255,255,255,0.06)", backdropFilter: "blur(10px)", position: "relative", overflow: "hidden" }}>
                <div style={{ height: 2, background: "linear-gradient(to right,#FF2D78,#BF5FFF)", boxShadow: "0 0 8px rgba(255,45,120,0.5)" }} />
                <div style={{ padding: "1.2rem" }}>
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.7rem" }}>{c.icon}</div>
                  <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.78rem", fontWeight: 900, color: "#fff", lineHeight: 1.4, marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: 0.5 }}>{c.name}</div>
                  <div style={{ color: "#FF2D78", fontSize: "0.68rem", fontWeight: 900, fontFamily: "'Black Han Sans',sans-serif", letterSpacing: 1, marginBottom: "0.25rem", textShadow: "0 0 8px rgba(255,45,120,0.5)" }}>{c.issuer}</div>
                  <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.7rem", marginBottom: "0.8rem" }}>{c.date}</div>
                  {c.status === "in-progress"
                    ? <span style={{ background: "transparent", border: "1.5px solid #FF2D78", color: "#FF2D78", padding: "2px 10px", fontSize: "0.58rem", fontFamily: "'Black Han Sans',sans-serif", letterSpacing: 2, fontWeight: 900, textShadow: "0 0 8px rgba(255,45,120,0.5)" }}>IN PROGRESS</span>
                    : <span style={{ background: "rgba(255,45,120,0.15)", border: "1px solid rgba(255,45,120,0.3)", color: "#FF2D78", padding: "2px 10px", fontSize: "0.58rem", fontFamily: "'Black Han Sans',sans-serif", letterSpacing: 2, fontWeight: 900 }}>✓ VERIFIED</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <NeonDiv />

      {/* ══════════════════════════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════════════════════════ */}
      <div id="contact" style={{ position: "relative", zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 1.5rem" }}>
          <SecHead num="05" label="Get In Touch" title="Connect" />
          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            <Panel glow="#FF2D78" style={{ padding: "1.8rem 2rem" }}>
              <p style={{ color: "rgba(255,255,255,0.45)", lineHeight: 1.9, fontSize: "0.92rem", marginBottom: "1.6rem" }}>
                Open to Business Analyst, Technical Analyst & Product roles in BFSI, cloud & AI — Mumbai, hybrid, or remote.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {[
                  { icon: "✉️", label: "gehlotritul01@gmail.com", href: "mailto:gehlotritul01@gmail.com", color: "#FF2D78" },
                  { icon: "📞", label: "+91 98990 75371", href: "tel:+919899075371", color: "#BF5FFF" },
                  { icon: "🔗", label: "linkedin.com/in/ritul-gehlot", href: "https://www.linkedin.com/in/ritul-gehlot", color: "#00E5FF" },
                ].map((c, i) => (
                  <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                    style={{ display: "flex", alignItems: "center", gap: "0.8rem", background: `rgba(${c.color === "#FF2D78" ? "255,45,120" : c.color === "#BF5FFF" ? "191,95,255" : "0,229,255"},0.06)`, border: `1.5px solid rgba(${c.color === "#FF2D78" ? "255,45,120" : c.color === "#BF5FFF" ? "191,95,255" : "0,229,255"},0.2)`, color: "#fff", padding: "0.85rem 1.3rem", textDecoration: "none", fontWeight: 500, fontSize: "0.88rem", transition: "all 0.2s" }}
                    onMouseEnter={e => { e.currentTarget.style.background = `rgba(${c.color === "#FF2D78" ? "255,45,120" : c.color === "#BF5FFF" ? "191,95,255" : "0,229,255"},0.15)`; e.currentTarget.style.color = c.color; }}
                    onMouseLeave={e => { e.currentTarget.style.background = `rgba(${c.color === "#FF2D78" ? "255,45,120" : c.color === "#BF5FFF" ? "191,95,255" : "0,229,255"},0.06)`; e.currentTarget.style.color = "#fff"; }}>
                    <span>{c.icon}</span>{c.label}
                  </a>
                ))}
              </div>
            </Panel>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { icon: "🎓", title: "Delhi Technological University", sub: "B.Tech · Electrical & Electronics · 2020–2024 · Minor: CS & Data Science", color: "#FF2D78" },
                { icon: "🤝", title: "Desh Ke Mentor – Volunteer", sub: "Mentored 10+ government school students · Academic & career guidance", color: "#BF5FFF" },
                { icon: "📄", title: "Published Research · ICEECT-2024", sub: "AI-Based Drive Cycle Prediction for HEV · Paper ID: 1229 · Record No.: 61758", color: "#00E5FF" },
              ].map((item, i) => (
                <Panel key={i} glow={item.color} style={{ padding: "1rem 1.3rem" }}>
                  <div style={{ display: "flex", gap: "0.9rem", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "1.4rem", flexShrink: 0 }}>{item.icon}</span>
                    <div>
                      <div style={{ fontFamily: "'Black Han Sans',sans-serif", fontWeight: 900, fontSize: "0.78rem", color: item.color, lineHeight: 1.4, textTransform: "uppercase", letterSpacing: 1, textShadow: `0 0 10px ${item.color}66` }}>{item.title}</div>
                      <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.74rem", marginTop: 4, lineHeight: 1.6 }}>{item.sub}</div>
                    </div>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 10, borderTop: "1px solid rgba(255,45,120,0.2)", background: "rgba(8,3,20,0.9)", padding: "1.8rem", textAlign: "center" }}>
        <div style={{ height: 2, background: "linear-gradient(90deg,transparent,#FF2D78,#BF5FFF,#00E5FF,transparent)", marginBottom: "1.2rem", boxShadow: "0 0 10px rgba(255,45,120,0.4)" }} />
        <span style={{ fontFamily: "'Black Han Sans',sans-serif", fontSize: "0.62rem", letterSpacing: 4, color: "rgba(255,45,120,0.5)", textTransform: "uppercase", fontWeight: 900 }}>
          © 2025 RITUL GEHLOT ऋतुल · CRAFTED WITH PURPOSE ✦ 💖
        </span>
      </div>
    </div>
  );
}