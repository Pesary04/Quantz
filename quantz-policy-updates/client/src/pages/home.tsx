import { useState, useEffect, useRef, useCallback } from "react";
import {
  Shield, Car, HeartPulse, TrendingUp, PiggyBank, Banknote,
  CheckCircle2, Phone, Mail, MapPin, Menu, X, ArrowRight, Star,
  Users, Award, Globe, ChevronRight, ChevronLeft, ShieldCheck,
  Scroll, FileDown, UserCircle, BarChart2, Briefcase, Clock
} from "lucide-react";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import { Link } from "wouter";
import { FooterDisclaimer, FormDisclaimer } from "@/components/legal-disclaimer";
import { HoneypotField, useBotProtection } from "@/components/bot-protection";
import { LatestNewsPopup } from "@/components/latest-news-popup";
import { NewsletterSpotlight } from "@/components/newsletter-spotlight";
import { PolicyUpdateNotice, POLICY_UPDATE_TOPIC, POLICY_UPDATE_EVENT } from "@/components/policy-updates";
import { FestiveBar, FestiveSection, HeroSparkle, HeroGreeting, HangingBaubles, StringLights, isFestive } from "@/components/festive";
import { advisorMessageSchema, contactSchema, firstError, vehicleQuoteSchema } from "@shared/enquiry-validation";
import {
  useSiteContent, useSiteSettings, serviceIcon, serviceTheme, telHref,
} from "@/lib/site-content";
import {
  EMPTY_VEHICLE, VEHICLE_CLIENT_FIELDS, VEHICLE_DETAIL_FIELDS, WHATSAPP_URL,
} from "@/lib/quote-config";

const SOCIAL_LINKS = [
  { Icon: SiFacebook, label: "Facebook", href: "https://www.facebook.com/profile.php?id=61583774184552", bgStyle: { backgroundColor: "#1877F2" } },
  { Icon: SiInstagram, label: "Instagram", href: "https://www.instagram.com/quantz_financial_/", bgStyle: { background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)" } },
  { Icon: SiWhatsapp, label: "WhatsApp", href: "https://whatsapp.com/channel/0029VbCRTzjB4hdVbtBM1V3s", bgStyle: { backgroundColor: "#25D366" } },
];

const BLUE = "#2D6FA3";
const DARK = "#1C3F6E";


function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Partners", href: "#partners" },
    { label: "News & Insights", href: "/news" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 site-header" data-testid="navbar">
      <FestiveBar />
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-24">
        <a href="#home" className="flex-shrink-0" data-testid="logo">
          <img src="/quantz-logo-white-text.png" alt="Quantz Financial Services" className="h-24 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Main navigation" data-testid="nav-links">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-sm font-semibold text-white/90 hover:text-white transition-colors relative group"
              data-testid={`link-${l.label.toLowerCase().replace(" ", "-")}`}
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300"/>
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map(({ Icon, label, href, bgStyle }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-7 h-7 rounded-lg text-white flex items-center justify-center transition-all hover:opacity-80 hover:shadow-md"
                style={bgStyle}
                data-testid={`link-social-${label.toLowerCase()}`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true"/>
              </a>
            ))}
          </div>
          <div className="w-px h-5 bg-white/30"/>
          <a href="tel:+264818201522" className="flex items-center gap-1.5 text-sm text-white/90 hover:text-white transition-colors" data-testid="link-phone">
            <Phone className="w-3.5 h-3.5" aria-hidden="true"/>
            <span>+264 81 820 1522</span>
          </a>
          <a href="#contact"
            className="btn-gold px-5 py-2.5 rounded-lg text-sm font-semibold"
            data-testid="button-nav-cta"
          >Get a Quote</a>
        </div>
        <button className="md:hidden p-2 rounded-lg text-white hover:bg-white/10" onClick={() => setOpen(!open)} aria-label="Toggle menu" data-testid="button-mobile-menu">
          {open ? <X className="w-5 h-5"/> : <Menu className="w-5 h-5"/>}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/20 px-4 py-4 space-y-3" style={{ background: "#162D55" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block text-sm font-semibold text-white/90 hover:text-white py-2" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <div className="flex items-center gap-2 pt-1">
            {SOCIAL_LINKS.map(({ Icon, label, href, bgStyle }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-9 h-9 rounded-lg text-white flex items-center justify-center transition-all hover:opacity-80"
                style={bgStyle}
                data-testid={`link-social-mobile-${label.toLowerCase()}`}
              >
                <Icon className="w-4 h-4" aria-hidden="true"/>
              </a>
            ))}
          </div>
          <a href="#contact" className="block w-full text-center px-5 py-2.5 rounded-lg text-sm font-bold" style={{ background: "white", color: "#1E3F72" }}>Get a Quote</a>
        </div>
      )}
      <StringLights />
    </header>
  );
}

function HeroSection() {
  const festive = isFestive();
  return (
    <section id="home" className="hero relative overflow-hidden min-h-[640px] md:min-h-[720px] flex items-center" data-testid="hero-section">
      <div className="absolute inset-0">
        <img src="/images/hero-light.png" alt="Happy Namibian family" className="w-full h-full object-cover object-center scale-105" />
        <div className="absolute inset-0 hero-overlay"/>
      </div>
      <HeroSparkle />
      <HangingBaubles />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-24 md:py-32 w-full">
        <div className="max-w-2xl hero-copy">
          <HeroGreeting />
          <h1 className="font-display text-white text-[2.5rem] md:text-6xl lg:text-[4.25rem] leading-[1.05] mb-6" data-testid="hero-title">
            Your partner in financial confidence
          </h1>
          <p className="text-blue-50/85 text-base md:text-lg leading-relaxed mb-10 max-w-xl" data-testid="hero-description">
            {festive
              ? "This Christmas, protect the people and things you love, and step into 2027 with a plan for wealth and retirement that fits your life."
              : "From protecting your loved ones and assets to building wealth and planning for retirement, Quantz Financial Services supports you with solutions tailored to your evolving needs."}
          </p>
          <div className="flex flex-wrap gap-3" data-testid="hero-cta">
            <a href="#contact"
              className="btn-gold flex items-center gap-2 px-7 py-4 font-semibold rounded-xl text-sm"
              data-testid="button-get-quote-hero"
            >Get a free quote <ArrowRight className="w-4 h-4" aria-hidden="true"/></a>
            <a href="#services"
              className="flex items-center gap-2 px-7 py-4 border border-white/40 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-white/70 transition-colors text-sm backdrop-blur-sm"
              data-testid="button-our-services"
            >Explore services</a>
          </div>
          <dl className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/15 max-w-lg">
            {[
              { value: "500+", label: "Clients served" },
              { value: "2007", label: "Trusted since" },
              { value: "14", label: "Regions, nationwide" },
            ].map(({ value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-white text-3xl md:text-4xl">{value}</dd>
                <dd className="text-blue-100/70 text-xs md:text-sm mt-1">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    id: "life-insurance",
    icon: Shield,
    title: "Life Insurance",
    subtitle: "Protect Your Family's Future",
    image: "/images/life-insurance.png",
    color: "from-blue-500 to-blue-700",
    iconColor: "text-blue-600",
    bg: "bg-blue-100",
    items: ["Life Cover", "Critical Illness Cover", "Disability Protection", "Death Benefits for Family Security"],
  },
  {
    id: "pension-fund-individuals",
    icon: PiggyBank,
    title: "Pension Fund for Individuals",
    subtitle: "Secure Your Personal Retirement",
    image: "/images/retirement.png",
    color: "from-indigo-500 to-indigo-700",
    iconColor: "text-indigo-600",
    bg: "bg-indigo-100",
    items: ["Flexible Contribution Options", "Tax-Efficient Retirement Savings", "Guaranteed Income in Retirement", "Easy Access to Your Funds When Needed"],
  },
  {
    id: "pension-fund-groups",
    icon: Briefcase,
    title: "Pension Fund for Groups",
    subtitle: "Employee Pension Fund Solutions",
    image: "/images/pension-fund-groups.jpg",
    color: "from-violet-500 to-violet-700",
    iconColor: "text-violet-600",
    bg: "bg-violet-100",
    items: ["Group Pension Fund Administration", "Customised Fund Rules for Your Company", "Competitive Investment Options", "Full Compliance and Regulatory Support"],
  },
  {
    id: "medical-aid",
    icon: HeartPulse,
    title: "Medical Aid Gap Cover",
    subtitle: "Comprehensive Health Cover",
    image: "/images/medical-aid.png",
    color: "from-sky-500 to-sky-700",
    iconColor: "text-sky-600",
    bg: "bg-sky-100",
    items: ["Fill Gaps in Existing Medical Cover", "Flexible Gap Options for Peace of Mind"],
  },
  {
    id: "short-term-insurance",
    icon: Car,
    title: "Short-term Insurance",
    subtitle: "Protect Your Assets",
    image: "/images/short-term-insurance.png",
    color: "from-cyan-500 to-cyan-700",
    iconColor: "text-cyan-600",
    bg: "bg-cyan-100",
    items: ["Cover for Business Assets and Property", "Cover for Vehicles, Gadgets and Household Items"],
  },
  {
    id: "retirement-annuity",
    icon: TrendingUp,
    title: "Retirement Annuity",
    subtitle: "Plan for the Long Term",
    image: "/images/retirement.png",
    color: "from-blue-600 to-indigo-700",
    iconColor: "text-blue-700",
    bg: "bg-blue-100",
    items: ["Long-Term Retirement Planning", "Secure Income for Retirement"],
  },
  {
    id: "savings-investment",
    icon: Banknote,
    title: "Savings & Investment",
    subtitle: "Grow Your Wealth",
    image: "/images/savings-investment.png",
    color: "from-teal-500 to-blue-600",
    iconColor: "text-teal-600",
    bg: "bg-teal-100",
    items: ["Structured Savings Plans", "Guaranteed Growth Opportunities"],
  },
  {
    id: "wills-estates",
    icon: Scroll,
    title: "Wills & Estates",
    subtitle: "Secure Your Legacy",
    image: "/images/wills-estates.jpg",
    color: "from-[#1E3F72] to-[#00A896]",
    iconColor: "text-[#1E3F72]",
    bg: "bg-teal-50",
    items: ["Drafting and Updating of Wills", "Estate Planning and Administration", "Trust Formation", "Inheritance and Succession Planning"],
  },
];

function ServicesSection() {
  const { services } = useSiteContent();
  return (
    <section id="services" className="py-20 md:py-28 bg-white" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="section-kicker mb-4">What We Offer</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4" data-testid="services-title">
            Comprehensive Financial Protection
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">
            Tailored solutions for individuals and businesses from protection to growth.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {services.map((svc, i) => {
            const Icon = serviceIcon(svc.icon);
            const theme = serviceTheme(svc.theme);
            return (
            <a
              key={i}
              href={svc.href || "#contact"}
              className="group card-lift bg-white rounded-2xl border border-slate-200/70 overflow-hidden flex flex-col"
              data-testid={`card-service-${i}`}
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={svc.image}
                  alt={svc.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"/>
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end gap-3">
                  <div className={`w-10 h-10 rounded-xl ${theme.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-5 h-5 ${theme.iconColor}`} aria-hidden="true"/>
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">{svc.title}</p>
                    <p className="text-blue-200 text-xs">{svc.subtitle}</p>
                  </div>
                </div>
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${theme.color}`}/>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <ul className="space-y-2.5 flex-1">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                      <ChevronRight className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true"/>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-600">Learn more</span>
                  <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" aria-hidden="true"/>
                </div>
              </div>
            </a>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <button
            onClick={() => document.dispatchEvent(new CustomEvent("openAdvisorModal"))}
            className="inline-flex items-center gap-2 px-8 py-4 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all text-sm"
            style={{ background: "linear-gradient(135deg, #14294A, #1E3F72)" }}
            data-testid="button-services-cta"
          >Speak to an Advisor <ArrowRight className="w-4 h-4" aria-hidden="true"/></button>
        </div>
      </div>
    </section>
  );
}

const whyPoints = [
  { icon: ShieldCheck, title: "Independent Advice", desc: "We work for you, not the insurer. We source the best policy from multiple providers to suit your unique needs." },
  { icon: Users, title: "Tailored Insurance Solutions", desc: "Every client is different. We craft customised cover that fits your personal and business circumstances." },
  { icon: Award, title: "Trusted Insurer Partnership", desc: "We partner with Namibia's top insurers to ensure you receive reputable, reliable cover and fast claims." },
];

function WhyUsSection() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#F4F6FA] overflow-hidden" data-testid="why-us-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
              <img src="/images/why-quantz.png" alt="Quantz team and clients" className="w-full h-full object-cover object-center"/>
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,37,64,0.7) 0%, transparent 60%)" }}/>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5">
                  <p className="text-white font-bold text-xl italic mb-1">"Guided by Trust, Driven by Protection"</p>
                  <p className="text-blue-200 text-sm">Speak to a Quantz Financial Advisor today</p>
                  <a href="tel:+264818201522" className="inline-flex items-center gap-2 mt-3 text-white font-bold text-lg hover:text-blue-200 transition-colors" data-testid="button-call-hero">
                    <Phone className="w-5 h-5" aria-hidden="true"/> +264 81 820 1522
                  </a>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-24 h-24 rounded-2xl bg-blue-600 opacity-10 rotate-12" aria-hidden="true"/>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full bg-indigo-400 opacity-10" aria-hidden="true"/>
          </div>

          <div>
            <div className="section-kicker mb-5">Our Promise</div>
            <p className="text-gray-600 text-base leading-relaxed mb-6" data-testid="about-description">
              Quantz Financial Services provides tailored insurance and financial protection solutions
              designed to safeguard your life, assets, and future.
            </p>
            <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-8" data-testid="why-us-title">
              Why Choose Quantz?
            </h2>
            <div className="space-y-6">
              {whyPoints.map((p, i) => (
                <div key={i} className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-blue-50 hover:border-blue-100 border border-transparent transition-all" data-testid={`why-point-${i + 1}`}>
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }}>
                    <p.icon className="w-6 h-6 text-white" aria-hidden="true"/>
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-semibold text-base mb-1">{p.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const insurers = [
  { name: "Sanlam | Allianz", logo: "/images/partners/sanlam.svg", bg: "bg-white", pad: "p-3", url: "https://www.sanlamallianz.com/en" },
  { name: "Santam", logo: "/images/partners/santam.svg", bg: "bg-white", pad: "p-3", url: "https://www.santam.na/" },
  { name: "Old Mutual", logo: "/images/partners/old-mutual.svg", bg: "bg-white", pad: "p-3", url: "https://www.oldmutual.com.na/" },
  { name: "Hollard", logo: "/images/partners/hollard.png", bg: "bg-white", pad: "p-0", url: "https://www.hollard.com.na/" },
  { name: "PPS", logo: "/images/partners/pps.png", bg: "bg-[#0d2447]", pad: "p-0", url: "https://www.pps.com.na/" },
];

const assetManagers = [
  { name: "SISEDI", logo: "/images/partners/sisedi.png", bg: "bg-white", pad: "p-2", url: "https://sisedi.com.na/" },
  { name: "Capricorn Asset Management", logo: "/images/partners/capricorn.png", bg: "bg-white", pad: "p-2", url: "https://www.cam.com.na/Pages/default.aspx" },
];

function PartnersSection() {
  const { insurers, assetManagers } = useSiteContent();
  return (
    <section id="partners" className="py-16 md:py-20 bg-white border-y border-gray-200" data-testid="partners-section">
      <div className="max-w-4xl mx-auto px-4">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 px-8 py-8 mb-6">
          <div className="text-center mb-8">
            <p className="section-kicker mb-2">In Partnership With</p>
            <h2 className="font-display text-2xl md:text-3xl text-[#14294A]" data-testid="partners-title">Namibia's Leading Insurers</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-6 justify-items-center">
            {insurers.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 group" data-testid={`insurer-${p.name.toLowerCase().replace(/[\s|]/g, "-")}`}>
                <div className={`w-28 h-16 sm:w-32 sm:h-20 rounded-2xl border-2 border-gray-200 group-hover:border-blue-300 flex items-center justify-center overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 ${p.darkBg ? "bg-[#0d2447] p-0" : "bg-white p-2"}`}>
                  <img src={p.logo} alt={`${p.name} logo`} className="max-w-full max-h-full object-contain" />
                </div>
                <span className="text-xs font-semibold text-gray-500 group-hover:text-blue-600 text-center max-w-[8rem] leading-tight transition-colors duration-200">{p.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {assetManagers.length > 0 && (
      <div className="mx-auto max-w-4xl px-4">
        <div className="rounded-2xl border border-gray-200 bg-gray-50 px-8 py-8">
          <div className="text-center mb-8">
            <p className="section-kicker mb-2">Also Partnering With</p>
            <h2 className="font-display text-2xl md:text-3xl text-[#14294A]" data-testid="asset-managers-title">Asset Management Partners</h2>
          </div>
          <div className="grid grid-cols-2 gap-6 justify-items-center max-w-xs mx-auto">
            {assetManagers.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 group" data-testid={`asset-manager-${p.name.toLowerCase().replace(/[\s|]/g, "-")}`}>
                <div className={`w-28 h-16 sm:w-32 sm:h-20 rounded-2xl border-2 border-gray-200 group-hover:border-blue-300 flex items-center justify-center overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-300 ${p.darkBg ? "bg-[#0d2447] p-0" : "bg-white p-2"}`}>
                  <img src={p.logo} alt={`${p.name} logo`} className="max-w-full max-h-full object-contain" />
                </div>
                <span className="text-xs font-semibold text-gray-500 group-hover:text-blue-600 text-center max-w-[8rem] leading-tight transition-colors duration-200">{p.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      )}
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { n: "01", title: "Tell Us Your Needs", desc: "Share your personal or business insurance requirements with our expert advisors.", img: "/images/get-quote.png" },
    { n: "02", title: "We Compare Quotes", desc: "We search across all our insurer partners to find you the best rates and coverage.", img: "/images/savings-investment.png" },
    { n: "03", title: "You Choose", desc: "Review your tailored options and select the plan that gives you complete peace of mind.", img: "/images/hero-family.png" },
  ];
  return (
    <section className="py-20 md:py-28 bg-[#F4F6FA]" data-testid="how-it-works-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="section-kicker mb-4">Simple Process</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4" data-testid="how-it-works-title">How It Works</h2>
          <p className="text-gray-500 text-base max-w-md mx-auto">Getting the right cover is simple we guide you every step of the way.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all" data-testid={`step-${i + 1}`}>
              <div className="relative h-48 overflow-hidden">
                <img src={step.img} alt={step.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                <div className="absolute inset-0 bg-black/40"/>
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 rounded-xl text-white font-black text-xl flex items-center justify-center shadow-lg" style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }}>
                    {step.n}
                  </div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-bold text-gray-900 text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FormsSection() {
  const forms = [
    { name: "Life Insurance Application Form", icon: Shield, color: "text-blue-600", bg: "bg-blue-50" },
    { name: "Short-Term Insurance Claim Form", icon: Car, color: "text-cyan-600", bg: "bg-cyan-50" },
    { name: "Pension Fund Membership Application", icon: PiggyBank, color: "text-indigo-600", bg: "bg-indigo-50" },
    { name: "Beneficiary Nomination Form", icon: Users, color: "text-violet-600", bg: "bg-violet-50" },
    { name: "Will Questionnaire", icon: Scroll, color: "text-amber-600", bg: "bg-amber-50" },
    { name: "Medical Aid Gap Cover Application", icon: HeartPulse, color: "text-sky-600", bg: "bg-sky-50" },
    { name: "Retirement Annuity Application", icon: TrendingUp, color: "text-blue-700", bg: "bg-blue-50" },
  ];
  return (
    <section className="py-20 md:py-24 bg-white border-t border-gray-200" data-testid="forms-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <div className="section-kicker mb-4">Quick Access</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4" data-testid="forms-title">Downloadable Forms &amp; Documents</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">Access all the forms you need in one place quickly and securely.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {forms.map((form, i) => (
            <div key={i} className="flex items-center gap-4 p-5 rounded-2xl border border-gray-100 bg-gray-50 hover:border-blue-200 hover:shadow-md transition-all group" data-testid={`form-card-${i + 1}`}>
              <div className={`w-11 h-11 rounded-xl ${form.bg} flex items-center justify-center flex-shrink-0`}>
                <form.icon className={`w-5 h-5 ${form.color}`} aria-hidden="true"/>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 leading-tight">{form.name}</p>
              </div>
              <a
                href="#contact"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white flex-shrink-0 hover:opacity-90 transition-all"
                style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }}
                data-testid={`button-form-${i + 1}`}
                title="Contact us to receive this form"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true"/> Request
              </a>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-400 mt-6">Contact us at <a href="mailto:info@quantz.com.na" className="text-blue-500 hover:underline">info@quantz.com.na</a> or call <a href="tel:+264818201522" className="text-blue-500 hover:underline">+264 81 820 1522</a> to receive any form directly.</p>
      </div>
    </section>
  );
}

function MarketWatchSection() {
  return (
    <section className="py-16 md:py-20 bg-white border-t border-gray-100" data-testid="market-watch-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10">
          <div className="section-kicker mb-4">Live Data</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4" data-testid="market-watch-title">Market Watch – Live Indices</h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base">Stay informed with live market data from the Namibian and South African stock exchanges.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm" data-testid="market-nsx">
            <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2" style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }}>
              <BarChart2 className="w-4 h-4 text-white" aria-hidden="true"/>
              <span className="text-white font-semibold text-sm">Namibian Stock Exchange (NSX)</span>
            </div>
            <div className="bg-white p-2">
              <iframe
                src="https://sslefp.tradingview.com/embed-widget/single-quote/?locale=en#%7B%22symbol%22%3A%22XNAM%3AFNB%22%2C%22width%22%3A%22100%25%22%2C%22height%22%3A%22120%22%2C%22colorTheme%22%3A%22light%22%2C%22isTransparent%22%3Afalse%7D"
                title="NSX Market Data"
                className="w-full"
                style={{ height: 160, border: "none" }}
                loading="lazy"
              />
              <div className="px-3 pb-3">
                <iframe
                  src="https://www.investing.com/instruments/Widgets/investingWidgetPanel/?widgetType=investingTicker&investingId=11271&theme=light&showSymbol=true"
                  title="FTSE NSX Overall Index"
                  className="w-full"
                  style={{ height: 80, border: "none" }}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm" data-testid="market-jse">
            <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2" style={{ background: `linear-gradient(135deg, #1a6830, #0f4020)` }}>
              <BarChart2 className="w-4 h-4 text-white" aria-hidden="true"/>
              <span className="text-white font-semibold text-sm">Johannesburg Stock Exchange (JSE)</span>
            </div>
            <div className="bg-white p-3">
              <iframe
                src="https://sslefp.tradingview.com/embed-widget/single-quote/?locale=en#%7B%22symbol%22%3A%22JSEJ15%22%2C%22width%22%3A%22100%25%22%2C%22height%22%3A%22120%22%2C%22colorTheme%22%3A%22light%22%2C%22isTransparent%22%3Afalse%7D"
                title="JSE All Share Index"
                className="w-full"
                style={{ height: 160, border: "none" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <p className="text-center text-xs text-gray-400 mt-4">Market data provided for informational purposes only. Not financial advice.</p>
      </div>
    </section>
  );
}

function AdvisorSection() {
  return (
    <section className="py-20 md:py-24 bg-[#F4F6FA] border-t border-gray-200" data-testid="advisor-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <div className="section-kicker mb-4">Meet Your Advisor</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4" data-testid="advisor-title">Know Your Financial Advisor</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden shadow-xl bg-gray-100">
            <img src="/images/advisor-portrait.png" alt="Selma Hiskia Mwatotele, Managing Director of Quantz Financial Services" className="w-full h-auto object-contain block"/>
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(10,37,64,0.6) 0%, transparent 60%)" }}/>
          </div>
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }}>
                <UserCircle className="w-7 h-7 text-white" aria-hidden="true"/>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900" data-testid="advisor-name">Selma Hiskia Mwatotele</h3>
                <p className="text-blue-600 text-sm font-medium">Managing Director / Principal Financial Advisor</p>
              </div>
            </div>
            <div className="space-y-4 mb-6">
              {[
                { label: "Position", value: "Managing Director / Principal Financial Advisor" },
                { label: "Experience", value: "18+ Years in Financial Services" },
                { label: "Specialisation", value: "Life, Retirement and Short-Term Insurance" },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 p-4 rounded-xl bg-white border border-gray-100">
                  <div className="w-1.5 rounded-full flex-shrink-0" style={{ background: `linear-gradient(to bottom, ${BLUE}, ${DARK})` }}/>
                  <div>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{item.label}</p>
                    <p className="text-gray-800 font-semibold text-sm">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              With nearly two decades of experience in the Namibian financial services industry, Selma is committed to providing independent, honest guidance that puts clients first. Every recommendation is made with your long-term wellbeing in mind.
            </p>
            <button
              onClick={() => document.dispatchEvent(new CustomEvent("openAdvisorModal"))}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm shadow-md hover:opacity-90 transition-all"
              style={{ background: "linear-gradient(135deg, #14294A, #1E3F72)" }}
              data-testid="button-advisor-contact"
            >
              Book a Consultation <ArrowRight className="w-4 h-4" aria-hidden="true"/>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    { name: "Maria S.", location: "Windhoek", quote: "Quantz helped me find the perfect life insurance for my family at a price I could afford. Their advice was independent and honest I felt truly looked after.", stars: 5 },
    { name: "David K.", location: "Swakopmund", quote: "As a business owner, I needed comprehensive short-term insurance. Quantz compared quotes from multiple insurers and saved me significantly. Excellent service!", stars: 5 },
    { name: "Annelise P.", location: "Oshakati", quote: "Their retirement annuity advice was clear and straightforward. I now have peace of mind knowing my future is secured. Highly recommend Quantz Financial Services.", stars: 5 },
  ];
  return (
    <section className="py-20 md:py-28 bg-white" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="section-kicker mb-4">Client Stories</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4" data-testid="testimonials-title">What Our Clients Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-7">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white rounded-2xl p-7 border border-gray-100 hover:shadow-lg transition-shadow" data-testid={`testimonial-card-${i + 1}`}>
              <div className="flex gap-1 mb-4" aria-label={`${t.stars} stars`}>
                {Array.from({ length: t.stars }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true"/>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed italic mb-5">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full text-white font-bold text-sm flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.location}, Namibia</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Vehicle form field definitions now live in @/lib/quote-config (shared with
// the /get-a-quote/vehicle action page). Imported at the top of this file.

function ContactSection() {
  const settings = useSiteSettings();
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", insuranceType: "", message: "" });
  const [vehicle, setVehicle] = useState(EMPTY_VEHICLE);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const bot = useBotProtection();

  const isVehicle = form.insuranceType === "Vehicle Insurance";

  // "Notify Us of Changes" preselects the policy-update subject (same page via event, other pages via ?topic=).
  useEffect(() => {
    const select = () => setForm(prev => ({ ...prev, insuranceType: POLICY_UPDATE_TOPIC }));
    if (new URLSearchParams(window.location.search).get("topic") === "policy-update") {
      select();
      setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 400);
    }
    document.addEventListener(POLICY_UPDATE_EVENT, select);
    return () => document.removeEventListener(POLICY_UPDATE_EVENT, select);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleVehicleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setVehicle(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isVehicle ? "/api/vehicle-quote" : "/api/contact";
    const payload = isVehicle
      ? { ...vehicle, fullName: `${form.firstName} ${form.lastName}`.trim(), phone: form.phone, insuranceType: form.insuranceType, message: form.message }
      : form;

    const check = (isVehicle ? vehicleQuoteSchema : contactSchema).safeParse(payload);
    if (!check.success) {
      setStatus("error");
      setFeedback(firstError(check.error));
      return;
    }

    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, ...bot.fields }),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus("success");
        setFeedback(data.message);
        setForm({ firstName: "", lastName: "", phone: "", insuranceType: "", message: "" });
        setVehicle(EMPTY_VEHICLE);
      } else {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Could not send your request. Please call us on +264 81 820 1522.");
    } finally {
      bot.reset();
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden" data-testid="contact-section">
      <div className="absolute inset-0">
        <img src="/images/get-quote.png" alt="" className="w-full h-full object-cover" aria-hidden="true"/>
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(10,37,64,0.97) 0%, rgba(13,59,110,0.95) 40%, rgba(30,123,196,0.88) 100%)" }}/>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <div className="section-kicker section-kicker--light mb-6">Get In Touch</div>
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-4" data-testid="contact-title">Ready for Proper Protection?</h2>
            <p className="text-blue-200 text-base mb-10">
              Speak to one of our expert advisors today. We will find the right cover for you
              at the right price, with complete peace of mind.
            </p>
            <div className="space-y-5">
              <a href={telHref(settings.phone)} className="flex items-center gap-4 group" data-testid="contact-phone">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Phone className="w-5 h-5 text-blue-200" aria-hidden="true"/>
                </div>
                <div>
                  <p className="text-blue-300 text-xs font-medium uppercase tracking-wide">Call Us</p>
                  <p className="text-white font-bold text-lg">{settings.phone}</p>
                </div>
              </a>
              <a href={`mailto:${settings.email}`} className="flex items-center gap-4 group" data-testid="contact-email">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Mail className="w-5 h-5 text-blue-200" aria-hidden="true"/>
                </div>
                <div>
                  <p className="text-blue-300 text-xs font-medium uppercase tracking-wide">Email Us</p>
                  <p className="text-white font-semibold">{settings.email}</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-200" aria-hidden="true"/>
                </div>
                <div>
                  <p className="text-blue-300 text-xs font-medium uppercase tracking-wide">Location</p>
                  <p className="text-white font-semibold">{settings.location}</p>
                  {settings.officeHours && <p className="text-blue-200/80 text-sm mt-0.5">{settings.officeHours}</p>}
                </div>
              </div>
            </div>
            <div className="mt-10 p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" aria-hidden="true"/>
                <span className="text-white text-sm font-medium">Free, no-obligation quote</span>
              </div>
              <div className="flex items-center gap-3 mb-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" aria-hidden="true"/>
                <span className="text-white text-sm font-medium">Expert independent advice</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" aria-hidden="true"/>
                <span className="text-white text-sm font-medium">Trusted Namibian insurer partners</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-2xl" data-testid="contact-form">
            <div className="flex items-center gap-3 mb-6">
              <img src="/quantz-logo.png" alt="Quantz" className="h-12 w-auto"/>
              <div>
                <h3 className="text-gray-900 font-bold text-lg leading-tight">{form.insuranceType === POLICY_UPDATE_TOPIC ? "Notify Us of Changes" : "Request a Free Quote"}</h3>
                <p className="text-gray-400 text-xs">We will get back to you within 24 hours</p>
              </div>
            </div>

            {status === "success" ? (
              <div className="py-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-500"/>
                </div>
                <h4 className="text-gray-900 font-bold text-lg mb-2">Request Sent!</h4>
                <p className="text-gray-500 text-sm mb-6">{feedback}</p>
                <button onClick={() => setStatus("idle")} className="text-sm font-semibold text-blue-600 hover:underline">Send another request</button>
              </div>
            ) : (
              <form className="relative space-y-4" onSubmit={handleSubmit}>
                <HoneypotField {...bot.honeypotProps} />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">First Name</label>
                    <input name="firstName" value={form.firstName} onChange={handleChange} type="text" placeholder="John" required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all" data-testid="input-first-name"/>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Last Name</label>
                    <input name="lastName" value={form.lastName} onChange={handleChange} type="text" placeholder="Smith" required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all" data-testid="input-last-name"/>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Phone Number</label>
                  <input name="phone" value={form.phone} onChange={handleChange} type="tel" placeholder="+264 XX XXX XXXX" required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all" data-testid="input-phone"/>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Subject</label>
                  <select name="insuranceType" value={form.insuranceType} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all text-gray-700 bg-white" data-testid="select-insurance-type">
                    <option value="">Select a subject</option>
                    <option>{POLICY_UPDATE_TOPIC}</option>
                    <option>Life Insurance</option>
                    <option>Pension Fund for Individuals</option>
                    <option>Pension Fund for Groups (Corporate)</option>
                    <option>Medical Aid Gap Cover</option>
                    <option>Vehicle Insurance</option>
                    <option>Short-term Insurance</option>
                    <option>Retirement Annuity</option>
                    <option>Savings &amp; Investment</option>
                    <option>Wills &amp; Estates</option>
                  </select>
                </div>
                {isVehicle && (
                  <div className="space-y-5 pt-2" data-testid="vehicle-insurance-form">
                    <div className="rounded-xl px-4 py-3 flex items-start gap-3" style={{ background: "#eef6fc", border: "1px solid #cfe6f7" }}>
                      <Car className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: BLUE }} aria-hidden="true"/>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Please complete the vehicle insurance application below. Your details go straight to our vehicle
                        insurance team for an accurate quotation.
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-3 pb-2 border-b border-gray-100" style={{ color: DARK }}>Client Information</p>
                      <div className="grid grid-cols-2 gap-3">
                        {VEHICLE_CLIENT_FIELDS.map((f) => (
                          <div key={f.name} className={f.full ? "col-span-2" : ""}>
                            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">{f.label}</label>
                            {f.options ? (
                              <select
                                name={f.name}
                                value={vehicle[f.name as keyof typeof EMPTY_VEHICLE]}
                                onChange={handleVehicleChange}
                                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                                data-testid={`input-${f.name}`}
                              >
                                <option value="">Select…</option>
                                {f.options.map((o) => <option key={o}>{o}</option>)}
                              </select>
                            ) : (
                              <input
                                name={f.name}
                                type={f.type || "text"}
                                value={vehicle[f.name as keyof typeof EMPTY_VEHICLE]}
                                onChange={handleVehicleChange}
                                placeholder={f.placeholder}
                                required={f.required}
                                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                                data-testid={`input-${f.name}`}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest mb-3 pb-2 border-b border-gray-100" style={{ color: DARK }}>Vehicle Details</p>
                      <div className="grid grid-cols-2 gap-3">
                        {VEHICLE_DETAIL_FIELDS.map((f) => (
                          <div key={f.name} className={f.full ? "col-span-2" : ""}>
                            <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">{f.label}</label>
                            {f.options ? (
                              <select
                                name={f.name}
                                value={vehicle[f.name as keyof typeof EMPTY_VEHICLE]}
                                onChange={handleVehicleChange}
                                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                                data-testid={`input-${f.name}`}
                              >
                                <option value="">Select…</option>
                                {f.options.map((o) => <option key={o}>{o}</option>)}
                              </select>
                            ) : f.textarea ? (
                              <textarea
                                name={f.name}
                                value={vehicle[f.name as keyof typeof EMPTY_VEHICLE]}
                                onChange={handleVehicleChange}
                                placeholder={f.placeholder}
                                rows={2}
                                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                                data-testid={`input-${f.name}`}
                              />
                            ) : (
                              <input
                                name={f.name}
                                type={f.type || "text"}
                                value={vehicle[f.name as keyof typeof EMPTY_VEHICLE]}
                                onChange={handleVehicleChange}
                                placeholder={f.placeholder}
                                required={f.required}
                                className="w-full px-3 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                                data-testid={`input-${f.name}`}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1.5">Message (Optional)</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder={form.insuranceType === POLICY_UPDATE_TOPIC ? "What has changed? e.g. new address, vehicle bought or sold, new driver…" : "Tell us more about what you are looking for…"} rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all resize-none" data-testid="input-message"/>
                </div>
                {status === "error" && (
                  <p className="text-red-500 text-xs font-medium bg-red-50 border border-red-100 rounded-lg px-4 py-3">{feedback}</p>
                )}
                <FormDisclaimer />
                <button type="submit" disabled={status === "loading"} className="w-full py-4 rounded-xl text-white font-bold text-sm shadow-lg hover:shadow-xl transition-all hover:opacity-95 disabled:opacity-70 disabled:cursor-not-allowed" style={{ background: `linear-gradient(135deg, ${BLUE}, ${DARK})` }} data-testid="button-submit-quote">
                  {status === "loading" ? "Sending…" : isVehicle ? "Submit Vehicle Insurance Application" : "Request My Free Quote"}
                </button>
                <p className="text-center text-xs text-gray-400">By submitting, you agree to be contacted by Quantz Financial Services.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const settings = useSiteSettings();
  const socialByLabel: Record<string, string> = {
    Facebook: settings.facebookUrl,
    Instagram: settings.instagramUrl,
    WhatsApp: settings.whatsappUrl,
    LinkedIn: settings.linkedinUrl,
  };
  return (
    <footer className="bg-[#5a6474] text-gray-200" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-white/15">
          <div>
            <img src="/quantz-logo-white-text.png" alt="Quantz Financial Services" className="h-32 w-auto mb-4" />
            <p className="text-sm text-gray-300 leading-relaxed max-w-xs">
              Providing tailored insurance and financial protection solutions to safeguard your life, assets, and future.
            </p>
            <div className="flex gap-3 mt-5">
              {SOCIAL_LINKS.map(({ Icon, label, href, bgStyle }) => (
                <a key={label} href={socialByLabel[label] || href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-9 h-9 rounded-lg text-white flex items-center justify-center transition-all hover:opacity-80 hover:shadow-lg"
                  style={bgStyle}
                  data-testid={`link-footer-${label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true"/>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-widest">Services</h4>
            <ul className="space-y-3 text-sm">
              {["Life Insurance", "Pension Fund for Individuals", "Pension Fund for Groups", "Medical Aid Gap Cover", "Short-term Insurance", "Retirement Annuity", "Savings & Investment", "Wills & Estates"].map((s) => (
                <li key={s}><a href="#services" className="font-semibold hover:text-white transition-colors">{s}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-widest">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true"/>
                <a href={telHref(settings.phone)} className="font-semibold hover:text-white transition-colors" data-testid="footer-phone">{settings.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true"/>
                <a href={`mailto:${settings.email}`} className="font-semibold hover:text-white transition-colors" data-testid="footer-email">{settings.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true"/>
                <span className="font-semibold">{settings.location}</span>
              </li>
              {settings.officeHours && (
                <li className="flex gap-3">
                  <Clock className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" aria-hidden="true"/>
                  <span className="font-semibold">{settings.officeHours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>
        <FooterDisclaimer />
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-white/10">
          <p className="text-xs text-gray-300" data-testid="text-copyright">© 2025 Quantz Financial Services (CC). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p className="text-xs text-gray-300">Authorised financial services provider regulated by NAMFISA</p>
            <a
              href="/admin/login"
              className="text-xs text-gray-400 hover:text-white transition-colors"
              data-testid="link-admin"
            >
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function AdvisorModal() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const bot = useBotProtection();

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setSent(false);
      setMessage("");
      setContact("");
      setStatus("idle");
      setFeedback("");
    };
    document.addEventListener("openAdvisorModal", handler);
    return () => document.removeEventListener("openAdvisorModal", handler);
  }, []);

  const handleSend = async () => {
    if (!message.trim() || status === "loading") return;
    const check = advisorMessageSchema.safeParse({ message, contact });
    if (!check.success) {
      setStatus("error");
      setFeedback(firstError(check.error));
      return;
    }
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/advisor-message", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, contact, ...bot.fields }),
      });
      const data = await res.json();
      if (res.ok) {
        setSent(true);
        setStatus("idle");
      } else {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Could not send your message. Please call us on +264 81 820 1522.");
    } finally {
      bot.reset();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" data-testid="advisor-modal">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)}/>
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-5 flex items-center justify-between border-b border-gray-100" style={{ background: "linear-gradient(135deg, #1E3F72, #00A896)" }}>
          <h2 className="text-white font-bold text-lg">Speak Directly to an Advisor</h2>
          <button onClick={() => setOpen(false)} className="text-white/70 hover:text-white transition-colors" aria-label="Close" data-testid="button-close-modal">
            <X className="w-5 h-5"/>
          </button>
        </div>
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6 p-4 rounded-2xl bg-gray-50 border border-gray-100">
            <img src="/images/advisor-portrait.png" alt="Selma Hiskia Mwatotele, Managing Director" className="w-16 h-16 rounded-xl object-cover object-top flex-shrink-0"/>
            <div>
              <p className="font-bold text-gray-900">Selma Hiskia Mwatotele</p>
              <p className="text-sm font-medium" style={{ color: "#00A896" }}>Managing Director / Principal Financial Advisor</p>
              <p className="text-xs text-gray-500 mt-0.5">18+ Years in Financial Services</p>
            </div>
          </div>
          <div className="space-y-3 mb-5">
            <a href="tel:+264818201522" className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-all group" data-testid="modal-phone">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #1E3F72, #00A896)" }}>
                <Phone className="w-4 h-4 text-white"/>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Call us directly</p>
                <p className="text-sm font-semibold text-gray-800 group-hover:text-[#1E3F72]">+264 81 820 1522</p>
              </div>
            </a>
            <a href="mailto:info@quantz.com.na" className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-teal-200 hover:bg-teal-50 transition-all group" data-testid="modal-email">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #1E3F72, #00A896)" }}>
                <Mail className="w-4 h-4 text-white"/>
              </div>
              <div>
                <p className="text-xs text-gray-400 font-medium">Send an email</p>
                <p className="text-sm font-semibold text-gray-800 group-hover:text-[#1E3F72]">info@quantz.com.na</p>
              </div>
            </a>
          </div>
          {!sent ? (
            <div className="relative space-y-3">
              <HoneypotField {...bot.honeypotProps} />
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Or leave a message</p>
              <textarea
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent resize-none"
                rows={3}
                placeholder="What would you like to discuss?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                data-testid="input-advisor-message"
              />
              <input
                type="text"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                placeholder="Your email or phone (so we can reply)"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                data-testid="input-advisor-contact"
              />
              {status === "error" && (
                <p className="text-xs text-red-600" data-testid="text-advisor-error">{feedback}</p>
              )}
              <button
                onClick={handleSend}
                disabled={!message.trim() || status === "loading"}
                className="w-full py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ background: "linear-gradient(135deg, #1E3F72, #00A896)" }}
                data-testid="button-send-message"
              >{status === "loading" ? "Sending..." : "Send Message"}</button>
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-6 h-6 text-teal-600"/>
              </div>
              <p className="font-semibold text-gray-900">Message sent!</p>
              <p className="text-sm text-gray-500 mt-1">Our advisor will be in touch with you shortly.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CarInsuranceAdSection() {
  return (
    <section className="py-16 md:py-20 bg-[#F4F6FA] border-t border-gray-200" data-testid="car-insurance-ad-section">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide mb-4" style={{ background: "#e8f5f3", color: "#00A896" }}>Featured Coverage</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-3">Car Insurance</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">We compare quotes from all major insurers in Namibia to get you the best cover at a competitive price.</p>
        </div>

        <div className="rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          <img
            src="/images/car-insurance-ad.jpg"
            alt="Quantz Car Insurance Do You Need Car Insurance? We compare quotes from all major insurers in Namibia."
            className="w-full h-auto block"
            data-testid="img-car-insurance-ad"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all"
            style={{ background: "linear-gradient(135deg, #1E3F72, #00A896)", color: "white" }}
            data-testid="button-car-insurance-quote"
          >Get Your Free Quote Today <ArrowRight className="w-4 h-4"/></a>
          <a
            href="tel:+264818201522"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 font-semibold text-sm hover:bg-blue-50 transition-all"
            style={{ borderColor: "#1E3F72", color: "#1E3F72" }}
            data-testid="button-car-insurance-call"
          ><Phone className="w-4 h-4"/> +264 81 820 1522</a>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const { team } = useSiteContent();
  if (team.length === 0) return null;
  return (
    <section className="py-20 md:py-28 bg-white border-t border-gray-100" data-testid="team-section">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <div className="section-kicker mb-4">Our People</div>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-tight text-[#14294A] mb-4">Meet the Team</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-base">The advisors behind your financial confidence.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col" data-testid={`card-team-${i}`}>
              <div className="h-64 bg-gray-100 overflow-hidden">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover object-center" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <UserCircle className="w-20 h-20 text-gray-300" aria-hidden="true" />
                  </div>
                )}
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-gray-900 font-bold text-lg">{member.name}</h3>
                {member.role && <p className="text-blue-600 text-sm font-semibold mb-2">{member.role}</p>}
                {member.bio && <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BannerSlideshow() {
  const { slides } = useSiteContent();
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback((idx: number) => {
    setCurrent((idx + slides.length) % slides.length);
  }, [slides.length]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5500);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length === 0) return;
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [slides.length]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); resetTimer(); }
    touchStartX.current = null;
  };

  if (slides.length === 0) return null;
  const count = slides.length;
  const idx = current % count;

  return (
    <section className="w-full" style={{ background: "#1E3F72" }} data-testid="banner-slideshow">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="text-white/50 text-xs font-semibold uppercase tracking-widest">Featured Solutions</span>
            <span className="text-white text-xs font-bold tracking-wide">{slides[idx].label}</span>
          </div>
          <span className="text-white/40 text-xs font-mono">{idx + 1} / {count}</span>
        </div>

        <div
          className="relative rounded-xl overflow-hidden shadow-2xl"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${idx * 100}%)` }}
          >
            {slides.map((b, i) => (
              <div key={i} className="w-full flex-shrink-0 bg-[#002270]">
                <img
                  src={b.image}
                  alt={b.alt}
                  className="w-full h-auto block"
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>

          <button
            onClick={() => { prev(); resetTimer(); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all z-10"
            aria-label="Previous banner"
            data-testid="banner-prev"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => { next(); resetTimer(); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-all z-10"
            aria-label="Next banner"
            data-testid="banner-next"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-3 flex justify-center">
          {slides[idx].external ? (
            <a
              href={slides[idx].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-[#1eb954] hover:shadow-xl text-balance text-center"
              data-testid="banner-cta"
            >
              <SiWhatsapp className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              {slides[idx].cta}
            </a>
          ) : (
            <Link
              href={slides[idx].href}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#1E3F72] shadow-lg transition-all hover:bg-blue-50 hover:shadow-xl text-balance text-center"
              data-testid="banner-cta"
            >
              {slides[idx].cta}
              <ArrowRight className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="flex items-center justify-center gap-1.5 mt-3">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => { goTo(i); resetTimer(); }}
              className={`rounded-full transition-all duration-300 ${i === idx ? "w-5 h-1.5 bg-white" : "w-1.5 h-1.5 bg-white/35 hover:bg-white/60"}`}
              aria-label={`Go to banner ${i + 1}`}
              data-testid={`banner-dot-${i}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F4F6FA]" data-testid="home-page">
      <Navbar />
      <LatestNewsPopup />
      <NewsletterSpotlight />
      <HeroSection />
      <div className="bg-white px-4 md:px-8 pt-12 md:pt-16" id="policy-update-notice">
        <div className="max-w-7xl mx-auto"><PolicyUpdateNotice /></div>
      </div>
      <ServicesSection />
      <FormsSection />
      <WhyUsSection />
      <PartnersSection />
      <BannerSlideshow />
      <HowItWorksSection />
      <TestimonialsSection />
      <AdvisorSection />
      <TeamSection />
      <FestiveSection />
      <ContactSection />
      <Footer />
      <AdvisorModal />
    </div>
  );
}
