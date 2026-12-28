import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowDown,
  BadgeCheck,
  Check,
  Clock,
  CreditCard,
  Eye,
  MapPin,
  Menu,
  Phone,
  Play,
  ShieldCheck,
  X,
  Zap,
  Mail,
  CalendarCheck,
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
    { label: "Prices", href: "#pricing" },
    { label: "Proof", href: "#proof" },
    { label: "How it works", href: "#process" },
    { label: "Contact", href: "#footer" },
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
    <div id="demo" className="relative mx-auto w-full max-w-[520px]">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">Demo</p>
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

    </div>
  );
}

function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden border-b border-white/10 pt-28 sm:pt-32 lg:pt-36">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">01 / Hero</p>

            <Reveal delay={1}>
              <h1 className="mt-6 font-display text-[42px] font-bold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[68px]">
                A simple page that sends people to{" "}
                <span className="text-cyan-300">WhatsApp.</span>
              </h1>
            </Reveal>

            <Reveal delay={2}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                We help schools, shops and local businesses show the right details, answer common questions
                and make it easy for customers to ask, order or book.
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
                  href="#demo"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
                >
                  <Play className="h-4 w-4 text-cyan-300" />
                  See a demo
                  <ArrowDown className="h-4 w-4 text-zinc-400" />
                </a>
              </div>
              <p className="mt-4 max-w-lg text-xs leading-relaxed text-zinc-500">
                You see a clickable preview first. You only pay to build after you approve it.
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
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">WhatsApp tap</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">
                    <AnimatedNumber value={1} />
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Works on</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-white">100%</dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={2} className="pb-10 lg:pb-0">
            <HeroVisual />
          </Reveal>
        </div>

      </div>
    </section>
  );
}

/* ------------------------------- how it works ------------------------------- */

function HowItWorks() {
  const steps = [
    {
      icon: <Eye className="h-5 w-5" />,
      step: "01",
      title: "Tell us what you need",
      desc: "Tap WhatsApp and tell us about your school, shop or service. We ask only the details needed to build it.",
    },
    {
      icon: <CreditCard className="h-5 w-5" />,
      step: "02",
      title: "See a preview first",
      desc: "We send a simple clickable preview within 48 hours. Ask for changes before you pay to build.",
    },
    {
      icon: <BadgeCheck className="h-5 w-5" />,
      step: "03",
      title: "Approve, pay and launch",
      desc: "Approve the preview, pay 40% to build, then pay the remaining 60% at launch after testing it on your phone.",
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
                Simple steps. Clear decisions.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              No technical talk. You see the page, approve it, and then we build and launch it.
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
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">Try the numbers</p>
      <h3 className="mt-3 font-display text-xl font-semibold text-white">What missed enquiries could cost</h3>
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
          Example only: missed enquiries each week × average value × 4.33 weeks.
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
    "Waiting for a parent to send details...",
    "Parent details received",
    "Enquiry saved in a simple list",
    "WhatsApp reply sent",
  ];

  return (
    <div id="workflow" className="rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">What happens next</p>
          <h3 className="mt-2 font-display text-xl font-semibold text-white">See the WhatsApp flow</h3>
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
      <p className="mt-3 text-[11px] text-zinc-500">
        Example only: a parent sends details, they are saved, and a WhatsApp reply is sent.
      </p>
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
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300">School page example</p>
            <h3 id="case-study-title" className="mt-2 font-display text-2xl font-semibold text-white">
              From enquiry to tour booking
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
            ["Before", "Parents ask about fees, location and booking in separate messages."],
            ["Build", "One phone-friendly page shows fees, Maps and a short enquiry form."],
            ["After", "The parent taps WhatsApp and receives a clear tour confirmation."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-[#09090b] p-4">
              <p className="text-xs font-semibold text-cyan-300">{title}</p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-zinc-400">
          This is a simple example, not a client claim. It shows how the page gives parents one clear
          next step instead of several separate messages.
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
            One clear next step for every buyer.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            See how a scattered message becomes a clear school enquiry, WhatsApp handoff and reply.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-[#101012] p-5 sm:p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">Before vs. After</p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white">From message to clear enquiry</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-[#09090b] p-4">
                  <p className="text-xs font-semibold text-[#ffb4a6]">Before · several messages</p>
                  <div className="mt-3 space-y-2 text-xs text-zinc-400">
                    <p className="rounded-xl rounded-tl-sm bg-white/10 px-3 py-2">“How much is Primary 3?”</p>
                    <p className="ml-auto max-w-[90%] rounded-xl rounded-tr-sm bg-cyan-400/10 px-3 py-2 text-zinc-300">
                      “Where is the school?”
                    </p>
                    <p className="rounded-xl rounded-tl-sm bg-white/10 px-3 py-2">“Can I book a tour?”</p>
                  </div>
                  <p className="mt-3 text-[11px] text-zinc-500">Three replies. No clear next step.</p>
                </div>
                <div className="rounded-2xl border border-cyan-400/30 bg-cyan-400/5 p-4">
                  <p className="text-xs font-semibold text-cyan-300">After · one simple form</p>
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
                  <p className="mt-3 text-[11px] text-zinc-500">One clear handoff and a quick reply.</p>
                </div>
              </div>
              <button
                onClick={() => setCaseOpen(true)}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300"
              >
                See a school example <ArrowRight className="h-4 w-4" />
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
      "A clear one-page website",
      "A WhatsApp button for enquiries",
      "Your services, photos and prices",
      "Easy-to-find Google Business link",
      "A clickable preview in 48 hours",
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
      "A clear school landing page",
      "Admission form sent to WhatsApp",
      "Fees and classes explained",
      "Google Maps location and directions",
      "Tour booking with a quick reply",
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
      "A simple product catalogue",
      "One-tap WhatsApp orders",
      "Quick replies for price and delivery",
      "Pickup and delivery details",
      "A simple list of incoming orders",
    ],
    cta: "Hello Manuel Tech Hub, I want a WhatsApp Catalogue preview.",
    featured: false,
  },
  {
    name: "Automation Setup",
    price: "From ₦20k",
    range: "",
    deposit: "Preview first · 40% to build",
    tagline: "Form → Sheet → WhatsApp, hands-free.",
    features: [
      "Works with the page you choose",
      "Customer details saved automatically",
      "A quick WhatsApp reply",
      "An easy list of enquiries",
      "14 days of free small changes",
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
              Flexible prices. See it first.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              These are starting points. You see a clickable preview before you pay, and we explain any
              extra work before it starts.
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
                    ? "map-grid border-cyan-400/50 bg-[#101012]"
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
                  Ask on WhatsApp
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
              <span className="font-semibold text-white">Preview first:</span> approve the page, pay 40%
              to build, then pay the remaining 60% at launch after testing it on your phone.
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
              Want a simple page that sends people to WhatsApp?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Send one WhatsApp message. We show you a clickable preview in 48 hours, then you decide.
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
                See prices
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
              Simple pages for Nigerian schools, shops and local businesses. You see a preview before
              paying to build.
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
                { label: "Demo", href: "#demo" },
                { label: "Prices", href: "#pricing" },
                { label: "Proof", href: "#proof" },
                { label: "How it works", href: "#process" },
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
            Clear examples — no invented reviews
          </p>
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
          href="#demo"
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
