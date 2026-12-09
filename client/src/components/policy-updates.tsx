import { ArrowRight, BellRing, Mail, MessageCircle, Phone } from "lucide-react";
import { useSiteSettings, telHref } from "@/lib/site-content";

/** Value used in the contact form's subject dropdown. */
export const POLICY_UPDATE_TOPIC = "Policy Update / Change of Details";
export const POLICY_UPDATE_EVENT = "quantz:notify-change";

const NOTIFY_HREF = "/?topic=policy-update#contact";
const CC = "admin@quantz.com.na,selma@quantz.com.na";

export const CHANGES = [
  "You have moved house or changed your residential / postal address",
  "You have renovated or made structural changes to your home",
  "You have purchased or sold a vehicle",
  "You have added or removed a driver",
  "You now use your vehicle for business purposes",
  "You have bought new high-value items (e.g. appliances, electronics, furniture, jewellery)",
  "Your marital status, dependants or beneficiaries have changed",
  "Your occupation or income situation has changed",
  "You have installed security upgrades (alarms, tracking devices, etc.)",
  "Any other change that may affect the risk we have on record",
];

export function mailtoHref(email: string) {
  const subject = encodeURIComponent(POLICY_UPDATE_TOPIC);
  const body = encodeURIComponent("Hi Quantz,\n\nPlease update my details. What has changed:\n\n\nPolicy number (if known):\nFull name:\nPhone:\n");
  return `mailto:${email}?cc=${CC}&subject=${subject}&body=${body}`;
}

function whatsappHref(phone: string) {
  const text = encodeURIComponent(`Hi Quantz, I'd like to notify you of a change to my details.`);
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${text}`;
}

/** "Notify Us of Changes" — opens the contact form with the policy-update subject preselected. */
export function NotifyButton({ className = "", children = "Notify Us of Changes" }: { className?: string; children?: React.ReactNode }) {
  const onClick = (e: React.MouseEvent) => {
    const form = window.location.pathname === "/" ? document.getElementById("contact") : null;
    if (!form) return;
    e.preventDefault();
    document.dispatchEvent(new CustomEvent(POLICY_UPDATE_EVENT));
    form.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <a href={NOTIFY_HREF} onClick={onClick} className={`btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold ${className}`} data-testid="button-notify-changes">
      {children} <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

/** Short notice for the home page and service pages. */
export function PolicyUpdateNotice({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      aria-label="Keep your cover accurate"
      className={`rounded-2xl border border-[#C9A44C]/40 bg-[#FBF8F1] ${compact ? "p-5" : "p-6 md:p-7"}`}
      data-testid="policy-update-notice"
    >
      <div className={`flex ${compact ? "flex-col gap-4" : "flex-col xl:flex-row xl:items-center gap-5 xl:gap-8"}`}>
        <div className="flex items-start gap-4 flex-1">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-[#14294A] flex items-center justify-center">
            <BellRing className="w-5 h-5 text-[#E8D49A]" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-semibold text-[#14294A] text-base md:text-lg mb-1">Keep your cover accurate</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Moved house, bought or sold a vehicle, renovated, or made other changes? Please let us know so your
              cover stays correct and you avoid problems at claim stage.
            </p>
          </div>
        </div>
        <div className={`flex flex-wrap items-center gap-3 ${compact ? "" : "xl:shrink-0"}`}>
          <NotifyButton />
          <a href="/policy-updates" className="text-sm font-semibold text-[#1E3F72] underline underline-offset-4 decoration-[#C9A44C] hover:text-[#14294A]">
            What should I tell you?
          </a>
        </div>
      </div>
    </aside>
  );
}

/** Full write-up: /policy-updates */
export default function PolicyUpdatesPage() {
  const settings = useSiteSettings();
  const email = settings.email || "info@quantz.com.na";
  const phone = settings.phone || "+264 81 820 1522";

  const ways = [
    { icon: Mail, label: `Email ${email}`, href: mailtoHref(email) },
    { icon: Phone, label: `Call us on ${phone}`, href: telHref(phone) },
    { icon: MessageCircle, label: "Send us a message on WhatsApp", href: whatsappHref(phone), external: true },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FA]" data-testid="policy-updates-page">
      <header className="site-header sticky top-0 z-40">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-4">
          <a href="/"><img src="/quantz-logo-white-text.png" alt="Quantz Financial Services" className="h-14 w-auto" /></a>
          <a href="/" className="text-sm font-medium text-white/90 hover:text-white">← Back to site</a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-14 md:py-20">
        <p className="section-kicker mb-4">Policy Updates / Notify Us of Changes</p>
        <h1 className="font-display text-[#14294A] text-3xl md:text-5xl leading-tight mb-6">
          Keep Your Cover Accurate – Please Notify Us of Any Changes
        </h1>
        <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-10">
          At Quantz Financial Services, we want to make sure your insurance continues to protect you properly. Cover is
          based on the information we have on record. If something in your life or assets has changed, it is important
          that you let us know.
        </p>

        <section className="bg-white rounded-2xl border border-slate-200/70 p-6 md:p-8 mb-8">
          <h2 className="font-semibold text-[#14294A] text-lg mb-5">Please contact us if any of the following have changed:</h2>
          <ul className="space-y-3">
            {CHANGES.map((c) => (
              <li key={c} className="flex gap-3 text-slate-700 text-sm md:text-base leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-[#C9A44C]" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </section>

        <p className="text-slate-600 leading-relaxed mb-8">
          Keeping your information up to date helps avoid problems at claim stage and ensures your cover remains suitable.
        </p>

        <section className="bg-white rounded-2xl border border-slate-200/70 p-6 md:p-8 mb-8">
          <h2 className="font-semibold text-[#14294A] text-lg mb-5">You can notify us by:</h2>
          <ul className="space-y-3">
            {ways.map(({ icon: Icon, label, href, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-center gap-3 text-[#1E3F72] font-medium hover:text-[#14294A]">
                  <Icon className="w-5 h-5 text-[#C9A44C]" aria-hidden="true" /> {label}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-3 text-[#1E3F72] font-medium">
              <ArrowRight className="w-5 h-5 text-[#C9A44C]" aria-hidden="true" />
              <a href={NOTIFY_HREF} className="hover:text-[#14294A]">Completing the contact form on our website</a>
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center gap-4">
          <NotifyButton className="px-7 py-3.5" />
          <p className="text-slate-500 text-sm">We are here to help you keep your protection accurate and reliable.</p>
        </div>
      </main>
    </div>
  );
}
