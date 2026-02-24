import { useState, useEffect, useRef } from "react";

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #050810;
    --bg2: #080d1a;
    --surface: #111827;
    --surface2: #1a2540;
    --border: rgba(255,255,255,0.07);
    --accent: #00d4ff;
    --accent2: #4f8ef7;
    --accent3: #7b5cf0;
    --text: #e8edf5;
    --muted: #7a8aa0;
    --font-display: 'Syne', sans-serif;
    --font-body: 'DM Sans', sans-serif;
  }

  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-body); font-size: 16px; line-height: 1.6; overflow-x: hidden; }
  ::selection { background: var(--accent); color: #000; }
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--accent2); border-radius: 2px; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(28px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes pulseGlow { 0%,100% { box-shadow: 0 0 18px rgba(0,212,255,.3); } 50% { box-shadow: 0 0 48px rgba(0,212,255,.65), 0 0 80px rgba(79,142,247,.25); } }
  @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
  @keyframes orbit { from { transform: rotate(0deg) translateX(var(--r,110px)) rotate(0deg); } to { transform: rotate(360deg) translateX(var(--r,110px)) rotate(-360deg); } }
  @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }

  section { position: relative; overflow: hidden; }
  .grid-bg { position: absolute; inset: 0; pointer-events: none; background-image: linear-gradient(rgba(79,142,247,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,247,.04) 1px, transparent 1px); background-size: 60px 60px; }
  .glow-orb { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
  .container { max-width: 1280px; margin: 0 auto; padding: 0 1.5rem; width: 100%; }

  input:focus, select:focus, textarea:focus { outline: none; border-color: rgba(0,212,255,0.5) !important; box-shadow: 0 0 0 3px rgba(0,212,255,0.08); }
  button { font-family: var(--font-body); }

  /* Mobile nav drawer */
  .mobile-drawer { display: none; position: fixed; inset: 0; top: 72px; z-index: 800; background: rgba(5,8,16,0.98); backdrop-filter: blur(20px); flex-direction: column; align-items: center; justify-content: center; gap: 1rem; padding: 2rem; }
  .mobile-drawer.open { display: flex; }

  /* Responsive */
  .hide-mobile { display: flex; }
  .show-mobile { display: none; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
  .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; }
  .grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 1.5rem; }
  .grid-auto { display: grid; grid-template-columns: repeat(auto-fit,minmax(280px,1fr)); gap: 1.5rem; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.1rem; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; }
  .hero-visual { display: flex; }
  .process-connector { display: block; }
  .section-pad { padding: 6rem 0; }
  .hero-pad { min-height: 100vh; }
  .stats-row { display: flex; gap: 2.5rem; flex-wrap: wrap; }
  .cta-banner { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; }
  .filter-row { display: flex; justify-content: center; gap: 0.5rem; flex-wrap: wrap; }

  @media (max-width: 1024px) {
    .grid-4 { grid-template-columns: repeat(2,1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; gap: 2rem; }
  }
  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .show-mobile { display: flex !important; }
    .grid-2 { grid-template-columns: 1fr; gap: 2rem; }
    .grid-3 { grid-template-columns: 1fr; }
    .grid-4 { grid-template-columns: 1fr; }
    .form-grid { grid-template-columns: 1fr !important; }
    .hero-visual { display: none !important; }
    .section-pad { padding: 4rem 0 !important; }
    .hero-pad { min-height: auto !important; padding-top: 5rem !important; }
    .process-connector { display: none !important; }
    .cta-banner { flex-direction: column !important; text-align: center !important; }
    .stats-row { gap: 1.5rem; }
  }
  @media (max-width: 480px) {
    .footer-grid { grid-template-columns: 1fr !important; }
  }
`;

// ─── HELPERS ──────────────────────────────────────────────────────────────────
function SectionHeader({ tag, title, sub, align = "center" }) {
  return (
    <div style={{ textAlign: align, maxWidth: align === "center" ? 680 : "none", margin: align === "center" ? "0 auto" : 0 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(79,142,247,0.08)", border: "1px solid rgba(79,142,247,0.2)", borderRadius: 100, padding: "0.3rem 1rem", marginBottom: "1.1rem" }}>
        <span style={{ fontSize: 11, color: "var(--accent2)", fontWeight: 600, letterSpacing: "0.08em" }}>{tag}</span>
      </div>
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(1.7rem, 3vw, 2.4rem)", lineHeight: 1.2, marginBottom: sub ? "1rem" : 0 }}>{title}</h2>
      {sub && <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.75 }}>{sub}</p>}
    </div>
  );
}

function Tag({ children, color = "var(--accent)", bg }) {
  return (
    <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.04em", background: bg || `${color}12`, border: `1px solid ${color}30`, color, borderRadius: 6, padding: "0.2rem 0.6rem", display: "inline-block" }}>
      {children}
    </span>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
function Nav({ activePage, setActivePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [activePage]);

  const links = ["Home", "Services", "About", "Projects", "Workshops", "Contact"];
  const navigate = (page) => { setActivePage(page); setMobileOpen(false); };

  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 900, padding: "0 1.5rem", background: scrolled || mobileOpen ? "rgba(5,8,16,0.95)" : "transparent", backdropFilter: scrolled || mobileOpen ? "blur(20px)" : "none", borderBottom: scrolled ? "1px solid var(--border)" : "none", transition: "all 0.3s ease" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
          {/* Logo */}
          <div onClick={() => navigate("Home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, var(--accent), var(--accent3))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14, color: "#000", animation: "pulseGlow 3s ease-in-out infinite" }}>N</div>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>ngen<span style={{ color: "var(--accent)" }}>AI</span></span>
          </div>

          {/* Desktop links */}
          <div className="hide-mobile" style={{ gap: "0.2rem" }}>
            {links.map(l => (
              <button key={l} onClick={() => navigate(l)} style={{ background: activePage === l ? "rgba(0,212,255,0.1)" : "transparent", border: activePage === l ? "1px solid rgba(0,212,255,0.3)" : "1px solid transparent", color: activePage === l ? "var(--accent)" : "var(--muted)", fontSize: 13, fontWeight: 500, padding: "0.4rem 0.85rem", borderRadius: 7, cursor: "pointer", transition: "all 0.2s" }}>{l}</button>
            ))}
          </div>

          {/* Desktop CTA */}
          <button className="hide-mobile" onClick={() => navigate("Contact")} style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", border: "none", color: "#000", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, padding: "0.5rem 1.3rem", borderRadius: 8, cursor: "pointer", flexShrink: 0 }}>Get Started →</button>

          {/* Hamburger */}
          <button className="show-mobile" onClick={() => setMobileOpen(o => !o)} style={{ background: "transparent", border: "1px solid var(--border)", borderRadius: 8, padding: "0.5rem 0.65rem", cursor: "pointer", flexDirection: "column", gap: 5, alignItems: "center", justifyContent: "center" }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ display: "block", width: 20, height: 2, background: i === 1 && mobileOpen ? "transparent" : mobileOpen ? "var(--accent)" : "var(--text)", borderRadius: 2, transition: "all 0.25s", transform: mobileOpen && i === 0 ? "rotate(45deg) translate(5px,5px)" : mobileOpen && i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer${mobileOpen ? " open" : ""}`}>
        {links.map(l => (
          <button key={l} onClick={() => navigate(l)} style={{ background: activePage === l ? "rgba(0,212,255,0.1)" : "transparent", border: activePage === l ? "1px solid rgba(0,212,255,0.3)" : "1px solid var(--border)", color: activePage === l ? "var(--accent)" : "var(--text)", fontSize: 18, fontFamily: "var(--font-display)", fontWeight: 700, padding: "0.85rem 2.5rem", borderRadius: 10, cursor: "pointer", width: "100%" }}>{l}</button>
        ))}
        <button onClick={() => navigate("Contact")} style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", border: "none", color: "#000", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, padding: "0.9rem 2.5rem", borderRadius: 10, cursor: "pointer", width: "100%", marginTop: "0.5rem" }}>Get Started →</button>
      </div>
    </>
  );
}

// ─── HERO VISUAL ──────────────────────────────────────────────────────────────
function HeroVisual() {
  return (
    <div style={{ position: "relative", width: 340, height: 340, flexShrink: 0 }}>
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 90, height: 90, borderRadius: "50%", background: "linear-gradient(135deg, var(--accent), var(--accent3))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "#000", boxShadow: "0 0 60px rgba(0,212,255,.45), 0 0 120px rgba(79,142,247,.25)", animation: "floatY 4s ease-in-out infinite", zIndex: 2 }}>ngenAI</div>
      {[150,220,300].map((d,i) => (
        <div key={d} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: d, height: d, borderRadius: "50%", border: `1px solid rgba(79,142,247,${0.14-i*0.04})` }} />
      ))}
      {[
        { label:"RAG", c:"var(--accent)", r:"75px", dur:"6s", delay:"0s" },
        { label:"Agent", c:"var(--accent3)", r:"110px", dur:"9s", delay:"-3s" },
        { label:"LLM", c:"var(--accent2)", r:"150px", dur:"12s", delay:"-5s" },
      ].map(({ label, c, r, dur, delay }) => (
        <div key={label} style={{ position: "absolute", top: "50%", left: "50%", marginTop: -20, marginLeft: -20, "--r": r, animation: `orbit ${dur} linear infinite`, animationDelay: delay }}>
          <div style={{ width: 40, height: 40, borderRadius: 8, background: `${c}20`, border: `1px solid ${c}40`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: c, fontFamily: "var(--font-display)" }}>{label}</div>
        </div>
      ))}
      {[{ pos:{top:10,right:0}, title:"Secure", sub:"Enterprise-grade" }, { pos:{bottom:10,left:0}, title:"Scalable", sub:"Cloud-native" }].map(({ pos, title, sub }) => (
        <div key={title} style={{ position: "absolute", ...pos, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 10, padding: "0.65rem 0.9rem" }}>
          <div style={{ fontSize: 12, fontWeight: 700, fontFamily: "var(--font-display)", color: "var(--accent)" }}>{title}</div>
          <div style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}>{sub}</div>
        </div>
      ))}
    </div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero({ setActivePage }) {
  const [typed, setTyped] = useState("");
  const words = ["RAG Systems","AI Agents","Copilots","Automation","Workshops"];
  const wordIdx = useRef(0), charIdx = useRef(0), deleting = useRef(false), timer = useRef(null);

  useEffect(() => {
    const tick = () => {
      const word = words[wordIdx.current];
      if (!deleting.current) {
        charIdx.current++;
        setTyped(word.slice(0, charIdx.current));
        if (charIdx.current === word.length) { deleting.current = true; timer.current = setTimeout(tick, 1800); return; }
      } else {
        charIdx.current--;
        setTyped(word.slice(0, charIdx.current));
        if (charIdx.current === 0) { deleting.current = false; wordIdx.current = (wordIdx.current + 1) % words.length; }
      }
      timer.current = setTimeout(tick, deleting.current ? 55 : 95);
    };
    timer.current = setTimeout(tick, 600);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <section className="hero-pad section-pad" style={{ display: "flex", alignItems: "center", paddingTop: 72 }}>
      <div className="grid-bg" />
      <div className="glow-orb" style={{ width: 550, height: 550, top: -150, left: -150, background: "rgba(79,142,247,0.1)" }} />
      <div className="glow-orb" style={{ width: 400, height: 400, bottom: -100, right: -100, background: "rgba(123,92,240,0.12)" }} />
      <div className="container" style={{ padding: "5rem 1.5rem" }}>
        <div className="grid-2" style={{ alignItems: "center" }}>
          <div style={{ animation: "fadeUp 0.75s ease both" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,212,255,0.07)", border: "1px solid rgba(0,212,255,0.2)", borderRadius: 100, padding: "0.3rem 1rem", marginBottom: "1.75rem" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", display: "inline-block", animation: "pulseGlow 2s infinite" }} />
              <span style={{ fontSize: 11, color: "var(--accent)", fontWeight: 600, letterSpacing: "0.06em" }}>NEXT GENERATION AI STUDIO</span>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.2rem, 5vw, 3.8rem)", fontWeight: 800, lineHeight: 1.1, marginBottom: "1.4rem" }}>
              Build Intelligent<br />
              <span style={{ background: "linear-gradient(135deg, var(--accent), var(--accent3))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{typed}</span>
              <span style={{ animation: "blink 1s infinite", color: "var(--accent)" }}>|</span>
              <br />For Your Business
            </h1>
            <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.8, marginBottom: "2.25rem", maxWidth: 480 }}>We design and deploy AI agents that understand your business data, automate complex workflows, and transform internal knowledge into actionable insights.</p>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              <button onClick={() => setActivePage("Services")} style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", border: "none", color: "#000", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, padding: "0.85rem 1.75rem", borderRadius: 9, cursor: "pointer" }}>Explore Services →</button>
              <button onClick={() => setActivePage("Projects")} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--text)", fontSize: 14, padding: "0.85rem 1.75rem", borderRadius: 9, cursor: "pointer" }}>View Projects</button>
            </div>
            <div className="stats-row" style={{ marginTop: "3rem" }}>
              {[["50+","Projects"],["100%","Production Ready"],["24/7","AI Operations"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.5rem", color: "var(--accent)" }}>{n}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual" style={{ justifyContent: "center", animation: "fadeIn 1.2s ease both" }}>
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────
const SERVICES = [
  { icon:"🧠", title:"RAG Systems", desc:"Custom Retrieval-Augmented Generation pipelines that connect your data to LLMs — enabling accurate, context-aware AI responses grounded in your business knowledge.", tags:["Vector DB","Embeddings","LLM Integration"] },
  { icon:"🤖", title:"Agentic AI", desc:"Autonomous AI agents that plan, reason, and execute multi-step workflows — from research automation to decision support and intelligent process orchestration.", tags:["LangChain","AutoGen","Tool Use"] },
  { icon:"💬", title:"AI Copilots", desc:"Custom AI assistants embedded directly into your product or internal tools — trained on your data and tailored to your team's workflows.", tags:["Chat UI","API Integration","Fine-tuning"] },
  { icon:"⚙️", title:"Process Automation", desc:"End-to-end automation of complex business processes using AI — from document processing and classification to smart data pipelines.", tags:["Document AI","OCR","Workflow"] },
  { icon:"🔍", title:"Knowledge Intelligence", desc:"Transform your internal documents, wikis, and data into a searchable, queryable intelligence layer your whole team can interact with naturally.", tags:["Semantic Search","Knowledge Graph","NLP"] },
  { icon:"🚀", title:"AI Deployment", desc:"Production-ready deployment of AI systems on your preferred cloud — secure, scalable, monitored, and optimized for performance and cost.", tags:["AWS / GCP / Azure","Monitoring","Security"] },
];

function ServiceCard({ service: s }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: hov ? "var(--surface2)" : "var(--surface)", border: `1px solid ${hov ? "rgba(0,212,255,0.3)" : "var(--border)"}`, borderRadius: 16, padding: "1.75rem", transition: "all 0.3s ease", transform: hov ? "translateY(-4px)" : "none", boxShadow: hov ? "0 20px 50px rgba(0,212,255,0.07)" : "none" }}>
      <div style={{ fontSize: 30, marginBottom: "1rem" }}>{s.icon}</div>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.05rem", marginBottom: "0.65rem" }}>{s.title}</h3>
      <p style={{ color: "var(--muted)", fontSize: 13.5, lineHeight: 1.75, marginBottom: "1.25rem" }}>{s.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{s.tags.map(t => <Tag key={t}>{t}</Tag>)}</div>
    </div>
  );
}

function Services() {
  return (
    <section className="section-pad" style={{ background: "var(--bg2)" }}>
      <div className="grid-bg" />
      <div className="glow-orb" style={{ width: 500, height: 500, top: 0, right: 0, background: "rgba(123,92,240,0.08)" }} />
      <div className="container">
        <SectionHeader tag="WHAT WE BUILD" title="AI Solutions Engineered for Production" sub="From proof-of-concept to enterprise deployment — we cover the full AI development lifecycle." />
        <div className="grid-auto" style={{ marginTop: "3.5rem" }}>{SERVICES.map(s => <ServiceCard key={s.title} service={s} />)}</div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function About() {
  const pillars = [
    { title:"Research-First", desc:"We stay at the frontier of AI research — every solution is grounded in the latest advances in LLMs, RAG, and agent systems." },
    { title:"Business-Aligned", desc:"AI that solves real problems. We work closely with your team to understand goals before writing a single line of code." },
    { title:"Secure & Scalable", desc:"Enterprise-grade security, GDPR compliance, and cloud-native architecture that scales with your business." },
    { title:"Full Lifecycle", desc:"From ideation and architecture to deployment and monitoring — we own the entire AI development journey." },
  ];
  const tech = ["OpenAI","Anthropic","LangChain","Pinecone","Weaviate","FastAPI","Next.js","Docker","Kubernetes","AWS","PostgreSQL","Redis"];

  return (
    <section className="section-pad">
      <div className="grid-bg" />
      <div className="glow-orb" style={{ width: 500, height: 500, top: "30%", left: "-150px", background: "rgba(0,212,255,0.05)" }} />
      <div className="container">
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div>
            <SectionHeader tag="WHO WE ARE" title="Next Generation AI Studio" align="left" />
            <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.25rem", marginTop: "1rem" }}><strong style={{ color: "var(--text)" }}>NgenAI</strong> is an AI development studio specializing in Retrieval-Augmented Generation and Agentic AI systems. We partner with forward-thinking companies to design, build, and deploy intelligent AI solutions that create measurable business impact.</p>
            <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "2rem" }}>Our team combines deep expertise in machine learning, software engineering, and business strategy to deliver AI systems that are not just technically impressive — but genuinely useful and production-ready.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
              {pillars.map(p => (
                <div key={p.title} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.1rem" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, color: "var(--accent)", marginBottom: 6 }}>✦ {p.title}</div>
                  <div style={{ fontSize: 12.5, color: "var(--muted)", lineHeight: 1.65 }}>{p.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, padding: "2rem", marginBottom: "1.25rem" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "1.25rem", fontSize: "1rem" }}>Our Tech Stack</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>{tech.map(t => <span key={t} style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)", fontSize: 12.5, fontWeight: 500, borderRadius: 7, padding: "0.3rem 0.75rem" }}>{t}</span>)}</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "0.85rem" }}>
              {[["50+","AI Projects"],["15+","Enterprise Clients"],["3+","Years"]].map(([n,l]) => (
                <div key={l} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.25rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.6rem", color: "var(--accent)" }}>{n}</div>
                  <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const PROJECTS = [
  { title:"Enterprise Knowledge Base AI", client:"FinTech Startup", desc:"RAG-powered internal knowledge assistant indexing 10,000+ documents. Reduced research time by 70% across 200+ employees.", tags:["RAG","OpenAI","Pinecone","React"], color:"var(--accent)", icon:"📚", category:"RAG" },
  { title:"Autonomous Sales Agent", client:"SaaS Company", desc:"AI agent that qualifies leads, drafts personalized outreach, and schedules meetings autonomously — 3x pipeline growth.", tags:["LangChain","GPT-4","CRM Integration"], color:"var(--accent3)", icon:"🤖", category:"Agentic AI" },
  { title:"Contract Analysis Copilot", client:"Legal Tech Firm", desc:"AI copilot for legal teams that reviews contracts, flags risks, and summarizes key clauses — saving 10+ hours per contract.", tags:["Document AI","Claude API","Next.js"], color:"var(--accent2)", icon:"⚖️", category:"Copilots" },
  { title:"Medical Report Intelligence", client:"Healthcare Provider", desc:"Secure AI system extracting structured insights from unstructured medical reports, improving diagnostic workflow efficiency.", tags:["HIPAA Compliant","NLP","FastAPI"], color:"#22d3a5", icon:"🏥", category:"RAG" },
  { title:"E-commerce AI Assistant", client:"Retail Brand", desc:"Conversational product discovery assistant integrated into e-commerce platform, increasing conversion rates by 28%.", tags:["Vector Search","Personalization","API"], color:"#f59e0b", icon:"🛍️", category:"Copilots" },
  { title:"HR Onboarding Agent", client:"Enterprise Corp", desc:"Intelligent onboarding agent guiding new hires through processes, answering policy questions, and automating paperwork.", tags:["Agentic AI","Slack Bot","Workflow"], color:"#ec4899", icon:"👥", category:"Agentic AI" },
];

function ProjectCard({ project: p }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: "var(--surface)", border: `1px solid ${hov ? p.color+"44" : "var(--border)"}`, borderRadius: 16, padding: "1.75rem", transition: "all 0.3s ease", transform: hov ? "translateY(-4px)" : "none", boxShadow: hov ? `0 20px 50px ${p.color}12` : "none", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${p.color}, transparent)`, opacity: hov ? 1 : 0, transition: "opacity 0.3s" }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
        <span style={{ fontSize: 26 }}>{p.icon}</span>
        <span style={{ fontSize: 10, fontWeight: 600, color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}30`, borderRadius: 5, padding: "0.18rem 0.55rem" }}>{p.client}</span>
      </div>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", marginBottom: "0.6rem" }}>{p.title}</h3>
      <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75, marginBottom: "1.25rem" }}>{p.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>{p.tags.map(t => <Tag key={t} color="var(--muted)" bg="var(--bg)">{t}</Tag>)}</div>
    </div>
  );
}

function Projects() {
  const [sel, setSel] = useState("All");
  const filters = ["All","RAG","Agentic AI","Copilots"];
  const filtered = sel === "All" ? PROJECTS : PROJECTS.filter(p => p.category === sel);
  return (
    <section className="section-pad">
      <div className="grid-bg" />
      <div className="container">
        <SectionHeader tag="OUR WORK" title="Projects That Drive Real Results" sub="Production AI systems deployed across industries — each built for scale, security, and measurable impact." />
        <div className="filter-row" style={{ marginTop: "2.5rem" }}>
          {filters.map(f => <button key={f} onClick={() => setSel(f)} style={{ background: sel===f ? "rgba(0,212,255,0.1)" : "var(--surface)", border: `1px solid ${sel===f ? "rgba(0,212,255,0.35)" : "var(--border)"}`, color: sel===f ? "var(--accent)" : "var(--muted)", fontSize: 13, fontWeight: 500, padding: "0.42rem 1.1rem", borderRadius: 8, cursor: "pointer", transition: "all 0.2s" }}>{f}</button>)}
        </div>
        <div className="grid-auto" style={{ marginTop: "2.5rem" }}>{filtered.map(p => <ProjectCard key={p.title} project={p} />)}</div>
      </div>
    </section>
  );
}

// ─── WORKSHOPS ────────────────────────────────────────────────────────────────
const WORKSHOPS = [
  { icon:"🎓", title:"AI Fundamentals for Business Teams", mode:"Online & Offline", duration:"1 Day", level:"Beginner", levelColor:"#22d3a5", desc:"A hands-on introduction to AI, LLMs, and RAG systems for non-technical business leaders. Understand what AI can do and how to leverage it strategically.", topics:["What is GenAI?","LLMs & Prompting","AI Strategy","Use Case Mapping"], color:"var(--accent)" },
  { icon:"🔧", title:"Building RAG Systems from Scratch", mode:"Online & Offline", duration:"2 Days", level:"Intermediate", levelColor:"var(--accent2)", desc:"A technical deep-dive into building production-ready Retrieval-Augmented Generation pipelines. From chunking strategies to vector databases and LLM integration.", topics:["Vector DBs","Embeddings","Chunking","Evaluation"], color:"var(--accent2)" },
  { icon:"🤖", title:"Agentic AI & Workflow Automation", mode:"Online & Offline", duration:"2 Days", level:"Advanced", levelColor:"var(--accent3)", desc:"Master the architecture and implementation of autonomous AI agents. Learn LangChain, tool use, memory systems, and multi-agent orchestration for real-world workflows.", topics:["Agent Frameworks","Tool Use","Memory","Multi-Agent"], color:"var(--accent3)" },
  { icon:"🏢", title:"Enterprise AI Strategy Workshop", mode:"Offline (On-site)", duration:"Half Day", level:"Executive", levelColor:"#f59e0b", desc:"A tailored executive workshop to define your organization's AI roadmap — identifying high-value use cases, assessing readiness, and building a prioritized AI transformation plan.", topics:["AI Readiness","ROI Mapping","Vendor Eval","Roadmap"], color:"#f59e0b" },
];

function WorkshopCard({ w, onEnquire }) {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{ background: "var(--surface)", border: `1px solid ${hov ? w.color+"44" : "var(--border)"}`, borderRadius: 18, padding: "1.75rem", transition: "all 0.3s ease", transform: hov ? "translateY(-5px)" : "none", boxShadow: hov ? `0 24px 60px ${w.color}10` : "none", position: "relative", overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${w.color}, transparent)` }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.1rem" }}>
        <span style={{ fontSize: 30 }}>{w.icon}</span>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 5 }}>
          <span style={{ fontSize: 10, fontWeight: 700, background: `${w.levelColor}18`, border: `1px solid ${w.levelColor}40`, color: w.levelColor, borderRadius: 5, padding: "0.18rem 0.6rem" }}>{w.level}</span>
          <span style={{ fontSize: 11, color: "var(--muted)" }}>⏱ {w.duration}</span>
        </div>
      </div>
      <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1rem", lineHeight: 1.35, marginBottom: "0.65rem" }}>{w.title}</h3>
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: "0.85rem" }}>
        <span style={{ fontSize: 11 }}>{w.mode.includes("Online") ? "🌐" : "🏢"}{w.mode.includes("&") ? " 🏢" : ""}</span>
        <span style={{ fontSize: 12, color: w.color, fontWeight: 600 }}>{w.mode}</span>
      </div>
      <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.75, marginBottom: "1.25rem", flex: 1 }}>{w.desc}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: "1.25rem" }}>{w.topics.map(t => <Tag key={t} color={w.color}>{t}</Tag>)}</div>
      <button onClick={onEnquire} style={{ width: "100%", background: hov ? `${w.color}18` : "transparent", border: `1px solid ${w.color}50`, color: w.color, fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, padding: "0.65rem", borderRadius: 8, cursor: "pointer", transition: "all 0.2s" }}>Enquire Now →</button>
    </div>
  );
}

function Workshops({ setActivePage }) {
  const [tab, setTab] = useState("All");
  const modes = ["All","Online","Offline"];
  const filtered = tab === "All" ? WORKSHOPS : WORKSHOPS.filter(w => w.mode.toLowerCase().includes(tab.toLowerCase()));
  return (
    <section className="section-pad" style={{ background: "var(--bg2)" }}>
      <div className="grid-bg" />
      <div className="glow-orb" style={{ width: 500, height: 500, top: 0, left: "40%", background: "rgba(123,92,240,0.06)" }} />
      <div className="container">
        <SectionHeader tag="WORKSHOPS" title="Learn AI. Build AI. Lead AI." sub="Hands-on workshops for teams and leaders — available online and in-person. From AI fundamentals to advanced agent engineering." />
        <div className="filter-row" style={{ marginTop: "2.5rem" }}>
          {modes.map(m => <button key={m} onClick={() => setTab(m)} style={{ background: tab===m ? "rgba(0,212,255,0.1)" : "var(--surface)", border: `1px solid ${tab===m ? "rgba(0,212,255,0.35)" : "var(--border)"}`, color: tab===m ? "var(--accent)" : "var(--muted)", fontSize: 13, fontWeight: 500, padding: "0.42rem 1.2rem", borderRadius: 8, cursor: "pointer", transition: "all 0.2s" }}>{m}</button>)}
        </div>
        <div className="grid-auto" style={{ marginTop: "2.5rem" }}>
          {filtered.map(w => <WorkshopCard key={w.title} w={w} onEnquire={() => setActivePage("Contact")} />)}
        </div>
        <div className="cta-banner" style={{ marginTop: "3rem", background: "linear-gradient(135deg, rgba(0,212,255,0.07), rgba(123,92,240,0.07))", border: "1px solid rgba(0,212,255,0.15)", borderRadius: 18, padding: "2rem 2.5rem" }}>
          <div>
            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.2rem", marginBottom: "0.4rem" }}>Custom Workshop for Your Team?</h3>
            <p style={{ color: "var(--muted)", fontSize: 13.5 }}>We design bespoke AI training programs tailored to your team's skill level, tools, and business goals.</p>
          </div>
          <button onClick={() => setActivePage("Contact")} style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", border: "none", color: "#000", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, padding: "0.85rem 1.75rem", borderRadius: 9, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0 }}>Request Custom Workshop →</button>
        </div>
      </div>
    </section>
  );
}

// ─── PROCESS ──────────────────────────────────────────────────────────────────
const PROCESS_STEPS = [
  { n:"01", title:"Discovery", desc:"We deep-dive into your business goals, existing data, and workflows to define the right AI strategy." },
  { n:"02", title:"Architecture", desc:"Design the AI system architecture — selecting the right models, retrieval strategies, and integrations." },
  { n:"03", title:"Build & Test", desc:"Iterative development with continuous testing against real business data and user scenarios." },
  { n:"04", title:"Deploy", desc:"Production deployment with monitoring, observability, and ongoing optimization built in from day one." },
];

function Process() {
  return (
    <section className="section-pad">
      <div className="grid-bg" />
      <div className="container">
        <SectionHeader tag="HOW WE WORK" title="Our Process" sub="A proven development methodology that delivers production-ready AI — on time and on budget." />
        <div className="grid-4" style={{ marginTop: "3.5rem" }}>
          {PROCESS_STEPS.map((s, i) => (
            <div key={s.n} style={{ position: "relative", padding: "1.75rem", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16 }}>
              {i < PROCESS_STEPS.length - 1 && <div className="process-connector" style={{ position: "absolute", top: "2.25rem", right: "-0.75rem", width: "1.5rem", height: 1, background: "var(--border)", zIndex: 1 }} />}
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "2.2rem", background: "linear-gradient(135deg, var(--accent), var(--accent3))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "0.85rem", opacity: 0.5 }}>{s.n}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: "0.65rem", fontSize: "1rem" }}>{s.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: 13.5, lineHeight: 1.75 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
const TESTIMONIALS = [
  { name:"Sarah M.", role:"CTO, FinTech Startup", quote:"NgenAI delivered our RAG system ahead of schedule. The quality is exceptional and the team truly understood our business goals — not just the tech.", stars:5 },
  { name:"James K.", role:"Head of Operations, SaaS Co.", quote:"The autonomous sales agent they built has completely changed how we handle outbound. Genuine business impact from day one of deployment.", stars:5 },
  { name:"Priya R.", role:"VP Engineering, Legal Tech", quote:"Their expertise in LLMs and document AI is unmatched. The contract copilot is now indispensable to our legal team.", stars:5 },
];

function Testimonials() {
  return (
    <section className="section-pad" style={{ background: "var(--bg2)" }}>
      <div className="grid-bg" />
      <div className="container">
        <SectionHeader tag="CLIENT STORIES" title="What Our Clients Say" />
        <div className="grid-3" style={{ marginTop: "3.5rem" }}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: "1.75rem" }}>
              <div style={{ color: "var(--accent)", fontSize: 17, marginBottom: "1rem" }}>{"★".repeat(t.stars)}</div>
              <p style={{ color: "var(--text)", fontSize: 14.5, lineHeight: 1.8, marginBottom: "1.5rem", fontStyle: "italic" }}>"{t.quote}"</p>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13.5 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name:"", email:"", company:"", service:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.message.trim()) e.message = "Required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
  };

  const inp = (err) => ({ width: "100%", background: "var(--bg)", border: `1px solid ${err ? "#f87171" : "var(--border)"}`, borderRadius: 9, padding: "0.8rem 1rem", color: "var(--text)", fontFamily: "var(--font-body)", fontSize: 14 });
  const lbl = (text) => <label style={{ display: "block", fontSize: 11, fontWeight: 600, color: "var(--muted)", marginBottom: 7, letterSpacing: "0.05em" }}>{text}</label>;
  const err = (msg) => msg ? <div style={{ fontSize: 11, color: "#f87171", marginTop: 4 }}>{msg}</div> : null;

  return (
    <section className="section-pad">
      <div className="grid-bg" />
      <div className="glow-orb" style={{ width: 450, height: 450, bottom: 0, right: 0, background: "rgba(0,212,255,0.05)" }} />
      <div className="container">
        <SectionHeader tag="GET IN TOUCH" title="Let's Build Your AI Future" sub="Tell us about your project and we'll get back to you within 24 hours." />
        <div className="grid-2" style={{ marginTop: "4rem", alignItems: "start" }}>
          <div>
            {[{ icon:"📧", title:"Email Us", val:"hello@ngenai.io" }, { icon:"💬", title:"Schedule a Call", val:"calendly.com/ngenai" }, { icon:"📍", title:"Location", val:"Remote-First, Global" }].map(c => (
              <div key={c.title} style={{ display: "flex", gap: "1rem", marginBottom: "1.4rem", alignItems: "flex-start" }}>
                <div style={{ fontSize: 18, marginTop: 2 }}>{c.icon}</div>
                <div>
                  <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, letterSpacing: "0.05em", marginBottom: 3 }}>{c.title}</div>
                  <div style={{ fontSize: 14, color: "var(--text)" }}>{c.val}</div>
                </div>
              </div>
            ))}
            <div style={{ background: "linear-gradient(135deg, rgba(0,212,255,0.08), rgba(123,92,240,0.08))", border: "1px solid rgba(0,212,255,0.18)", borderRadius: 14, padding: "1.4rem", marginTop: "0.5rem" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, marginBottom: 7, fontSize: "1rem" }}>Free AI Consultation</div>
              <div style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>Not sure where to start? Book a free 30-minute strategy session to explore how AI can transform your business.</div>
            </div>
          </div>

          {submitted ? (
            <div style={{ background: "var(--surface)", border: "1px solid rgba(0,212,255,0.3)", borderRadius: 18, padding: "4rem 2rem", textAlign: "center" }}>
              <div style={{ fontSize: 44, marginBottom: "1rem" }}>✅</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.25rem", marginBottom: "0.75rem" }}>Message Sent!</h3>
              <p style={{ color: "var(--muted)" }}>Thanks {form.name}! We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18, padding: "2rem" }}>
              <div className="form-grid" style={{ marginBottom: "1.1rem" }}>
                <div>{lbl("NAME *")}<input value={form.name} onChange={e => { setForm(f=>({...f,name:e.target.value})); setErrors(er=>({...er,name:""})); }} placeholder="Your name" style={inp(errors.name)} />{err(errors.name)}</div>
                <div>{lbl("EMAIL *")}<input value={form.email} onChange={e => { setForm(f=>({...f,email:e.target.value})); setErrors(er=>({...er,email:""})); }} placeholder="your@email.com" style={inp(errors.email)} type="email" />{err(errors.email)}</div>
              </div>
              <div className="form-grid" style={{ marginBottom: "1.1rem" }}>
                <div>{lbl("COMPANY")}<input value={form.company} onChange={e => setForm(f=>({...f,company:e.target.value}))} placeholder="Company name" style={inp(false)} /></div>
                <div>
                  {lbl("SERVICE INTEREST")}
                  <select value={form.service} onChange={e => setForm(f=>({...f,service:e.target.value}))} style={{ ...inp(false), cursor: "pointer" }}>
                    <option value="">Select a service</option>
                    <option>RAG Systems</option><option>Agentic AI</option><option>AI Copilots</option>
                    <option>Process Automation</option><option>Workshops</option><option>AI Deployment</option><option>Other</option>
                  </select>
                </div>
              </div>
              <div style={{ marginBottom: "1.5rem" }}>
                {lbl("MESSAGE *")}
                <textarea value={form.message} onChange={e => { setForm(f=>({...f,message:e.target.value})); setErrors(er=>({...er,message:""})); }} placeholder="Tell us about your project, goals, and timeline..." rows={5} style={{ ...inp(errors.message), resize: "vertical" }} />
                {err(errors.message)}
              </div>
              <button onClick={handleSubmit} style={{ width: "100%", background: "linear-gradient(135deg, var(--accent), var(--accent2))", border: "none", color: "#000", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15, padding: "0.95rem", borderRadius: 9, cursor: "pointer" }}>Send Message →</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ setActivePage }) {
  const navPages = ["About","Services","Projects","Workshops","Contact"];
  const cols = {
    "Company": ["About","Services","Projects","Workshops","Contact"],
    "Services": ["RAG Systems","Agentic AI","AI Copilots","Process Automation"],
    "Connect": ["hello@ngenai.io","LinkedIn","Twitter / X","GitHub"],
  };
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", padding: "4rem 1.5rem 2rem" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="footer-grid" style={{ marginBottom: "3.5rem" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1.1rem" }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: "linear-gradient(135deg, var(--accent), var(--accent3))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14, color: "#000" }}>N</div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>ngen<span style={{ color: "var(--accent)" }}>AI</span></span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: 13.5, lineHeight: 1.75, maxWidth: 280 }}>AI development studio specializing in RAG and Agentic AI systems. We transform business data into intelligent, actionable AI solutions.</p>
          </div>
          {Object.entries(cols).map(([col, items]) => (
            <div key={col}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: "0.07em", marginBottom: "1.1rem", color: "var(--muted)" }}>{col.toUpperCase()}</div>
              {items.map(item => (
                <div key={item} onClick={() => navPages.includes(item) && setActivePage(item)} style={{ fontSize: 13.5, color: "var(--muted)", marginBottom: "0.55rem", cursor: navPages.includes(item) ? "pointer" : "default" }}>{item}</div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1.75rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <div style={{ fontSize: 12.5, color: "var(--muted)" }}>© 2025 Next Generation AI. All rights reserved.</div>
          <div style={{ fontSize: 12.5, color: "var(--muted)" }}>Built with ❤️ and AI</div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage] = useState("Home");
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [activePage]);

  const renderPage = () => {
    switch (activePage) {
      case "Home":      return <><Hero setActivePage={setActivePage} /><Services /><Workshops setActivePage={setActivePage} /><Process /><Testimonials /></>;
      case "Services":  return <Services />;
      case "About":     return <About />;
      case "Projects":  return <Projects />;
      case "Workshops": return <Workshops setActivePage={setActivePage} />;
      case "Contact":   return <Contact />;
      default:          return null;
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      <Nav activePage={activePage} setActivePage={setActivePage} />
      <main>{renderPage()}</main>
      <Footer setActivePage={setActivePage} />
    </>
  );
}
