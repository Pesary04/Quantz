import { useEffect, useRef, useState } from "react";
import { X, Plane, Home as HomeIcon, Car, FileText } from "lucide-react";

/**
 * Festive season switch.
 * Everything in this file renders only between FESTIVE_START and FESTIVE_END,
 * so the site returns to normal on its own in January.
 */
const FESTIVE_START = new Date("2026-11-25T00:00:00+02:00");
const FESTIVE_END = new Date("2027-01-15T00:00:00+02:00");

export function isFestive(now: Date = new Date()) {
  return now >= FESTIVE_START && now < FESTIVE_END;
}

const GOLD = "#C9A44C";

/* ------------------------------------------------------------------ */
/* Announcement bar above the navbar                                   */
/* ------------------------------------------------------------------ */
export function FestiveBar() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    try { if (sessionStorage.getItem("festive-bar") === "closed") setHidden(true); } catch {}
  }, []);
  if (!isFestive() || hidden) return null;

  const close = () => {
    setHidden(true);
    try { sessionStorage.setItem("festive-bar", "closed"); } catch {}
  };

  return (
    <div className="festive-bar relative text-white text-[13px]" data-testid="festive-bar">
      <div className="max-w-7xl mx-auto px-10 py-2.5 text-center">
        <span className="text-[#E8D49A]">✦</span>
        <span className="mx-2">Merry Christmas from the Quantz team.<span className="hidden md:inline"> Travelling this December? Make sure your cover travels with you.</span></span>
        <a href="#festive" className="font-semibold underline underline-offset-4 decoration-[#C9A44C] hover:text-[#E8D49A]">
          See our holiday checklist
        </a>
      </div>
      <button
        onClick={close}
        aria-label="Close season's greetings"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-white/70 hover:text-white hover:bg-white/10"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Gentle gold light-fall for the hero (respects reduced motion)       */
/* ------------------------------------------------------------------ */
export function HeroSparkle() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isFestive()) return;
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, raf = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = w < 640 ? 28 : 60;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vy: Math.random() * 0.35 + 0.15,
      drift: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.45,
      a: Math.random() * 0.5 + 0.35,
      flake: Math.random() < 0.3,
      size: Math.random() * 4 + 4,
      rot: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.006,
    }));

    const drawFlake = (x: number, y: number, size: number, rot: number, color: string) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(0, -size);
        ctx.moveTo(0, -size * 0.55); ctx.lineTo(size * 0.22, -size * 0.75);
        ctx.moveTo(0, -size * 0.55); ctx.lineTo(-size * 0.22, -size * 0.75);
        ctx.stroke();
      }
      ctx.restore();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        if (f.flake) {
          ctx.shadowBlur = 0;
          drawFlake(f.x, f.y, f.size, f.rot, f.gold ? `rgba(232,212,154,${f.a})` : `rgba(255,255,255,${f.a})`);
          continue;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold ? `rgba(232,212,154,${f.a})` : `rgba(255,255,255,${f.a * 0.8})`;
        ctx.shadowColor = f.gold ? "rgba(201,164,76,0.8)" : "rgba(255,255,255,0.6)";
        ctx.shadowBlur = 6;
        ctx.fill();
      }
    };

    const tick = () => {
      for (const f of flakes) {
        f.y += f.vy;
        f.drift += 0.01;
        f.x += Math.sin(f.drift) * 0.25;
        f.rot += f.spin;
        if (f.y > h + 4) { f.y = -4; f.x = Math.random() * w; }
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    if (reduce) draw(); else tick();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  if (!isFestive()) return null;
  return <canvas ref={ref} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true" />;
}

/** A row of softly twinkling Christmas lights under the header. */
export function StringLights() {
  if (!isFestive()) return null;
  return (
    <div className="string-lights" aria-hidden="true">
      <span className="string-lights__wire" />
      <span className="string-lights__bulbs string-lights__bulbs--a" />
      <span className="string-lights__bulbs string-lights__bulbs--b" />
      <span className="string-lights__bulbs string-lights__bulbs--c" />
    </div>
  );
}

const BAUBLES = [
  { x: 40, len: 70, r: 16, color: "#C9A44C", delay: "0s" },
  { x: 110, len: 120, r: 22, color: "#8E1F2A", delay: "-1.2s" },
  { x: 185, len: 50, r: 13, color: "#1F5C45", delay: "-2.1s" },
  { x: 245, len: 95, r: 18, color: "#C9A44C", delay: "-0.6s" },
];

/** Hanging baubles in the top-right of the hero (desktop only). */
export function HangingBaubles() {
  if (!isFestive()) return null;
  return (
    <div className="absolute top-0 right-[6%] hidden lg:block pointer-events-none" aria-hidden="true">
      <svg width="290" height="170" viewBox="0 0 290 170" fill="none">
        <defs>
          {BAUBLES.map((b, i) => (
            <radialGradient key={i} id={`bauble-${i}`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
              <stop offset="25%" stopColor={b.color} />
              <stop offset="100%" stopColor="#0E1E3A" />
            </radialGradient>
          ))}
        </defs>
        {BAUBLES.map((b, i) => (
          <g key={i} className="bauble" style={{ transformOrigin: `${b.x}px 0px`, animationDelay: b.delay }}>
            <line x1={b.x} y1="0" x2={b.x} y2={b.len} stroke="#C9A44C" strokeOpacity="0.7" strokeWidth="1" />
            <rect x={b.x - 4} y={b.len - 2} width="8" height="6" rx="1.5" fill="#C9A44C" />
            <circle cx={b.x} cy={b.len + 4 + b.r} r={b.r} fill={`url(#bauble-${i})`} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Minimal geometric Christmas tree drawn in gold lines. */
function GoldTree() {
  return (
    <svg viewBox="0 0 120 150" className="w-24 h-32 mb-8" fill="none" aria-hidden="true">
      <path d="M60 6 L64 14 L73 15 L66 21 L68 30 L60 25 L52 30 L54 21 L47 15 L56 14 Z" fill="#E8D49A" className="tree-star" />
      <path d="M60 34 L84 66 L72 66 L96 100 L80 100 L108 136 L12 136 L40 100 L24 100 L48 66 L36 66 Z"
        stroke="#C9A44C" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M44 80 Q60 88 78 78 M34 116 Q60 126 88 112" stroke="#C9A44C" strokeOpacity="0.55" strokeWidth="1" />
      {[[50, 60], [70, 74], [42, 96], [66, 92], [84, 118], [36, 124], [58, 120]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.6" fill={i % 3 === 0 ? "#8E1F2A" : i % 3 === 1 ? "#E8D49A" : "#3E8F6B"} className="tree-light" style={{ animationDelay: `${i * 0.35}s` }} />
      ))}
      <rect x="54" y="136" width="12" height="10" rx="1" fill="#C9A44C" fillOpacity="0.6" />
    </svg>
  );
}

/** Small greeting shown above the hero headline during the season. */
export function HeroGreeting() {
  if (!isFestive()) return null;
  return (
    <p className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-[#C9A44C]/50 bg-white/5 backdrop-blur-sm text-[#E8D49A] text-sm">
      <span aria-hidden="true">✦</span> Merry Christmas from all of us at Quantz
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* Holiday checklist section                                           */
/* ------------------------------------------------------------------ */
const checklist = [
  { icon: Car, title: "Driving home for the holidays", desc: "Check that your vehicle cover is active and your roadside assistance number is saved in your phone." },
  { icon: HomeIcon, title: "Leaving the house empty", desc: "Confirm your home contents cover includes theft while you’re away, and that your alarm details are up to date." },
  { icon: Plane, title: "Travelling abroad", desc: "Medical costs outside Namibia can be steep. Make sure your gap or travel cover goes where you go." },
  { icon: FileText, title: "Starting the new year right", desc: "January is a good time to review beneficiaries, your will and your retirement contributions." },
];

export function FestiveSection() {
  if (!isFestive()) return null;
  return (
    <section id="festive" className="festive-section relative overflow-hidden py-20 md:py-28" data-testid="festive-section">
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-32">
            <GoldTree />
            <h2 className="font-display text-white text-4xl md:text-5xl leading-[1.1] mb-6">
              Merry Christmas and a safe festive season
            </h2>
            <p className="text-blue-100/80 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              Thank you for trusting Quantz with what matters most this year. Before you switch off,
              a few quick checks can save a lot of stress in January. From all of us, a happy and prosperous 2027.
            </p>
            <button
              onClick={() => document.dispatchEvent(new CustomEvent("openAdvisorModal"))}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-[#14294A] transition-transform hover:-translate-y-0.5"
              style={{ background: "linear-gradient(135deg, #E8D49A, #C9A44C)" }}
            >
              Book a holiday cover check
            </button>
          </div>

          <ul className="grid sm:grid-cols-2 gap-px rounded-2xl overflow-hidden bg-white/10 border border-white/10">
            {checklist.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="bg-[#0F2A24]/60 backdrop-blur-sm p-7">
                <Icon className="w-6 h-6 mb-5" style={{ color: GOLD }} aria-hidden="true" />
                <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
                <p className="text-blue-100/70 text-sm leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
