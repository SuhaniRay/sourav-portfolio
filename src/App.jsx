import React, { useState } from "react";
import { Menu, X, ArrowUpRight, MessageCircle, Mail, Clock, BarChart3, ChevronRight, CheckCircle2, Quote } from "lucide-react";

// ---- Design tokens ----
const C = {
  navy: "#0D0714",
  navyDeep: "#050208",
  paper: "#F3EEFB",       // ab light hai — text ke liye
  paperDim: "#e0d2bfb2",    // dim light text
  brass: "#E67E22",
  brassLight: "#FF9F45",
  teal: "#8B5CF6",
  ink: "#F3EEFB",         // ye bhi light kar diya, kyunki poora theme dark rahega
  line: "rgba(139, 92, 246, 0.18)",
  lineDark: "rgba(139, 92, 246, 0.12)",
};
  

const courses = [
  { code: "GATE-500", tag: "GATE Prep · All branches", title: "GATE Core Crash Course", weeks: "16 weeks", level: "All branches", price: "₹9,999", desc: "Formula sheets, PYQ drills and weekly full-length mocks with All-India ranking." },
  { code: "ME-401", tag: "Mechanical", title: "Machine Design Intensive", weeks: "10 weeks", level: "Advanced", price: "₹6,499", desc: "Gear trains, shaft design and fatigue analysis, with weekly CAD problem sets." },
  { code: "EE-302", tag: "Electrical", title: "Circuit & Network Analysis", weeks: "8 weeks", level: "Intermediate", price: "₹4,999", desc: "Kirchhoff's laws through two-port networks, with lab problems every week." },
  { code: "CE-210", tag: "Civil", title: "Structural Analysis Masterclass", weeks: "12 weeks", level: "Advanced", price: "₹7,299", desc: "Determinate and indeterminate structures, moment distribution, real bridge cases." },
  { code: "CS-150", tag: "Computer Science", title: "Data Structures for Placements", weeks: "6 weeks", level: "Beginner \u2013 Intermediate", price: "₹3,999", desc: "DSA fundamentals mapped to campus interview patterns, with daily drills." },
];

const testimonials = [
  { name: "Ritika", batch: "Cohort 2 · Mechanical", quote: "I joined with a shaky grip on core subjects and a GATE attempt already behind me. The way Sourav breaks down machine design, step by step, finally made the concepts stick. Cleared GATE this year with a rank I'm proud of." },
  { name: "Aman", batch: "Cohort 3 · Electrical", quote: "Before this, circuit theory felt like memorizing formulas. Sourav sir teaches it like a story, why each law exists, not just how to apply it. I now help juniors in my own college with the same problems that used to scare me." },
  { name: "Priyanshi", batch: "Cohort 1 · Civil", quote: "The structural analysis course was tougher than my actual semester exam, in a good way. Real bridge case studies made it click. Three months later I'm doing a summer internship at a structural firm because of the portfolio I built here." },
];

function Gear({ size = 220, color = C.brass, spin = true, teeth = 12 }) {
  const cx = 250, cy = 250, rOuter = 150, rInner = 118, toothW = 34, toothH = 40;
  return (
    <svg viewBox="0 0 500 500" width={size} height={size} style={{ animation: spin ? "spin-slow 40s linear infinite" : "none" }}>
      <circle cx={cx} cy={cy} r={rInner} fill="none" stroke={color} strokeWidth="2.5" opacity="0.9" />
      <circle cx={cx} cy={cy} r={60} fill="none" stroke={color} strokeWidth="2.5" opacity="0.9" />
      <circle cx={cx} cy={cy} r={10} fill={color} />
      {Array.from({ length: teeth }).map((_, i) => {
        const angle = (360 / teeth) * i;
        return (
          <g key={i} transform={`rotate(${angle} ${cx} ${cy})`}>
            <rect x={cx - toothW / 2} y={cy - rOuter - toothH / 2} width={toothW} height={toothH} fill="none" stroke={color} strokeWidth="2.5" />
          </g>
        );
      })}
      {Array.from({ length: 6 }).map((_, i) => {
        const angle = (360 / 6) * i + 15;
        return (
          <line x1={cx} y1={cy} x2={cx + rInner * Math.cos((angle * Math.PI) / 180)} y2={cy + rInner * Math.sin((angle * Math.PI) / 180)} stroke={color} strokeWidth="1.5" opacity="0.5" key={i} />
        );
      })}
    </svg>
  );
}

function CircuitTraces() {
  const paths = ["M 20 60 H 140 V 160 H 260", "M 40 260 H 100 V 340 H 220 V 300", "M 380 40 V 120 H 300", "M 420 200 H 340 V 280", "M 60 400 H 180 V 440"];
  const nodes = [[140, 60], [260, 160], [220, 340], [380, 40], [300, 120], [420, 200], [180, 400]];
  return (
    <svg viewBox="0 0 500 500" className="absolute inset-0 w-full h-full" style={{ opacity: 0.5 }}>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={C.teal} strokeWidth="1.5" className="draw-path" style={{ animationDelay: `${i * 0.25}s` }} />
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" fill={C.brassLight} className="node-fade" style={{ animationDelay: `${0.6 + i * 0.15}s` }} />
      ))}
    </svg>
  );
}

const learnItems = [
  "First-principles grounding, not shortcut tricks that fall apart under viva questions",
  "Weekly problem sets modeled on real GATE and university exam patterns",
  "Doubt-clearing sessions with Sourav and mentors from each branch",
  "A private batch community to study alongside people on the same track",
  "Recorded sessions you can revisit before every exam cycle",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
         <div style={{ background: C.navy, color: C.paper, fontFamily: "'Inter', sans-serif" }} className="min-h-screen w-full">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');
        @keyframes draw { to { stroke-dashoffset: 0; } }
        .node-fade { opacity: 0; animation: fadeIn 0.4s ease-out forwards; }
        @keyframes fadeIn { to { opacity: 1; } }
        @keyframes spin-slow { to { transform: rotate(360deg); } }
        ..grid-bg { background-image: none; }
.grid-bg-dark { background-image: none; }
       .font-display { font-family: 'Outfit', sans-serif; }
.font-mono { font-family: 'Inter', sans-serif; }
        .course-card { transition: transform 0.25s ease, border-color 0.25s ease; }
        .course-card:hover { transform: translateY(-4px); }
        @media (prefers-reduced-motion: reduce) {
          .draw-path, .node-fade, [style*="spin-slow"] { animation: none !important; opacity: 1 !important; stroke-dashoffset: 0 !important; }
        }
      `}</style>

      <header className="sticky top-0 z-30 backdrop-blur" style={{ background: "rgba(15,36,56,0.88)", borderBottom: `1px solid ${C.line}` }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center font-display font-semibold text-sm" style={{ border: `1.5px solid ${C.brass}`, color: C.brassLight }}>SC</div>
            <div className="leading-tight">
              <p className="font-display font-semibold text-sm md:text-base" style={{ color: C.paper }}>Sourav Chakraborty</p>
              <p className="font-mono text-[10px] tracking-wide uppercase" style={{ color: C.teal }}>Engineering, precisely taught</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wide uppercase">
            <a href="#about" style={{ color: C.paper }} className="hover:opacity-70">About</a>
            <a href="#testimonials" style={{ color: C.paper }} className="hover:opacity-70">Stories</a>
            <a href="#courses" style={{ color: C.paper }} className="hover:opacity-70">Courses</a>
            <a href="#contact" className="px-4 py-2 font-semibold flex items-center gap-1" style={{ background: C.brass, color: C.navyDeep }}>Enroll now <ArrowUpRight size={14} /></a>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: C.paper }} aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-5 pb-5 flex flex-col gap-4 font-mono text-xs uppercase tracking-wide" style={{ borderTop: `1px solid ${C.line}` }}>
            <a href="#about" className="pt-4" style={{ color: C.paper }} onClick={() => setMenuOpen(false)}>About</a>
            <a href="#testimonials" style={{ color: C.paper }} onClick={() => setMenuOpen(false)}>Stories</a>
            <a href="#courses" style={{ color: C.paper }} onClick={() => setMenuOpen(false)}>Courses</a>
            <a href="#contact" className="px-4 py-2 text-center font-semibold" style={{ background: C.brass, color: C.navyDeep }} onClick={() => setMenuOpen(false)}>Enroll now</a>
          </div>
        )}
      </header>

      <section className="relative grid-bg overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color: C.brassLight }}>Not Just an Engineering Cohort</p>
            <h1 className="font-display font-semibold leading-[1.05] text-4xl md:text-5xl mb-6" style={{ color: C.paper }}>
              Build your engineering fundamentals like they're load-bearing.
            </h1>
            <p className="text-base md:text-lg mb-8" style={{ color: C.paperDim, maxWidth: "38ch" }}>
              A cohort-style program by Sourav Chakraborty for students who want core engineering and GATE prep taught from first principles, not shortcuts.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#courses" className="px-6 py-3 font-mono text-sm font-semibold flex items-center gap-2" style={{ background: C.brass, color: C.navyDeep }}>View courses <ChevronRight size={16} /></a>
              <a href="#testimonials" className="px-6 py-3 font-mono text-sm font-semibold flex items-center gap-2" style={{ border: `1.5px solid ${C.line}`, color: C.paper }}>Read student stories</a>
            </div>
            <div className="flex gap-8 mt-12 font-mono">
              <div><p className="text-2xl font-semibold" style={{ color: C.brassLight }}>3,200+</p><p className="text-[11px] uppercase tracking-wide" style={{ color: C.paperDim }}>Engineers trained</p></div>
              <div><p className="text-2xl font-semibold" style={{ color: C.brassLight }}>5</p><p className="text-[11px] uppercase tracking-wide" style={{ color: C.paperDim }}>Branches covered</p></div>
              <div><p className="text-2xl font-semibold" style={{ color: C.brassLight }}>4.8/5</p><p className="text-[11px] uppercase tracking-wide" style={{ color: C.paperDim }}>Avg. course rating</p></div>
            </div>
          </div>
          <div className="relative h-[320px] md:h-[420px] flex items-center justify-center">
            <CircuitTraces />
            <Gear size={260} />
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-20" style={{ background: C.navyDeep }}>
        <div className="max-w-4xl mx-auto px-5 md:px-8 text-center">
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color: C.teal }}>Who's teaching</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl mb-5" style={{ color: C.paper }}>
            Hi, I'm Sourav &mdash; I teach engineering the way I wish someone had taught me.
          </h2>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: C.paperDim }}>
            I spent years watching sharp students lose marks and confidence, not because the subject was beyond them, but because it was taught as formulas to memorize instead of ideas to understand. This cohort is my attempt to fix that: core engineering and GATE prep, taught slowly enough to actually stick, with mentors who answer your 11pm doubt messages.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20" style={{ background: C.paper }}>
        <div className="max-w-5xl mx-auto px-5 md:px-8">
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2 text-center" style={{ color: C.teal }}>Inside the cohort</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl mb-10 text-center" style={{ color: C.ink }}>What you actually get</h2>
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {learnItems.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4" style={{ background: C.navy, border: `1px solid ${C.line}` }}>
                <CheckCircle2 size={18} style={{ color: C.brassLight, flexShrink: 0, marginTop: 2 }} />
                <p className="text-sm" style={{ color: C.paperDim }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 md:py-20 grid-bg-dark" style={{ background: C.navy }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2 text-center" style={{ color: C.teal }}>In their words</p>
          <h2 className="font-display font-semibold text-2xl md:text-3xl mb-10 text-center" style={{ color: C.paper }}>Student stories</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <div key={i} className="p-5 flex flex-col" style={{ background: C.navyDeep, border: `1px solid ${C.line}` }}>
                <Quote size={20} style={{ color: C.brass, marginBottom: 12 }} />
                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: C.paperDim }}>{t.quote}</p>
                <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 12 }}>
                  <p className="font-display font-semibold text-sm" style={{ color: C.paper }}>{t.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-wide" style={{ color: C.brassLight }}>{t.batch}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="courses" className="py-16 md:py-24" style={{ background: C.paper }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] uppercase mb-2" style={{ color: C.teal }}>Catalog</p>
              <h2 className="font-display font-semibold text-3xl md:text-4xl" style={{ color: C.ink }}>Courses & services</h2>
            </div>
            <p className="font-mono text-xs" style={{ color: "#5C5647", maxWidth: "28ch" }}>Every course ships with a syllabus, weekly problem sets and mentor office hours.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {courses.map((c) => (
              <div key={c.code} className="course-card flex flex-col justify-between" style={{ background: C.navy, border: `1px solid ${C.line}` }}>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs px-2 py-1" style={{ border: `1px solid ${C.brass}`, color: C.brassLight }}>{c.code}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wide" style={{ color: C.teal }}>{c.tag}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2" style={{ color: C.paper }}>{c.title}</h3>
                  <p className="text-sm mb-5" style={{ color: C.paperDim }}>{c.desc}</p>
                  <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-wide" style={{ color: C.paperDim }}>
                    <span className="flex items-center gap-1"><Clock size={12} /> {c.weeks}</span>
                    <span className="flex items-center gap-1"><BarChart3 size={12} /> {c.level}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between px-5 py-4" style={{ borderTop: `1px solid ${C.line}` }}>
                  <span className="font-display font-semibold text-lg" style={{ color: C.brassLight }}>{c.price}</span>
                  <a href="#contact" className="font-mono text-xs font-semibold flex items-center gap-1" style={{ color: C.paper }}>Enroll <ArrowUpRight size={13} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="py-14" style={{ background: C.navyDeep, borderTop: `1px solid ${C.line}` }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h3 className="font-display font-semibold text-2xl mb-2" style={{ color: C.paper }}>Ready to start building?</h3>
            <p className="text-sm" style={{ color: C.paperDim }}>Reach out for a syllabus, a batch schedule, or just to ask a question.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#" className="px-5 py-3 font-mono text-sm font-semibold flex items-center justify-center gap-2" style={{ background: C.teal, color: C.navyDeep }}><MessageCircle size={16} /> WhatsApp community</a>
            <a href="#" className="px-5 py-3 font-mono text-sm font-semibold flex items-center justify-center gap-2" style={{ border: `1.5px solid ${C.line}`, color: C.paper }}><Mail size={16} /> Email us</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-5 md:px-8 mt-10 pt-6 font-mono text-[11px] uppercase tracking-wide" style={{ borderTop: `1px solid ${C.line}`, color: C.paperDim }}>
          &copy; {new Date().getFullYear()} Sourav Chakraborty &middot; Engineering courses
        </div>
      </footer>
    </div>
  );
}
