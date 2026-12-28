import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  BadgeCheck,
  Bell,
  Check,
  ChevronDown,
  Clock,
  CreditCard,
  Eye,
  FileSpreadsheet,
  GraduationCap,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Store,
  Timer,
  TrendingUp,
  Workflow,
  X,
  Zap,
  Mail,
  CalendarCheck,
  MousePointerClick,
} from "lucide-react";
import { cn } from "./utils/cn";

/* ---------------------------------- helpers --------------------------------- */

const WA_NUMBER = "2349154196549";
const WA_DISPLAY = "0915 419 6549";
const EMAIL = "immanuelidowu1@gmail.com";
const GITHUB_URL = "https://github.com/Hydentrix101";
const waLink = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/* Scroll reveal wrapper */
function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3 | 4;
}) {
  void delay;
  return <div className={className}>{children}</div>;
}

/* Animated counter */
function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1200,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  void duration;
  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-NG");

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ----------------------------------- nav ----------------------------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Hero", href: "#hero" },
    { label: "Pricing", href: "#pricing" },
    { label: "Proof", href: "#proof" },
    { label: "Process", href: "#process" },
    { label: "Footer", href: "#footer" },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled ? "border-white/10 bg-[#09090b]" : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3" aria-label="Manuel Tech Hub home">
          <img
            src="/assets/manuel-tech-hub-logo.jpeg"
            alt="Manuel Tech Hub logo"
            className="h-9 w-9 rounded-xl object-cover"
          />
          <span className="leading-tight">
            <span className="block font-display text-[15px] font-semibold tracking-tight text-white">
              Manuel Tech Hub
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
              Lagos · Nigeria
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink("Hello Manuel Tech Hub, I want to see a preview for my business.")}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#09090b] px-4 pb-6 pt-2 md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3.5 text-base font-medium text-zinc-200"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink("Hello Manuel Tech Hub, I want to see a preview for my business.")}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-zinc-950"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

/* ---------------------------------- hero ----------------------------------- */

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      {/* Main admission card */}
      <div className="relative rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
            your-school.ng/admissions
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#16161a] p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-semibold leading-snug text-white">
                2026/2027 Admissions Open
              </p>
              <p className="mt-1 text-sm text-zinc-400">Creche · Primary · Secondary — Lekki, Lagos</p>
            </div>
            <span className="shrink-0 rounded-full bg-[#ff7a66]/15 px-2.5 py-1 text-[11px] font-semibold text-[#ffb4a6]">
              3 seats left
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Child name</p>
              <p className="mt-0.5 text-sm text-zinc-200">Adaeze O.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Class</p>
              <p className="mt-0.5 text-sm text-zinc-200">Primary 3</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Tour date</p>
              <p className="mt-0.5 text-sm text-zinc-200">Sat, 10:00 AM</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Parent phone</p>
              <p className="mt-0.5 text-sm text-zinc-200">0803 ••• 2214</p>
            </div>
          </div>

          <a
            href={waLink("Hello Manuel Tech Hub, I want to book a school tour.")}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-zinc-950"
          >
            <CalendarCheck className="h-4 w-4" />
            Book my tour on WhatsApp
            <ArrowRight className="ml-auto h-4 w-4" />
          </a>

          <div className="mt-3 flex items-center gap-2 text-xs text-zinc-500">
            <MapPin className="h-3.5 w-3.5 text-cyan-300" />
            12 min from Lekki Phase 1 · Get directions
            <span className="ml-auto font-mono text-[10px] uppercase tracking-widest">Demo preview</span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp card */}
      <div className="absolute -bottom-8 -right-2 w-[240px] rounded-2xl border border-white/10 bg-[#16161a] p-4 sm:-right-6 sm:w-[260px]">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
            <WhatsAppIcon className="h-4 w-4" />
          </span>
          <p className="text-xs font-semibold text-white">School WhatsApp</p>
          <span className="ml-auto flex items-center gap-1.5 text-[10px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Online
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-3 py-2 text-xs leading-relaxed text-zinc-200">
            Good morning! We received your tour booking for Saturday 10:00 AM.
          </div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-cyan-400 px-3 py-2 text-xs font-medium leading-relaxed text-zinc-950">
            Thank you! See you then.
          </div>
        </div>
        <p className="mt-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          <Zap className="h-3 w-3 text-cyan-300" /> Auto-reply sent · 12 sec
        </p>
      </div>

      {/* Floating badge */}
      <div className="absolute -left-2 top-6 hidden rounded-full border border-white/10 bg-[#101012] px-3 py-1.5 text-xs font-medium text-zinc-200 sm:block">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan-400 align-middle" />
        Live demo — tap to explore
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-white/10 pt-28 sm:pt-32 lg:pt-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">01 / Hero</p>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                For Nigerian SMEs · Schools · Campus vendors · Young builders
              </p>
            </Reveal>

            <Reveal delay={1}>
              <h1 className="mt-6 font-display text-[42px] font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[68px]">
                Turn DMs &amp; admissions into{" "}
                <span className="text-cyan-300">booked enquiries.</span>
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Manuel Tech Hub builds fast, mobile-first pages and WhatsApp flows — so parents, customers
                and students stop scrolling and start booking. Preview-first. Milestone deposit. No wahala.
              </p>
            </Reveal>

            <Reveal delay={3}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={waLink("Hello Manuel Tech Hub, I want a preview that turns my DMs/admissions into booked enquiries.")}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cyan-400 px-6 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
                <a
                  href="#demos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  <Play className="h-4 w-4 text-cyan-300" />
                  View Demo Showcase
                  <ArrowDown className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
              <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="h-3.5 w-3.5 text-cyan-300" /> Preview in 48 hrs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CreditCard className="h-3.5 w-3.5 text-cyan-300" /> 40% deposit to build
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" /> Preview before deposit
                </span>
              </p>
            </Reveal>

            <Reveal delay={4}>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Preview time</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">
                    <AnimatedNumber value={48} suffix="h" />
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Live niches</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">
                    <AnimatedNumber value={3} />
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Mobile-first</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">100%</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={2} className="pb-10 lg:pb-0">
            <HeroVisual />
          </Reveal>
        </div>

        {/* Audience strip */}
        <div className="border-t border-white/10 py-5">
          <div className="flex flex-wrap items-center justify-center gap-2 text-center sm:gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Built for</span>
            {["SMEs & shops", "Private school proprietors", "Campus vendors", "Local buyers"].map((a) => (
              <span
                key={a}
                className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-300"
              >
                {a}
              </span>
            ))}
          </div>
          <NicheSwitcher />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ niche switcher ------------------------------ */

type NicheKey = "school" | "vendor" | "automation";

const NICHES: Record<
  NicheKey,
  {
    label: string;
    short: string;
    icon: React.ReactNode;
    audience: string;
    headline: string;
    desc: string;
    features: string[];
    metrics: { value: number; decimals?: number; prefix?: string; suffix?: string; label: string }[];
    cta: string;
  }
> = {
  school: {
    label: "School Admission Page",
    short: "Schools",
    icon: <GraduationCap className="h-5 w-5" />,
    audience: "For private school proprietors",
    headline: "Admissions page that books tours, not just views.",
    desc: "Fees, classes, gallery, map and WhatsApp tour booking in one page parents actually finish — on any phone, even on slow 4G.",
    features: [
      "Admission form → WhatsApp + Google Sheet",
      "Google Maps pin + directions for parents",
      "Fees & class breakdown, no hidden charges",
      "Tour date picker with auto-confirmation",
    ],
    metrics: [
      { value: 127, label: "enquiries / month" },
      { value: 68, suffix: "%", label: "form completion" },
      { value: 3.2, decimals: 1, suffix: "×", label: "tour bookings" },
      { value: 24, suffix: "h", label: "avg. response time" },
    ],
    cta: "I run a school — show me this preview",
  },
  vendor: {
    label: "Vendor Storefront + WhatsApp Flow",
    short: "Vendors",
    icon: <Store className="h-5 w-5" />,
    audience: "For campus vendors & SMEs",
    headline: "Catalogue that closes on WhatsApp.",
    desc: "Browse, tap to order, get an auto-reply with price and delivery — no more endless “price?” DMs. Built for UNILAG, UI, UNN and beyond.",
    features: [
      "Product grid with live stock badges",
      "One-tap WhatsApp order with cart summary",
      "Auto-reply catalogue & delivery zones",
      "Campus pickup / delivery options",
    ],
    metrics: [
      { value: 340, label: "chats / month" },
      { value: 42, suffix: "%", label: "catalogue → order" },
      { value: 18, suffix: " min", label: "avg. reply time" },
      { value: 2.4, decimals: 1, prefix: "₦", suffix: "m", label: "tracked sales (demo)" },
    ],
    cta: "I sell on campus — show me this preview",
  },
  automation: {
    label: "Lead-to-Sheet Automation",
    short: "Automation",
    icon: <Workflow className="h-5 w-5" />,
    audience: "For busy local teams",
    headline: "Every lead logged. Every reply sent.",
    desc: "Form → Google Sheet → WhatsApp auto-reply. No copy-paste, no missed enquiries, no “I didn’t see your message” stories.",
    features: [
      "Form submissions land in Sheet in seconds",
      "Instant WhatsApp confirmation to the lead",
      "Owner alert + 24h follow-up reminder",
      "Simple Sheet dashboard you can actually read",
    ],
    metrics: [
      { value: 96, suffix: "%", label: "leads auto-logged" },
      { value: 12, suffix: " hrs", label: "saved / month" },
      { value: 0, label: "missed leads (demo)" },
      { value: 4, suffix: "-step", label: "hands-free flow" },
    ],
    cta: "I want this automation — show me",
  },
};

function SchoolMock() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090b]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#16161a] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
        <span className="ml-2 truncate rounded-md bg-white/5 px-3 py-1 font-mono text-[11px] text-zinc-400">
          brightfuture-academy.ng/admissions
        </span>
        <span className="ml-auto hidden shrink-0 rounded-full bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:block">
          LIVE PREVIEW
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display text-base font-semibold text-white sm:text-lg">Admissions 2026/2027</p>
            <p className="text-xs text-zinc-400 sm:text-sm">Bright Future Academy · Creche to SS3</p>
          </div>
          <span className="rounded-full bg-cyan-400 px-2.5 py-1 text-[11px] font-bold text-zinc-950">Apply</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          {[
            { k: "Creche", v: "₦180k/yr" },
            { k: "Primary", v: "₦240k/yr" },
            { k: "Secondary", v: "₦320k/yr" },
          ].map((c) => (
            <div key={c.k} className="rounded-xl border border-white/10 bg-[#16161a] px-2 py-3">
              <p className="text-[11px] font-medium text-zinc-400">{c.k}</p>
              <p className="mt-0.5 text-sm font-semibold text-white">{c.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-[#16161a] p-3">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-cyan-300" /> Find us — 14 Allen Avenue, Ikeja
            </p>
            <span className="text-[11px] font-semibold text-cyan-300">Directions →</span>
          </div>
          <div className="mt-3 h-20 rounded-lg border border-white/10 bg-[#09090b] p-3">
            <div className="flex h-full items-center justify-center">
              <span className="flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-xs font-medium text-cyan-200">
                <MapPin className="h-3.5 w-3.5" /> School pin · 4.9 rating
              </span>
            </div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-2.5 text-xs text-zinc-400">
            Child name <span className="block text-sm text-zinc-200">—</span>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#09090b] px-3 py-2.5 text-xs text-zinc-400">
            Parent phone <span className="block text-sm text-zinc-200">—</span>
          </div>
        </div>
        <a
          href={waLink("Hello Manuel Tech Hub, I want to book a school tour.")}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3 text-sm font-semibold text-zinc-950"
        >
          <WhatsAppIcon className="h-4 w-4" /> Book tour on WhatsApp
        </a>
      </div>
    </div>
  );
}

function VendorMock() {
  const products = [
    { name: "Jollof + Chicken", price: "₦1,500", tag: "In stock", hot: true },
    { name: "Suya Wrap", price: "₦2,000", tag: "In stock", hot: false },
    { name: "Small Chops (6pc)", price: "₦1,200", tag: "5 left", hot: false },
    { name: "Zobo 50cl", price: "₦800", tag: "In stock", hot: false },
  ];
  return (
    <div className="mx-auto max-w-[380px] overflow-hidden rounded-[28px] border border-white/10 bg-[#09090b]">
      <div className="border-b border-white/10 bg-[#16161a] px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff7a66] font-display text-sm font-bold text-zinc-950">
            MK
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Mama K Kitchen</p>
            <p className="text-xs text-zinc-400">UNILAG · Open till 9 PM</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Open
          </span>
        </div>
        <div className="mt-3 flex gap-2">
          {["All", "Food", "Drinks", "Combos"].map((t, i) => (
            <span
              key={t}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium",
                i === 0 ? "bg-cyan-400 text-zinc-950" : "border border-white/10 text-zinc-400"
              )}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 p-4">
        {products.map((p) => (
          <div key={p.name} className="rounded-2xl border border-white/10 bg-[#16161a] p-3">
            <div className="flex h-16 items-center justify-center rounded-xl bg-[#09090b] font-display text-lg font-bold text-zinc-600">
              {p.name.split(" ").map((w) => w[0]).join("")}
            </div>
            <p className="mt-2.5 text-xs font-semibold text-white">{p.name}</p>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300">{p.price}</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[9px] font-semibold",
                  p.hot ? "bg-[#ff7a66]/15 text-[#ffb4a6]" : "bg-white/10 text-zinc-400"
                )}
              >
                {p.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 bg-[#16161a] p-4">
        <div className="rounded-2xl rounded-tl-sm bg-white/10 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-200">
          Hi! I want Jollof + Chicken and Zobo. Delivery to Hall C?
        </div>
        <div className="mt-2 ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-cyan-400 px-3.5 py-2.5 text-xs font-medium leading-relaxed text-zinc-950">
          Yes! Total ₦2,300. Delivery ₦300. Pay on delivery — confirm?
        </div>
        <a
          href={waLink("Hello Manuel Tech Hub, I want to order from your catalogue.")}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex items-center gap-2 rounded-full border border-white/10 bg-[#09090b] px-4 py-2.5 text-xs text-zinc-500"
        >
          <MessageCircle className="h-3.5 w-3.5" /> Order via WhatsApp…
          <Send className="ml-auto h-3.5 w-3.5 text-cyan-300" />
        </a>
      </div>
    </div>
  );
}

function AutomationMock() {
  const rows = [
    { name: "Adaeze O.", src: "Admission form", time: "09:41", status: "Replied" },
    { name: "Tunde B.", src: "Vendor catalogue", time: "10:02", status: "Replied" },
    { name: "Fatima S.", src: "Landing page", time: "10:17", status: "Follow-up" },
  ];
  return (
    <div className="space-y-3">
      {/* Flow steps */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {[
          { icon: <MousePointerClick className="h-4 w-4" />, title: "Form filled", sub: "Web · 10:17 AM" },
          { icon: <FileSpreadsheet className="h-4 w-4" />, title: "Sheet row", sub: "Auto-logged" },
          { icon: <WhatsAppIcon className="h-4 w-4" />, title: "Auto-reply", sub: "WhatsApp · 12 sec" },
        ].map((s, i) => (
          <div key={s.title} className="relative rounded-2xl border border-white/10 bg-[#16161a] p-3.5 text-center sm:p-4">
            <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
              {s.icon}
            </span>
            <p className="mt-2 text-xs font-semibold text-white sm:text-sm">{s.title}</p>
            <p className="text-[11px] text-zinc-500">{s.sub}</p>
            {i < 2 && (
              <ArrowRight className="absolute -right-2.5 top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 text-cyan-300 sm:block" />
            )}
          </div>
        ))}
      </div>

      {/* Sheet */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090b]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#16161a] px-4 py-3">
          <FileSpreadsheet className="h-4 w-4 text-emerald-300" />
          <span className="font-mono text-xs text-zinc-300">leads — Google Sheet</span>
          <span className="ml-auto flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Syncing live
          </span>
        </div>
        <div className="divide-y divide-white/5">
          {rows.map((r, i) => (
            <div
              key={r.name}
              className="flex items-center gap-3 px-4 py-3"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white">
                {r.name.split(" ").map((w) => w[0]).join("")}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{r.name}</p>
                <p className="truncate text-xs text-zinc-500">{r.src}</p>
              </div>
              <span className="font-mono text-[11px] text-zinc-500">{r.time}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                  r.status === "Replied" ? "bg-emerald-400/10 text-emerald-300" : "bg-[#ff7a66]/15 text-[#ffb4a6]"
                )}
              >
                {r.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Owner alert */}
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#16161a] p-4">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#ff7a66]/15 text-[#ffb4a6]">
          <Bell className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-white">Owner notified instantly</p>
          <p className="truncate text-xs text-zinc-500">“New lead: Fatima S. — Admission form” · WhatsApp alert</p>
        </div>
        <span className="ml-auto shrink-0 font-mono text-[10px] uppercase tracking-widest text-zinc-500">Just now</span>
      </div>
    </div>
  );
}

function NicheSwitcher() {
  const [active, setActive] = useState<NicheKey>("school");
  const niche = NICHES[active];
  const keys: NicheKey[] = ["school", "vendor", "automation"];

  return (
    <div id="demos" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
                Live Niche Switcher
              </p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Pick your niche. See it work.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Three live demos, zero fluff. Switch tabs to preview how your page or flow would feel on a
                real customer&apos;s phone.
              </p>
            </div>
            <p className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-xs text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              All metrics are demo previews — sample data
            </p>
          </div>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={1}>
          <div
            className="mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#101012] p-2 sm:rounded-full sm:p-1.5"
            role="tablist"
            aria-label="Demo niches"
          >
            {keys.map((k) => {
              const n = NICHES[k];
              const isActive = active === k;
              return (
                <button
                  key={k}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(k)}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl px-2 py-3 text-xs font-semibold transition-all sm:rounded-full sm:px-5 sm:text-sm",
                    isActive
                      ? "bg-cyan-400 text-zinc-950"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <span className={cn("hidden sm:block", isActive ? "text-zinc-950" : "text-cyan-300")}>{n.icon}</span>
                  <span className="leading-tight sm:hidden">{n.short}</span>
                  <span className="hidden leading-tight sm:inline">{n.label}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Panel */}
        <Reveal delay={2}>
          <div key={active} className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div className="flex flex-col">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#ffb4a6]">{niche.audience}</p>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                {niche.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{niche.desc}</p>

              <ul className="mt-6 space-y-2.5">
                {niche.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Metrics */}
              <div className="mt-8">
                <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  <TrendingUp className="h-3.5 w-3.5 text-cyan-300" />
                  Sample metrics · Demo preview — not client results
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {niche.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-white/10 bg-[#101012] p-4"
                    >
                      <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        <AnimatedNumber
                          value={m.value}
                          decimals={m.decimals ?? 0}
                          prefix={m.prefix ?? ""}
                          suffix={m.suffix ?? ""}
                        />
                      </p>
                      <p className="mt-1 text-xs text-zinc-500">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={waLink(`Hello Manuel Tech Hub, ${niche.cta}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {niche.cta}
                </a>
                <span className="inline-flex items-center justify-center gap-1.5 text-xs text-zinc-500">
                  <Timer className="h-3.5 w-3.5" /> Preview in 48 hrs · No deposit yet
                </span>
              </div>
            </div>

            <div className="lg:pt-2">
              {active === "school" && <SchoolMock />}
              {active === "vendor" && <VendorMock />}
              {active === "automation" && <AutomationMock />}
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-600">
                Interactive demo · Sample content for illustration
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ------------------------------- how it works ------------------------------- */

function HowItWorks() {
  const steps = [
    {
      icon: <Eye className="h-5 w-5" />,
      step: "01",
      title: "Preview first",
      desc: "Tell us your goal on WhatsApp. We send a clickable preview in 48 hours — you approve the look before any deposit.",
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      step: "02",
      title: "Milestone deposit",
      desc: "Pay 40% to start building. The balance is only due at launch, after you’ve tested it on your own phone.",
    },
    {
      icon: <BadgeCheck className="h-5 w-5" />,
      step: "03",
      title: "Launch + handover",
      desc: "We launch, connect your WhatsApp & Sheet, and hand over logins. You own everything — domain, files, data.",
    },
  ];
  return (
    <section id="process" className="border-y border-white/10 bg-[#0c0c0e] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">04 / Process</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                No surprises. Just milestones.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Built for busy proprietors and vendors — short messages, clear prices, and a preview you can
              judge with your own eyes.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={(i + 1) as 1 | 2 | 3}>
              <div className="h-full rounded-3xl border border-white/10 bg-[#101012] p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    {s.icon}
                  </span>
                  <span className="font-mono text-xs text-zinc-600">{s.step}</span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Faq />
      </div>
    </section>
  );
}

/* ---------------------------------- poll ----------------------------------- */

export type PollState = { votes: number[]; voted: number | null };

const POLL_OPTIONS = [
  { label: "School Admission Page", hint: "For proprietors" },
  { label: "WhatsApp Catalogue", hint: "For vendors & SMEs" },
  { label: "Automation Setup", hint: "For local buyers" },
  { label: "Campus Vendor Store", hint: "For student sellers" },
];

function Poll({
  votes,
  voted,
  onVote,
  compact = false,
}: {
  votes: number[];
  voted: number | null;
  onVote: (i: number) => void;
  compact?: boolean;
}) {
  const total = votes.reduce((a, b) => a + b, 0);
  return (
    <div>
      <div className="space-y-2.5">
        {POLL_OPTIONS.map((opt, i) => {
          const pct = total > 0 ? Math.round((votes[i] / total) * 100) : 0;
          const isVoted = voted === i;
          return (
            <button
              key={opt.label}
              onClick={() => onVote(i)}
              disabled={voted !== null}
              className={cn(
                "group relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left transition-all",
                isVoted
                  ? "border-cyan-400/60 bg-cyan-400/10"
                  : voted !== null
                    ? "border-white/10 bg-white/[0.03]"
                    : "border-white/10 bg-white/[0.03] hover:border-cyan-400/40 hover:bg-cyan-400/5"
              )}
              aria-pressed={isVoted}
            >
              {/* bar */}
              <span
                className="absolute inset-y-0 left-0 bg-cyan-400/10 transition-all duration-700"
                style={{ width: voted !== null ? `${pct}%` : "0%" }}
                aria-hidden="true"
              />
              <span className="relative flex items-center gap-3">
                <span
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold",
                    isVoted ? "border-cyan-400 bg-cyan-400 text-zinc-950" : "border-white/20 text-transparent"
                  )}
                >
                  <Check className="h-3 w-3" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-white">{opt.label}</span>
                  <span className="block text-[11px] text-zinc-500">{opt.hint}</span>
                </span>
                {voted !== null && (
                  <span className="shrink-0 font-mono text-xs font-semibold text-cyan-300">{pct}%</span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
        <span>
          {total.toLocaleString()} votes · {voted !== null ? "Thanks for voting!" : "Tap to vote"}
        </span>
        <span className="font-mono uppercase tracking-widest">Demo + local only</span>
      </div>
      {compact && voted === null && (
        <p className="mt-2 text-[11px] text-zinc-600">Pick one bottleneck. The result stays on this device.</p>
      )}
    </div>
  );
}

/* ------------------------------ buyer proof -------------------------------- */

function CostCalculator() {
  const [missed, setMissed] = useState(8);
  const [averageFee, setAverageFee] = useState(120000);
  const monthlyCost = missed * averageFee * 4.33;

  return (
    <div className="rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">Demo math · editable</p>
      <h3 className="mt-3 font-display text-xl font-semibold text-white">Cost of Inaction calculator</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">
        Estimate the monthly value of enquiries that never become an admission, order or booking.
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <label className="rounded-2xl border border-white/10 bg-[#09090b] p-4 text-xs text-zinc-500">
          Missed enquiries / week
          <input
            type="number"
            min={0}
            max={100}
            value={missed}
            onChange={(e) => setMissed(Math.max(0, Number(e.target.value) || 0))}
            className="mt-2 w-full bg-transparent font-display text-2xl font-semibold text-white outline-none"
          />
        </label>
        <label className="rounded-2xl border border-white/10 bg-[#09090b] p-4 text-xs text-zinc-500">
          Average fee / order (₦)
          <input
            type="number"
            min={0}
            step={1000}
            value={averageFee}
            onChange={(e) => setAverageFee(Math.max(0, Number(e.target.value) || 0))}
            className="mt-2 w-full bg-transparent font-display text-2xl font-semibold text-white outline-none"
          />
        </label>
      </div>
      <div className="mt-4 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 p-4">
        <p className="text-xs text-zinc-400">Estimated opportunity value / month</p>
        <p className="mt-1 font-display text-3xl font-bold text-cyan-300">
          ₦{monthlyCost.toLocaleString("en-NG", { maximumFractionDigits: 0 })}
        </p>
        <p className="mt-2 text-[11px] leading-relaxed text-zinc-500">
          Formula: missed weekly enquiries × average value × 4.33 weeks. Planning estimate, not a guarantee.
        </p>
      </div>
    </div>
  );
}

function WorkflowRunner() {
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setStep((current) => (current >= 3 ? 3 : current + 1));
    }, 650);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (running && step >= 3) setRunning(false);
  }, [running, step]);

  const run = () => {
    setStep(0);
    setRunning(true);
  };
  const statuses = [
    "Waiting for a parent enquiry...",
    "Admission intake received",
    "Google Sheet row created",
    "WhatsApp confirmation sent",
  ];

  return (
    <div id="workflow" className="rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">Live status output</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-white">Workflow preview</h3>
        </div>
        <button
          onClick={run}
          disabled={running}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cyan-400 px-4 py-2 text-xs font-semibold text-zinc-950 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Play className="h-3.5 w-3.5" />
          {running ? "Running…" : "Run demo"}
        </button>
      </div>
      <div className="mt-5 rounded-2xl border border-white/10 bg-[#09090b] p-4">
        <div className="flex items-center gap-2">
          <span className={cn("h-2 w-2 rounded-full", running ? "bg-cyan-400" : "bg-emerald-400")} />
          <p className="text-xs font-medium text-zinc-300">
            {running ? "Workflow running" : step === 3 ? "Workflow complete" : "Ready to run"}
          </p>
        </div>
        <p className="mt-3 font-mono text-xs text-cyan-300">{statuses[step]}</p>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {statuses.map((_, i) => (
            <span key={i} className={cn("h-1.5 rounded-full", i <= step ? "bg-cyan-400" : "bg-white/10")} />
          ))}
        </div>
      </div>
      <p className="mt-3 text-[11px] text-zinc-500">Simulated intake → Sheet → WhatsApp status. No real data is sent.</p>
    </div>
  );
}

function CaseStudyDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/80 p-2 sm:items-center sm:p-6">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-7"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">Focused case study</p>
            <h3 id="case-study-title" className="mt-2 font-display text-2xl font-semibold text-white">
              School admission intake
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Before", "Parents ask fees, location and booking steps in separate DMs."],
            ["Build", "One mobile page with fees, Maps and a short admission intake."],
            ["After", "One WhatsApp handoff, a Sheet row and a clear tour confirmation."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-[#09090b] p-4">
              <p className="text-xs font-semibold text-cyan-300">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-zinc-400">
          This is a realistic build outline, not a client claim. The useful proof is the handoff: fewer
          repeated questions, a structured intake and a clear next action for the parent.
        </p>
        <a
          href={waLink("Hello Manuel Tech Hub, I want a school admission + Maps preview.")}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-zinc-950"
        >
          <WhatsAppIcon className="h-4 w-4" /> Ask for this preview
        </a>
      </div>
    </div>
  );
}

function ProofGrid() {
  const [caseOpen, setCaseOpen] = useState(false);
  return (
    <section id="proof" className="border-b border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">03 / Proof & Calculator</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            A clear next step beats a clever landing page.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            See how a scattered DM becomes a structured school admission, WhatsApp handoff and follow-up.
            Sample data is labeled for clear, honest proof.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Before vs. After</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">DM-to-order breakdown</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#09090b] p-4">
                  <p className="text-xs font-semibold text-[#ffb4a6]">Before · scattered DMs</p>
                  <div className="mt-3 space-y-2 text-xs text-zinc-400">
                    <p className="rounded-xl rounded-tl-sm bg-white/10 px-3 py-2">“How much is Primary 3?”</p>
                    <p className="ml-auto max-w-[90%] rounded-xl rounded-tr-sm bg-cyan-400/10 px-3 py-2 text-zinc-300">
                      “Where is the school?”
                    </p>
                    <p className="rounded-xl rounded-tl-sm bg-white/10 px-3 py-2">“Can I book a tour?”</p>
                  </div>
                  <p className="mt-3 text-[11px] text-zinc-500">Three replies. No structured intake.</p>
                </div>
                <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-4">
                  <p className="text-xs font-semibold text-cyan-300">After · one intake</p>
                  <div className="mt-3 rounded-xl border border-white/10 bg-[#09090b] p-3">
                    <p className="text-xs font-medium text-white">Admission intake</p>
                    <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-zinc-500">
                      <span className="rounded-lg bg-white/5 px-2 py-1.5">Child · Adaeze</span>
                      <span className="rounded-lg bg-white/5 px-2 py-1.5">Class · Primary 3</span>
                      <span className="rounded-lg bg-white/5 px-2 py-1.5">Tour · Saturday</span>
                      <span className="rounded-lg bg-white/5 px-2 py-1.5">Source · Google Maps</span>
                    </div>
                    <p className="mt-2 rounded-lg bg-cyan-400 px-2 py-1.5 text-center text-[10px] font-semibold text-zinc-950">
                      Send to WhatsApp
                    </p>
                  </div>
                  <p className="mt-3 text-[11px] text-zinc-500">One clear handoff. Sheet row + reply.</p>
                </div>
              </div>
              <button
                onClick={() => setCaseOpen(true)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300"
              >
                Open focused case study <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>

          <div className="space-y-5">
            <Reveal delay={1}>
              <CostCalculator />
            </Reveal>
            <Reveal delay={2}>
              <WorkflowRunner />
            </Reveal>
          </div>
        </div>
      </div>
      <CaseStudyDrawer open={caseOpen} onClose={() => setCaseOpen(false)} />
    </section>
  );
}

/* ---------------------------------- pricing ---------------------------------- */

const PLANS = [
  {
    name: "Landing Page",
    price: "From ₦10k–₦15k",
    range: "",
    deposit: "Preview first · 40% to build",
    tagline: "One page that sells the click to WhatsApp.",
    features: [
      "Mobile-first one-page site",
      "WhatsApp CTA + click-to-call",
      "Services, gallery & testimonials you provide",
      "Basic SEO + Google Business link",
      "48hr clickable preview",
    ],
    cta: "Hello Manuel Tech Hub, I want a Landing Page preview.",
    featured: false,
  },
  {
    name: "School Admission + Maps",
    price: "Flexible / Tiered",
    range: "Typically ₦20k–₦50k depending on scope",
    deposit: "Preview first · 40% to build",
    tagline: "Admissions, fees and directions in one place.",
    features: [
      "Everything in Landing Page",
      "Admission form → WhatsApp + Sheet",
      "Fees & class breakdown",
      "Google Maps pin + directions",
      "Tour booking + auto-confirmation",
    ],
    cta: "Hello Manuel Tech Hub, I want a School Admission + Maps preview.",
    featured: true,
  },
  {
    name: "WhatsApp Catalogue & Auto-Reply",
    price: "From ₦10k–₦15k",
    range: "",
    deposit: "Preview first · 40% to build",
    tagline: "Browse, order and get replied — automatically.",
    features: [
      "Product catalogue with stock badges",
      "One-tap WhatsApp ordering",
      "Auto-replies for price & delivery",
      "Campus delivery zones & pickup",
      "Order log in Google Sheet",
    ],
    cta: "Hello Manuel Tech Hub, I want a WhatsApp Catalogue preview.",
    featured: false,
  },
  {
    name: "Automation Setup",
    price: "From ₦15k",
    range: "",
    deposit: "Preview first · 40% to build",
    tagline: "Form → Sheet → WhatsApp, hands-free.",
    features: [
      "Everything in your chosen page",
      "Form → Sheet → WhatsApp flow",
      "Owner alerts + follow-up reminders",
      "Sheet dashboard + handover training",
      "14 days free tweaks after launch",
    ],
    cta: "Hello Manuel Tech Hub, I want an Automation Setup preview.",
    featured: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="border-b border-white/10 bg-[#0c0c0e] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">02 / Flexible Pricing</p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Clear prices. Preview first.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              No “DM for price.” No hidden fees. You see a clickable preview before you pay the balance —
              and you own everything at launch.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={(i % 4) as 0 | 1 | 2 | 3}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-6",
                  plan.featured
                    ? "border-cyan-400/50 bg-[#101012]"
                    : "border-white/10 bg-[#101012]"
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cyan-400 px-3 py-1 text-[11px] font-bold text-zinc-950">
                    MOST BOOKED
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold leading-snug text-white">{plan.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{plan.tagline}</p>
                <p className="mt-5 font-display text-[32px] font-bold tracking-tight text-white">
                  {plan.price}
                </p>
                {plan.range && <p className="mt-1 text-xs leading-relaxed text-zinc-500">{plan.range}</p>}
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-cyan-300">
                  <CreditCard className="h-3.5 w-3.5" /> {plan.deposit}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/10 pt-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(plan.cta)}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition",
                    plan.featured
                      ? "bg-cyan-400 text-zinc-950 hover:bg-cyan-300"
                      : "border border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10"
                  )}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Get preview
                </a>
                <p className="mt-3 text-center text-[11px] text-zinc-600">
                  Preview in 48 hrs · 60% balance at launch
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={2}>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-[#101012] px-6 py-5 text-center sm:flex-row sm:text-left">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <p className="text-sm leading-relaxed text-zinc-400">
              <span className="font-semibold text-white">Preview-first milestones:</span> approve the
              clickable preview, pay 40% to build, then the remaining 60% at launch after you test it on
              your phone.
            </p>
            <a
              href={waLink("Hello Manuel Tech Hub, I want to discuss pricing and milestones.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200"
            >
              Ask on WhatsApp <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------ FAQ ------------------------------------ */

const FAQS = [
  {
    q: "How does “preview-first” work?",
    a: "You message us on WhatsApp with your goal (e.g. “I run a school in Ikeja”). Within 48 hours we send a clickable preview link — real layout, real copy structure, your colours. You approve or request changes before paying anything beyond the deposit. No preview, no pressure.",
  },
  {
    q: "What do you need from me to start?",
    a: "Just three things: your WhatsApp number, your services/fees or product list, and any photos or logo you have (phone photos are fine). We’ll guide you with a short checklist on WhatsApp — most clients finish it in one evening.",
  },
  {
    q: "Can you use my existing WhatsApp number?",
    a: "Yes. We connect the page to the WhatsApp number you already use with customers — no need to change numbers. Auto-replies and order flows are set up on that same number, and you keep full control of it.",
  },
  {
    q: "Do you handle domain and hosting?",
    a: "Yes, at cost — and everything is registered in your name so you own it. Typical domain + hosting is far cheaper than one lost admission or one week of missed orders. We’ll show you the exact cost before we buy anything.",
  },
  {
    q: "How long does a build take?",
    a: "Preview in 48 hours. After your 40% deposit, most builds launch in 5–7 working days. Automation setups can take up to 10 days depending on your forms and Sheet structure — we’ll confirm the timeline before you pay.",
  },
  {
    q: "What if I need changes after launch?",
    a: "Every build includes 14 days of free tweaks after launch (text, prices, photos, small layout changes). After that, small updates are charged per request — we’ll always quote first, so there are no surprise bills.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Questions? Answered straight.
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-400">
              Still unsure? Ask us anything on WhatsApp — we reply in plain English, no sales script.
            </p>
          </div>
        </Reveal>

        <Reveal delay={1}>
          <div className="mt-10 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-[#101012]">
            {FAQS.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    aria-expanded={isOpen}
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">{item.q}</span>
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all",
                        isOpen ? "rotate-180 border-cyan-400/50 bg-cyan-400/10 text-cyan-300" : "border-white/10 text-zinc-400"
                      )}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-6 text-sm leading-relaxed text-zinc-400 sm:px-6">{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

/* ---------------------------------- footer ---------------------------------- */

function Footer({
  votes,
  voted,
  onVote,
}: {
  votes: number[];
  voted: number | null;
  onVote: (i: number) => void;
}) {
  return (
    <footer id="footer" className="border-t border-white/10 bg-[#0c0c0e]">
      {/* Final CTA */}
      <div className="relative overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">05 / Footer + Poll</p>
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to turn DMs into bookings?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Send one WhatsApp message. Get a clickable preview in 48 hours. Decide with your eyes, not with
              promises.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={waLink("Hello Manuel Tech Hub, I’m ready for my preview.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-300"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Start on WhatsApp
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
              >
                See Naira pricing
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Footer grid with poll */}
      <div className="border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:px-8">
          <div>
            <a href="#hero" className="flex items-center gap-3">
              <img
                src="/assets/manuel-tech-hub-logo.jpeg"
                alt="Manuel Tech Hub logo"
                className="h-9 w-9 rounded-xl object-cover"
              />
              <span className="font-display text-base font-semibold text-white">Manuel Tech Hub</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
              Mobile-first pages and WhatsApp flows for Nigerian SMEs, schools, campus vendors and local
              buyers. Preview-first, milestone deposit.
            </p>
            <div className="mt-5 rounded-2xl border border-white/10 bg-[#101012] p-4 text-sm">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Contact details</p>
              <div className="mt-3 space-y-3">
              <a
                href={waLink("Hello Manuel Tech Hub")}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-zinc-300 transition hover:text-white"
              >
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <span>
                  <span className="block text-xs text-zinc-500">WhatsApp Business</span>
                  <span className="block font-semibold text-white">{WA_DISPLAY}</span>
                </span>
              </a>
              <a href="tel:+2349154196549" className="flex items-start gap-3 text-zinc-300 transition hover:text-white">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <span>
                  <span className="block text-xs text-zinc-500">Call / WhatsApp</span>
                  <span className="block font-semibold text-white">0915 419 6549</span>
                </span>
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-start gap-3 text-zinc-300 transition hover:text-white">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                <span>
                  <span className="block text-xs text-zinc-500">Email</span>
                  <span className="block break-all font-semibold text-white">{EMAIL}</span>
                </span>
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="flex items-start gap-3 text-zinc-300 transition hover:text-white">
                <span className="mt-0.5 h-4 w-4 shrink-0 text-center text-cyan-300">GH</span>
                <span>
                  <span className="block text-xs text-zinc-500">GitHub</span>
                  <span className="block font-semibold text-white">Hydentrix101</span>
                </span>
              </a>
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2.5 text-sm text-zinc-500">
              <MapPin className="h-4 w-4 text-cyan-300" /> Lagos, Nigeria · Serving all 36 states remotely
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Demo Showcase", href: "#demos" },
                { label: "Buyer Proof", href: "#proof" },
                { label: "Naira Pricing", href: "#pricing" },
                { label: "FAQ", href: "#faq" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-zinc-400 transition hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-xs text-zinc-500">
              <Clock className="h-3.5 w-3.5 text-cyan-300" /> Replies Mon–Sat, 8 AM – 8 PM WAT
            </p>
          </nav>

          {/* Footer Poll UI — compact instance, shared state */}
          <div className="rounded-3xl border border-white/10 bg-[#101012] p-5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 text-sm font-semibold text-white">
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                Pick January&apos;s bottleneck
              </p>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Try it</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
              Choose the biggest buyer friction you want solved next.
            </p>
            <div className="mt-4">
              <Poll votes={votes} voted={voted} onVote={onVote} compact />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Manuel Tech Hub · Built in Nigeria for Nigerian businesses.</p>
          <p className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-300" />
            Proof is clearly labeled — no invented reviews
          </p>
          <a href="#workflow" className="text-[11px] text-zinc-600 transition hover:text-zinc-400">
            Builder teardown
          </a>
        </div>
      </div>

      {/* Spacer for sticky mobile bar */}
      <div className="h-16 lg:hidden" aria-hidden="true" />
    </footer>
  );
}

/* ------------------------------ sticky mobile bar ------------------------------ */

function StickyMobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#09090b] px-4 py-3 lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center gap-2">
        <a
          href={waLink("Hello Manuel Tech Hub, I want a preview.")}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cyan-400 py-3 text-sm font-semibold text-zinc-950"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp preview
        </a>
        <a
          href="#demos"
          className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
        >
          Demos
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}

/* ------------------------------------ app ------------------------------------ */

export default function App() {
  const [votes, setVotes] = useState<number[]>([142, 98, 76, 61]);
  const [voted, setVoted] = useState<number | null>(null);

  const handleVote = (i: number) => {
    if (voted !== null) return;
    setVotes((prev) => prev.map((v, idx) => (idx === i ? v + 1 : v)));
    setVoted(i);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#09090b] font-sans text-zinc-100">
      <Nav />
      <main>
        <Hero />
        <Pricing />
        <ProofGrid />
        <HowItWorks />
      </main>
      <Footer votes={votes} voted={voted} onVote={handleVote} />
      <StickyMobileBar />
    </div>
  );
}
