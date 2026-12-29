import { createFileRoute, Link, useHydrated } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleCheck,
  Database,
  Layers,
  Linkedin,
  Mail,
  Menu,
  MessageSquareText,
  Pause,
  Play,
  Rocket,
  ServerCog,
  Settings2,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
  Workflow,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
const BOOKING_URL = "https://www.brndgurumedia.com/widget/bookings/brndguru";

import brndGuruLogo from "@/assets/brndguru-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consulting Rev Engine™ for US Consulting Firms | Brnd Guru" },
      {
        name: "description",
        content:
          "Deploy your Consulting Rev Engine™ in 7–14 days. LinkedIn outreach, AI replies and complimentary GHL CRM, with optional Cold Email GTM and Paid Ads Retargeting for US B2B consulting firms.",
      },
      {
        property: "og:title",
        content: "Consulting Rev Engine™ for US Consulting Firms | Brnd Guru",
      },
      {
        property: "og:description",
        content:
          "One consulting pipeline. Three connected offers. Consulting Rev Engine™, Cold Email GTM and Paid Ads Retargeting by Brnd Guru.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[2.5px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-primary via-amber-500 to-brand-light shadow-[0_0_10px_rgba(255,107,0,0.8)] transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
  scale = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: boolean;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-testid={isVisible ? "revealed-content" : undefined}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${scale ? "reveal-scale" : "reveal"} ${isVisible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

const inclusions = [
  {
    icon: Users,
    title: "10+ LinkedIn Accounts",
    badge: "Core",
    text: "A coordinated outreach engine built around your ideal US consulting buyers.",
  },
  {
    icon: Target,
    title: "ICP Prospecting",
    badge: "Core",
    text: "Reach founders, managing partners and directors who fit your consulting offer.",
  },
  {
    icon: MessageSquareText,
    title: "AI Reply Agent",
    badge: "Core",
    text: "Classify intent, support follow-ups and route qualified conversations to your calendar.",
  },
  {
    icon: Sparkles,
    title: "Founder Content",
    badge: "Core",
    text: "Position your expertise with content that supports meaningful sales conversations.",
  },
  {
    icon: Activity,
    title: "Real-Time Dashboard",
    badge: "Core",
    text: "Track outreach, replies and appointments in one clear view.",
  },
  {
    icon: Layers,
    title: "Complimentary GHL CRM",
    badge: "Complimentary",
    text: "Keep contacts, follow-ups and opportunities in one connected pipeline.",
  },
  {
    icon: Mail,
    title: "Cold Email GTM",
    badge: "Optional",
    text: "Add email reach, AI scraping and reply agents, plus complimentary lead assets.",
  },
  {
    icon: Target,
    title: "Paid Ads Retargeting",
    badge: "Optional",
    text: "Re-engage buyers on Google, Meta and LinkedIn. Lead forms flow into GHL CRM.",
  },
];

const variableFactors = [
  {
    name: "Outreach Volume",
    desc: "Sending volume agreed around your target goals and campaign scope",
  },
  { name: "Number of Prospects", desc: "Total market size and list expansion requirements" },
  { name: "Target Market", desc: "Enterprise, mid-market, SMB, or niche B2B segments" },
  { name: "Email Senders & Inboxes", desc: "Number of warmed sender accounts allocated" },
  { name: "Domains Setup", desc: "Dedicated secondary domains configured with SPF/DKIM/DMARC" },
  { name: "Email Validation", desc: "Triple-layer zero-bounce scrubbing and verification" },
  {
    name: "Enrichment Requirements",
    desc: "Custom data points (tech stack, hiring triggers, revenue)",
  },
  {
    name: "Automation & Tool Usage",
    desc: "API usage for CRM sync, webhook triggers, and AI agents",
  },
  {
    name: "Campaign Complexity",
    desc: "Multi-touch branch logic, personalized video/assets, and routing",
  },
];

const outcomes = [
  "US Consulting ICP",
  "Clear Offer Positioning",
  "10+ LinkedIn Accounts",
  "Personalized Outreach",
  "Founder Content",
  "AI Reply Agent",
  "Calendar Routing",
  "Complimentary GHL CRM",
  "Real-Time Dashboard",
  "Ongoing Optimization",
  "Optional Cold Email GTM",
  "Optional Paid Retargeting",
];

const ecosystemSteps = [
  {
    number: "01",
    title: "CONSULTING ICP",
    subtitle: "Find The Right Buyers",
    items: ["US Buyer Targeting", "Offer Positioning", "Decision-Maker Research"],
    icon: Target,
  },
  {
    number: "02",
    title: "LINKEDIN OUTREACH",
    subtitle: "Start Conversations",
    items: ["10+ LinkedIn Accounts", "Personalized Messaging", "Founder Content"],
    icon: Users,
  },
  {
    number: "03",
    title: "AI REPLY AGENT",
    subtitle: "Turn Intent Into Action",
    items: ["Reply Classification", "Relevant Follow-Ups", "Calendar Routing"],
    icon: Bot,
  },
  {
    number: "04",
    title: "GHL CRM",
    subtitle: "One Connected Pipeline",
    items: ["Complimentary CRM", "Opportunity Tracking", "Email & Ads Top-Ups"],
    icon: CalendarCheck,
  },
];

const enginePillars = [
  {
    number: "01",
    icon: Target,
    title: "Consulting Positioning",
    text: "Turn your expertise into a clear offer for the right US buyers.",
  },
  {
    number: "02",
    icon: Users,
    title: "LinkedIn Outreach",
    text: "Build and run a coordinated engine with 10+ LinkedIn accounts.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Founder Authority",
    text: "Create content that gives prospects a reason to trust your expertise.",
  },
  {
    number: "04",
    icon: Bot,
    title: "AI Reply Management",
    text: "Classify replies and move qualified conversations toward a meeting.",
  },
  {
    number: "05",
    icon: Layers,
    title: "Complimentary GHL CRM",
    text: "Connect outreach, follow-ups and sales opportunities in one pipeline.",
  },
  {
    number: "06",
    icon: Workflow,
    title: "Ongoing Optimization",
    text: "Refine targeting and messaging. Add email or retargeting when ready.",
  },
];

const roadmap = [
  {
    period: "Days 1–7",
    stage: "01",
    title: "Define Your Buyers",
    focus: "ICP + Consulting Offer + Messaging",
    deliverable: "Consulting GTM Blueprint",
    text: "Agree on your US buyer profile, positioning and outreach angles.",
  },
  {
    period: "Days 7–14",
    stage: "02",
    title: "Deploy The Engine",
    focus: "LinkedIn + AI Replies + GHL CRM",
    deliverable: "Live Consulting Rev Engine",
    text: "Connect accounts, configure AI replies and CRM, and launch outreach.",
  },
  {
    period: "Days 15–30",
    stage: "03",
    title: "Refine Conversations",
    focus: "Targeting + Replies + Follow-Ups",
    deliverable: "Sharper Messaging",
    text: "Review live responses and improve the path from conversation to appointment.",
  },
  {
    period: "Days 31–60",
    stage: "04",
    title: "Expand Your Reach",
    focus: "Optimize Core + Optional Top-Ups",
    deliverable: "Connected Acquisition",
    text: "Add Cold Email GTM or Paid Ads Retargeting if they fit your growth plan.",
  },
  {
    period: "Days 61–90",
    stage: "05",
    title: "Review & Improve",
    focus: "Qualified Appointments + Pipeline",
    deliverable: "Quarterly Performance Review",
    text: "Review appointment quality, pipeline and the next quarter’s priorities.",
  },
];

const volumeTiers = [
  {
    volume: "25,000",
    inboxes: 25,
    leads: "15,000",
    meetings: "5–8",
    estInfra: "$250–$450",
    label: "25k / mo",
  },
  {
    volume: "50,000",
    inboxes: 50,
    leads: "30,000",
    meetings: "8–12",
    estInfra: "$450–$850",
    label: "50k / mo",
  },
  {
    volume: "100,000",
    inboxes: 100,
    leads: "60,000",
    meetings: "10–20",
    estInfra: "$850–$1,450",
    label: "100k / mo",
  },
  {
    volume: "150,000",
    inboxes: 150,
    leads: "90,000",
    meetings: "20–35",
    estInfra: "$1,200–$1,750",
    label: "150k / mo",
  },
  {
    volume: "200,000",
    inboxes: 200,
    leads: "120,000",
    meetings: "35–50+",
    estInfra: "$1,450–$2,000+",
    label: "200k / mo",
  },
];

const faqs = [
  {
    question: "Who is Consulting Rev Engine™ for?",
    answer:
      "US B2B consulting firms in Management, IT/Tech, GTM, HR and Operations. We work with founders, managing partners and directors who have a clear offer and can take qualified sales calls.",
  },
  {
    question: "What is included in the core offer?",
    answer:
      "10+ LinkedIn accounts, ICP prospecting, AI reply management, founder content, a real-time dashboard and a complimentary GHL CRM. Deployment takes 7–14 days.",
  },
  {
    question: "How does core pricing work?",
    answer:
      "$1,199 one-time setup + $319/month ops. Account costs are separate: choose $390/month with client accounts or $999/month with managed accounts. Monthly total: $709 with client accounts or $1,318 with managed accounts. Choose one option, not both; setup is $1,199 once.",
  },
  {
    question: "What is the appointment commitment?",
    answer:
      "10 qualified appointments per quarter for Consulting Rev Engine™. If the commitment is not met, the $319/month ops fee is paused until it is hit; the monthly tool and account fees ($390 with client accounts or $999 with managed accounts) continue. Qualification criteria are agreed before launch; this is not a guarantee of closed revenue.",
  },
  {
    question: "Which US hours do you cover?",
    answer:
      "Full US business hours: 9am–5pm Eastern, Monday to Friday, for calls and replies.",
  },
  {
    question: "What do I keep if I pause or stop?",
    answer:
      "You keep the GHL CRM pipeline, your lead data, and the LinkedIn accounts. Nothing is held back when you pause or stop.",
  },
  {
    question: "Are Cold Email GTM and retargeting required?",
    answer:
      "No. Both are optional top-ups connected to the same GHL CRM. Cold Email GTM is $650 activation + $347/month retainer + $750/month infrastructure, with a 14-day launch sprint and 90-day minimum. Paid Ads Retargeting is +$159/month management, plus ad spend paid directly by you.",
  },
  {
    question: "Which complimentary assets come with Cold Email GTM?",
    answer:
      "8M+ triple-verified B2B leads, 50K Agency Owners and 20K ManyReach credits. These are email-offer bonuses, not core Consulting Rev Engine benefits. The agency-owner dataset is an optional supplementary pool, not a change to your consulting ICP.",
  },
  {
    question: "Why show $750/month and a scale slider for email?",
    answer:
      "The $750/month infrastructure line covers senders, lead scraping and related tools at the quoted scope; no specific sending volume is promised for that price. The $150–$2,000+ slider illustrates variable infrastructure requirements as email volume changes; it is not an extra fee to add on top. We confirm your actual scope and costs before launch.",
  },
  {
    question: "What does Paid Ads Retargeting include?",
    answer:
      "Google, Meta and LinkedIn retargeting, capped at one core campaign per platform. Lead forms route to your complimentary GHL CRM. The $159/month management fee does not include ad spend; you pay the platforms directly.",
  },
];

function CtaButton({
  children = "Book Strategy Call",
  inverse = false,
  href = BOOKING_URL,
}: {
  children?: ReactNode;
  inverse?: boolean;
  href?: string;
}) {
  const isExternal = href.startsWith("http");
  return (
    <Button
      asChild
      size="lg"
      variant={inverse ? "secondary" : "default"}
      className="h-12 rounded-full px-8 font-display font-bold shadow-soft transition-all duration-300 hover:-translate-y-0.5"
    >
      <a href={href} {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
        <ArrowRight className="size-4" />
      </a>
    </Button>
  );
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      href="#top"
      className={`flex items-center gap-2.5 ${inverse ? "text-primary-foreground" : "text-foreground"}`}
      aria-label="Brnd Guru home"
    >
      <img
        src={brndGuruLogo.url}
        alt="Brnd Guru logo"
        className="size-8 shrink-0 rounded-lg object-contain md:size-9"
        width="36"
        height="36"
      />
      <div className="min-w-0 leading-none">
        <p className="truncate font-display text-sm font-extrabold leading-tight tracking-tight sm:text-base md:text-lg">
          Brnd Guru{" "}
          <span className={`hidden sm:inline ${inverse ? "text-brand-light" : "text-primary"}`}>
            Consulting
          </span>
        </p>
        <p
          className={`hidden truncate text-xs tracking-wide ${inverse ? "text-ink-muted" : "text-muted-foreground"} sm:block`}
        >
          Consulting Rev Engine™
        </p>
      </div>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <div className="sticky top-0 z-50 w-full transition-colors duration-200">
      {/* ListKit-style Top Announcement Bar */}
      <a
        href={BOOKING_URL} target="_blank" rel="noreferrer"
        className="block w-full bg-primary px-4 py-2 text-center text-[12px] font-semibold leading-snug tracking-[-0.2px] text-primary-foreground transition-colors hover:bg-primary/90 sm:text-[13px]"
      >
        <strong>For US B2B Consulting Firms</strong> • Consulting Rev Engine™ in{" "}
        <strong>7–14 days</strong> • 10 qualified appointments / quarter →
      </a>

      <header className="border-b border-border/80 bg-background/90 backdrop-blur-xl transition-all duration-300">
        <div className="page-container flex h-[66px] items-center justify-between gap-6 py-2">
          <Logo />
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Main navigation">
            {[
              ["Pricing", "#investment"],
              ["Email Scale", "#variable-costs"],
              ["How It Works", "#ecosystem"],
              ["90-Day Plan", "#roadmap"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <a key={label} className="inline-flex min-h-11 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground" href={href}>{label}</a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <Button
              asChild
              size="sm"
              className="hidden rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-soft transition-transform duration-200 hover:scale-[1.03] sm:inline-flex sm:text-sm"
            >
              <a href={BOOKING_URL} target="_blank" rel="noreferrer">Book a Strategy Call →</a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 rounded-lg border-border bg-card text-foreground hover:bg-muted hover:text-foreground lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label="Toggle navigation"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            className="animate-in fade-in slide-in-from-top-2 border-t border-border bg-background/95 px-5 py-5 duration-200 backdrop-blur-xl lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-4">
              {[
                ["Pricing", "#investment"],
                ["Email Scale", "#variable-costs"],
                ["How It Works", "#ecosystem"],
                ["90-Day Plan", "#roadmap"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
                  href={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              ))}
              <div className="pt-2">
                <Button
                  asChild
                  size="lg"
                  className="w-full rounded-full bg-primary font-semibold text-primary-foreground shadow-soft"
                >
                  <a href={BOOKING_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                    Book a Strategy Call →
                  </a>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}

function CountUp({ to, animate }: { to: number; animate: boolean }) {
  const [value, setValue] = useState(() => (animate ? 0 : to));

  useEffect(() => {
    if (!animate) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      setValue(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, to]);

  return <span className="tabular-nums">{value}</span>;
}

function TypedText({ text, animate }: { text: string; animate: boolean }) {
  const [count, setCount] = useState(() => (animate ? 0 : text.length));

  useEffect(() => {
    if (!animate) return;
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= text.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 26);
    return () => clearInterval(interval);
  }, [animate, text]);

  return (
    <span className="grid">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible [grid-area:1/1]">
        {text}
      </span>
      <span aria-hidden="true" className="[grid-area:1/1]">
        {text.slice(0, count)}
        {count < text.length && <span className="hero-caret" />}
      </span>
    </span>
  );
}

type HeroTab = "scraping" | "replies" | "infra";
const heroTabOrder: HeroTab[] = ["scraping", "replies", "infra"];
const rotatingSlots = ["AI-Powered", "10+ Account", "Done-For-You"];

function Hero() {
  const [playing, setPlaying] = useState(false);
  const [motionOk, setMotionOk] = useState(false);
  const [rotState, setRotState] = useState<{ current: number; prev: number | null }>({
    current: 0,
    prev: null,
  });
  const [activeTab, setActiveTab] = useState<HeroTab>("scraping");
  const [userPicked, setUserPicked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [previewSeen, setPreviewSeen] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotionOk(ok);
    setPlaying(ok);
  }, []);

  useEffect(() => {
    const node = previewRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPreviewSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const animate = motionOk && previewSeen;
  const autoTabs = playing && previewSeen && !userPicked;
  const contentKey = previewSeen ? "seen" : "initial";
  const rowDelay = (index: number) => (motionOk ? { animationDelay: `${index * 130}ms` } : {});

  const pickTab = (tab: HeroTab) => {
    setActiveTab(tab);
    setUserPicked(true);
  };
  const nextTab = () => {
    setActiveTab(
      (prev) => heroTabOrder[(heroTabOrder.indexOf(prev) + 1) % heroTabOrder.length] ?? "scraping",
    );
  };
  const tabProgress = (tab: HeroTab) =>
    activeTab === tab && autoTabs ? (
      <span aria-hidden="true" className="hero-tab-track">
        <span
          className="hero-tab-progress"
          style={{ animationPlayState: hovered ? "paused" : "running" }}
          onAnimationEnd={nextTab}
        />
      </span>
    ) : null;

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setRotState((state) => ({
        current: (state.current + 1) % rotatingSlots.length,
        prev: state.current,
      }));
    }, 2400);
    return () => clearInterval(interval);
  }, [playing]);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="hero-consulting relative overflow-hidden px-5 pb-10 pt-5 text-foreground sm:px-8 md:pb-14 md:pt-7"
    >
      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center gap-5 sm:gap-6">
        {/* Top Header Group (ListKit Style) */}
        <div className="flex w-full flex-col items-center gap-4 md:gap-5">
          <div className="flex w-full flex-col items-center gap-3.5 md:gap-4">
            {/* Clean Pill Eyebrow */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-center text-[13px] font-medium tracking-[-0.15px] text-primary sm:px-5 sm:text-sm">
                The Rev Engine for US B2B Consulting Firms
              </span>
            </div>

            {/* Giant Clean Headline with Animated Rotator */}
            <div>
              <h1
                id="hero-heading"
                className="hero-reference-heading text-center font-hero font-bold text-foreground"
              >
                <span className="block">
                  Launch your{" "}
                  <span className="hero-slot sm:text-left">
                    {rotatingSlots.map((slot, index) => {
                      const isCurrent = index === rotState.current;
                      const isPrev = index === rotState.prev && rotState.prev !== rotState.current;
                      const animClass = isCurrent
                        ? rotState.prev !== null && motionOk
                          ? "animate-rotnum-in"
                          : ""
                        : isPrev && motionOk
                          ? "animate-rotnum-out pointer-events-none"
                          : "invisible pointer-events-none";
                      return (
                        <span
                          key={slot}
                          aria-hidden={!isCurrent}
                          data-testid={isCurrent ? "active-hero-wording" : undefined}
                          className={`[grid-area:1/1] whitespace-nowrap text-primary ${animClass}`}
                        >
                          {slot}
                        </span>
                      );
                    })}
                  </span>
                </span>
                <span className="block">
                  <span className="hero-keyword">Consulting Rev Engine™</span>.
                </span>
              </h1>
            </div>
          </div>

          {/* Clean Subtitle Paragraph (ListKit Style with Underline & Highlight Box) */}
          <div>
            <p className="max-w-[960px] text-center text-base font-normal leading-[1.5] tracking-[-0.02em] text-muted-foreground sm:text-lg md:text-[21px]">
              With Brnd Guru, deploy LinkedIn outreach, AI replies, founder content and a complimentary GHL CRM — all built for US consulting firms.{" "}
              <span className="underline decoration-primary decoration-[3px] underline-offset-4 font-semibold text-foreground">
                One partner builds, manages and scales your pipeline.
              </span>{" "}
              <span className="box-decoration-clone rounded-[6px] bg-primary/15 px-2 py-0.5 text-foreground font-semibold">
                10 qualified appointments per quarter. Ops fee paused until hit.
              </span>
            </p>
          </div>

          {/* Dual Pill CTA Buttons & Fast Direct Apply (ListKit Style) */}
          <div>
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={BOOKING_URL} target="_blank" rel="noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-primary bg-primary px-7 py-3.5 text-sm font-semibold leading-none tracking-[-0.03em] text-primary-foreground hero-glow-strong transition-all duration-150 hover:bg-primary/90 hover:scale-[1.02] sm:text-base"
                >
                  Book a Strategy Call <ArrowRight className="size-4" />
                </a>
                <a
                  href="#roadmap"
                  className="inline-flex cursor-pointer items-center justify-center rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold leading-none tracking-[-0.03em] text-foreground shadow-sm transition-colors duration-150 hover:border-primary/40 hover:bg-muted sm:text-base"
                >
                  Explore 90-Day Blueprint
                </a>
              </div>

              <p className="text-center text-[13px] font-medium tracking-[-0.02em] text-muted-foreground sm:text-[14px]">
                Your engine goes live in 7–14 days. You focus on consulting and closing.
              </p>

              <a
                href="#investment"
                className="mt-0.5 inline-flex cursor-pointer flex-col items-center gap-0.5 rounded-full border border-primary/30 bg-card px-6 py-2.5 text-center hero-glow-soft transition-all duration-150 hover:bg-primary-soft/30 hover:border-primary/60"
              >
                <span className="inline-flex items-center gap-2 text-[15px] font-bold tracking-[-0.03em] text-primary sm:text-[16px]">
                  View Consulting Engine Pricing <ArrowRight className="size-4" />
                </span>
                <span className="text-[12px] font-medium tracking-[-0.02em] text-muted-foreground">
                  compare the core engine and optional top-ups
                </span>
              </a>
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-semibold tracking-[-0.02em] text-foreground sm:text-sm">
            <span>10+ LinkedIn Accounts</span>
            <span aria-hidden="true" className="font-normal text-muted-foreground">
              •
            </span>
            <span>AI Reply Agent</span>
            <span aria-hidden="true" className="font-normal text-muted-foreground">
              •
            </span>
            <span>Founder Content</span>
            <span aria-hidden="true" className="font-normal text-muted-foreground">
              •
            </span>
            <span>Real-Time Dashboard</span>
            <span aria-hidden="true" className="font-normal text-muted-foreground">
              •
            </span>
            <span>Complimentary GHL CRM</span>
            <div className="flex basis-full items-center justify-center gap-1.5">
              <div className="flex text-amber-500" aria-hidden="true">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <span className="font-bold">Top Rated Consulting Rev Engine™ – 4.9/5</span>
            </div>
          </div>
        </div>
        {/* ListKit-Style Interactive Showcase Window */}
        <div className="w-full max-w-[1040px]">
          <div
            ref={previewRef}
            className="hero-preview overflow-hidden rounded-3xl border border-border bg-card shadow-card"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty(
                "--pointer-x",
                `${event.clientX - rect.left}px`,
              );
              event.currentTarget.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
            }}
          >
            {/* Window Titlebar with Tab Switchers */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/50 px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="size-3 rounded-full bg-destructive/80" />
                <span className="size-3 rounded-full bg-warning/80" />
                <span className="size-3 rounded-full bg-success/80" />
                <span className="ml-2 rounded-lg border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                  Consulting Rev Engine™ / preview
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-label={playing ? "Pause animations" : "Play animations"}
                  onClick={() => {
                    setUserPicked(false);
                    setPlaying((value) => !value);
                  }}
                  className="grid size-11 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
                </button>
                <span className="flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                  <span className="size-2 rounded-full bg-success animate-pulse" /> Interactive
                  Preview
                </span>
              </div>
            </div>

            {/* Interactive Tab Controls */}
            <div className="grid grid-cols-3 border-b border-border bg-card text-center text-xs font-bold sm:text-sm">
              <button
                type="button"
                onClick={() => pickTab("scraping")}
                className={`relative flex min-w-0 flex-col items-center justify-center gap-1 border-b-2 px-1 py-3.5 sm:flex-row sm:gap-2 transition-all ${
                  activeTab === "scraping"
                    ? "border-primary bg-primary-soft/30 text-primary font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <Bot className="size-4 shrink-0 text-primary" />
                <span className="hidden sm:inline">01</span> LinkedIn Outreach
                {tabProgress("scraping")}
              </button>
              <button
                type="button"
                onClick={() => pickTab("replies")}
                className={`relative flex min-w-0 flex-col items-center justify-center gap-1 border-b-2 px-1 py-3.5 sm:flex-row sm:gap-2 transition-all ${
                  activeTab === "replies"
                    ? "border-primary bg-primary-soft/30 text-primary font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <MessageSquareText className="size-4 shrink-0 text-primary" />
                <span className="hidden sm:inline">02</span> AI Reply Agent
                {tabProgress("replies")}
              </button>
              <button
                type="button"
                onClick={() => pickTab("infra")}
                className={`relative flex min-w-0 flex-col items-center justify-center gap-1 border-b-2 px-1 py-3.5 sm:flex-row sm:gap-2 transition-all ${
                  activeTab === "infra"
                    ? "border-primary bg-primary-soft/30 text-primary font-bold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <ShieldCheck className="size-4 shrink-0 text-primary" />
                <span className="hidden sm:inline">03</span> Complimentary GHL CRM
                {tabProgress("infra")}
              </button>
            </div>

            {/* Tab 1: AI Scraping & Lead Enrichment */}
            {activeTab === "scraping" && (
              <div key={contentKey} className="min-w-0 p-4 sm:p-8 animate-in fade-in duration-300">
                <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
                  <div className="min-w-0 lg:col-span-2 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                        US Consulting Buyer Outreach
                      </span>
                      <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary font-display">
                        ICP Matched
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          name: "Alex Vance",
                          title: "Managing Partner",
                          company: "Management Consulting (US)",
                          email: "Sample consulting buyer",
                          tech: "LinkedIn • ICP Prospecting",
                          badge: "ICP Matched",
                        },
                        {
                          name: "Elena Rostova",
                          title: "Founder",
                          company: "IT / Tech Consulting (US)",
                          email: "Sample technology buyer",
                          tech: "LinkedIn • Founder Content",
                          badge: "Outreach Ready",
                        },
                        {
                          name: "David Sterling",
                          title: "Director",
                          company: "HR & Operations Consulting (US)",
                          email: "Sample operations buyer",
                          tech: "LinkedIn • Follow-Up",
                          badge: "ICP Matched",
                        },
                      ].map((lead, index) => (
                        <div
                          key={lead.email}
                          style={rowDelay(index)}
                          className="hero-row-in flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border bg-soft p-3.5 transition-all hover:border-primary/40 hover:bg-card"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <strong className="text-sm font-bold text-foreground font-display">
                                {lead.name}
                              </strong>
                              <span className="text-xs text-muted-foreground">· {lead.title}</span>
                            </div>
                            <p className="text-xs text-muted-foreground break-words">
                              {lead.company} · {lead.email}
                            </p>
                            <span className="mt-1 inline-block text-xs text-primary font-medium font-mono">
                              {lead.tech}
                            </span>
                          </div>
                          <span className="shrink-0 rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-xs font-bold text-success">
                            ✓ {lead.badge}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-border bg-soft p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                        Outreach Engine
                      </span>
                      <strong className="mt-2 block font-display text-3xl font-black text-primary">
                        <CountUp to={10} animate={animate} />+ Accounts
                      </strong>
                      <p className="mt-1 text-xs text-muted-foreground">
                        ICP prospecting and founder content for your US consulting niche.
                      </p>

                      <div className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Buyer Targeting:</span>
                          <strong className="text-foreground">US Consulting ICP</strong>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Founder Content:</span>
                          <strong className="text-foreground">Included</strong>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">GHL CRM:</span>
                          <strong className="text-success">Complimentary</strong>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-3 text-center">
                      <span className="text-xs font-bold text-primary">
                        LinkedIn Outreach + AI Replies + GHL CRM
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: AI Reply Agent */}
            {activeTab === "replies" && (
              <div key={contentKey} className="min-w-0 p-4 sm:p-8 animate-in fade-in duration-300">
                <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
                  <div className="min-w-0 lg:col-span-2 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                        Example Buyer Replies &amp; AI Classification
                      </span>
                      <span className="size-2 rounded-full bg-success animate-pulse" />
                    </div>

                    <div className="space-y-3">
                      <div
                        style={rowDelay(0)}
                        className="hero-row-in rounded-xl border border-border bg-soft p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-foreground">
                            Sample Buyer · Managing Partner
                          </span>
                          <span className="shrink-0 whitespace-nowrap rounded bg-success/20 px-2 py-0.5 text-xs font-bold text-success font-display">
                            BOOKED DEMO
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          &ldquo;We’re exploring support for our operations strategy. Let’s discuss
                          how your consulting team can help.&rdquo;
                        </p>
                        <div className="mt-2.5 rounded-lg border border-primary/20 bg-primary/5 p-2.5 text-xs leading-relaxed text-foreground">
                          <span className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
                            <Bot className="size-3.5" /> AI Reply Agent · Sample Reply
                          </span>
                          <TypedText
                            animate={animate}
                            text="Thanks for reaching out. Happy to walk you through it — here is a link to pick a time that suits you this week."
                          />
                        </div>
                        <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-primary">
                          <Check className="size-3.5" /> AI reply workflow routes qualified interest
                          to your calendar and GHL CRM.
                        </div>
                      </div>

                      <div
                        style={rowDelay(1)}
                        className="hero-row-in rounded-xl border border-border bg-soft p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold text-foreground">
                            Sample Buyer · Consulting Founder
                          </span>
                          <span className="shrink-0 whitespace-nowrap rounded bg-primary/20 px-2 py-0.5 text-xs font-bold text-primary font-display">
                            INTERESTED
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                          &ldquo;Can you share more about your consulting approach and next
                          steps?&rdquo;
                        </p>
                        <div className="mt-2.5 flex items-center gap-2 text-xs font-semibold text-primary">
                          <Bot className="size-3.5" /> AI reply workflow supports relevant responses
                          and follow-ups.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-border bg-soft p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                        Reply Workflow
                      </span>
                      <strong className="mt-2 block font-display text-3xl font-black text-primary">
                        24/7
                      </strong>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Instant classification, objection handling &amp; routing.
                      </p>

                      <div className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Intent Classification:</span>
                          <strong className="text-foreground">AI Assisted</strong>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Follow-Up:</span>
                          <strong className="text-success">Connected</strong>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Appointment Workflow:</span>
                          <strong className="text-foreground">GHL CRM</strong>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl border border-success/30 bg-success/10 p-3 text-center">
                      <span className="text-xs font-bold text-success">
                        Buyer Interest → Qualified Next Step
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Complimentary GHL CRM */}
            {activeTab === "infra" && (
              <div key={contentKey} className="min-w-0 p-4 sm:p-8 animate-in fade-in duration-300">
                <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
                  <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                        Complimentary GHL CRM · Example Pipeline
                      </span>
                      <span className="shrink-0 rounded-md border border-success/30 bg-success/10 px-2 py-0.5 text-xs font-bold text-success font-display">
                        Included Free
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {[
                        {
                          stage: "New Conversations",
                          source: "LinkedIn Outreach",
                          status: "Synced",
                        },
                        { stage: "Replies Classified", source: "AI Reply Agent", status: "Live" },
                        { stage: "Qualified Leads", source: "AI Reply Agent", status: "Routed" },
                        { stage: "Appointments", source: "Calendar", status: "Connected" },
                        { stage: "Follow-Ups", source: "Sequences", status: "Active" },
                        { stage: "Reporting", source: "Dashboard", status: "Real-Time" },
                      ].map((card, index) => (
                        <div
                          key={card.stage}
                          style={rowDelay(index)}
                          className="hero-row-in hero-preview-row min-w-0 rounded-xl border border-border bg-soft p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="min-w-0 font-mono text-xs font-semibold text-foreground">
                              {card.stage}
                            </span>
                            <span className="size-1.5 shrink-0 rounded-full bg-success animate-pulse" />
                          </div>
                          <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
                            <span>{card.source}</span>
                            <span className="shrink-0 font-bold text-success">{card.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-border bg-soft p-3.5 text-xs text-muted-foreground flex items-center gap-3">
                      <Layers className="size-5 text-primary shrink-0" />
                      <span>
                        Contacts, follow-ups and opportunities connected in one pipeline, with a
                        real-time dashboard.
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-border bg-soft p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-display">
                        Quarterly Commitment
                      </span>
                      <strong className="mt-2 block font-display text-3xl font-black text-primary">
                        <CountUp to={10} animate={animate} /> Appointments
                      </strong>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Qualified appointments per quarter, tracked in your complimentary GHL CRM.
                      </p>

                      <div className="mt-4 space-y-2 border-t border-border pt-3 text-xs">
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Pipeline Tracking:</span>
                          <strong className="text-foreground">Connected</strong>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Dashboard:</span>
                          <strong className="text-success">Real-Time</strong>
                        </div>
                        <div className="flex flex-wrap justify-between gap-x-2 gap-y-1">
                          <span className="text-muted-foreground">Optional Channels:</span>
                          <strong className="text-foreground">Email &amp; Ads</strong>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-3 text-center">
                      <span className="text-xs font-bold text-primary">
                        One CRM. No Disconnected Leads.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestmentSection() {
  return (
    <section id="investment" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-title">One Core Engine. Two Optional Top-Ups.</h2>
            <p className="mt-4 text-muted-foreground">
              Start with Consulting Rev Engine™. Add the channels your consulting firm needs.
            </p>
          </div>
        </Reveal>
        {[
          {
            label: "Consulting Rev Engine pricing",
            badge: "Core Offer · US B2B Consulting Firms",
            title: "Consulting Rev Engine™",
            description:
              "Built and deployed in 7–14 days. We run the outreach engine; you focus on consulting and closing.",
            steps: [
              {
                icon: Rocket,
                title: "7–14 Day Launch Sprint",
                text: "10+ LinkedIn accounts, ICP prospecting and founder content.",
              },
              {
                icon: Activity,
                title: "Connected Pipeline & Ongoing Ops",
                text: "AI reply agent, real-time dashboard and complimentary GHL CRM.",
              },
            ],
            prices: [
              {
                name: "One-Time Setup",
                amount: "$1,199",
                unit: "one-time",
                detail: "Consulting Rev Engine™ setup and deployment",
              },
              {
                name: "Ongoing Ops",
                amount: "$319",
                unit: "/ month",
                detail: "Outreach management and continuous optimization",
              },
            ],
            accountOptions: true,
            note: "10 qualified appointments / quarter · Ops fee paused until hit",
            benefits: [
              "10+ LinkedIn accounts & ICP prospecting",
              "AI reply agent & founder content",
              "Real-time dashboard & complimentary GHL CRM",
            ],
            cta: "Build My Consulting Engine",
          },
          {
            label: "Cold Email GTM pricing",
            badge: "Optional Top-Up #1",
            title: "Cold Email GTM",
            description:
              "Extend your consulting outreach beyond LinkedIn with managed email, AI scraping and reply agents.",
            steps: [
              {
                icon: Rocket,
                title: "14-Day Email Launch Sprint",
                text: "Campaign and sender setup, AI reply agent setup and AI scraping agent setup.",
              },
              {
                icon: Database,
                title: "Complimentary With The Email Offer",
                text: "8M+ triple-verified B2B leads and 20K ManyReach credits, plus a 50K Agency Owners list as an optional extra pool beside your consulting ICP.",
              },
            ],
            prices: [
              {
                name: "One-Time Activation",
                amount: "$650",
                unit: "one-time",
                detail: "Campaign & sender setup, AI reply agent setup, AI scraping agent setup",
              },
              {
                name: "Service Retainer",
                amount: "$347",
                unit: "/ month",
                detail: "Strategy, implementation, optimization & training",
              },
              {
                name: "Infrastructure",
                amount: "$750",
                unit: "/ month",
                detail: "Infrastructure, senders, lead scraping costs and all related tools",
              },
            ],
            accountOptions: false,
            note: "14-day launch sprint · 90-day minimum implementation commitment",
            benefits: [
              "AI scraping & reply agents",
              "8M+ B2B leads + 50K Agency Owners — complimentary",
              "20K ManyReach credits — complimentary",
            ],
            cta: "Discuss Email GTM",
          },
          {
            label: "Paid Ads Retargeting pricing",
            badge: "Optional Top-Up #2",
            title: "Paid Ads Retargeting",
            description:
              "Bring interested buyers back to your consulting offer and into the same connected pipeline.",
            steps: [
              {
                icon: Target,
                title: "Google, Meta & LinkedIn",
                text: "One core retargeting campaign per platform.",
              },
              {
                icon: Layers,
                title: "Connected To Your GHL CRM",
                text: "Lead forms flow into your complimentary CRM. No disconnected leads.",
              },
            ],
            prices: [
              {
                name: "Management",
                amount: "+$159",
                unit: "/ month",
                detail: "Retargeting campaign management",
              },
            ],
            accountOptions: false,
            note: "Plus ad spend, paid directly by you",
            benefits: [
              "Google, Meta & LinkedIn retargeting",
              "One core campaign per platform",
              "Lead forms routed to complimentary GHL CRM",
              "Connected to your consulting pipeline",
            ],
            cta: "Discuss Retargeting",
          },
        ].map((offer, index) => (
          <Reveal scale delay={150 + index * 50} key={offer.label}>
            <article
              aria-label={offer.label}
              className="mt-12 grid overflow-hidden rounded-3xl border border-border bg-card shadow-card lg:grid-cols-[1.1fr_.9fr]"
            >
              <div className="p-7 sm:p-10">
                <span className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                  {offer.badge}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground">
                  {offer.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {offer.description}
                </p>
                <div className="mt-8 space-y-4">
                  {offer.steps.map((step) => (
                    <div
                      key={step.title}
                      className="flex items-start gap-4 rounded-xl border border-border bg-soft p-4"
                    >
                      <step.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                      <div>
                        <strong className="block font-display text-sm font-bold text-foreground">
                          {step.title}
                        </strong>
                        <span className="text-xs text-muted-foreground">{step.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
                {offer.title === "Cold Email GTM" && (
                  <>
                    <p className="mt-6 text-xs text-muted-foreground">
                      Deliverability target: 99.4%. Results vary with infrastructure and campaign
                      conditions.
                    </p>
                    <a
                      href="#variable-costs"
                      className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4"
                    >
                      Explore the $150–$2,000+ scale slider →
                    </a>
                    <p className="mt-2 text-xs text-muted-foreground">
                      The slider illustrates scope, not an additional charge. Final infrastructure
                      scope is confirmed before launch.
                    </p>
                  </>
                )}
              </div>
              <div className="dark-grid flex flex-col justify-between p-7 text-primary-foreground sm:p-10">
                <div>
                  <div className="space-y-4">
                    {offer.prices.map((price, priceIndex) => (
                      <div
                        key={price.name}
                        className={
                          priceIndex < offer.prices.length - 1
                            ? "border-b border-ink-border pb-4"
                            : ""
                        }
                      >
                        <span className="text-xs font-bold uppercase text-ink-muted">
                          {price.name}
                        </span>
                        <div className="mt-1 flex flex-wrap items-baseline gap-2">
                          <strong className="font-display text-3xl font-bold text-primary sm:text-4xl">
                            {price.amount}
                          </strong>
                          <span className="text-sm font-semibold text-ink-muted">{price.unit}</span>
                        </div>
                        <p className="mt-1 text-xs text-ink-muted">{price.detail}</p>
                      </div>
                    ))}
                  </div>
                  {offer.accountOptions && (
                    <div className="mt-4 border-t border-ink-border pt-4">
                      <span className="text-xs font-bold uppercase text-ink-muted">
                        Plus One Account Option
                      </span>
                      <p className="mt-2 text-sm">
                        <strong className="font-display text-2xl font-bold text-brand-light">
                          $390/mo
                        </strong>{" "}
                        with client accounts
                      </p>
                      <p className="mt-2 text-sm">
                        <span className="text-ink-muted">OR </span>
                        <strong className="font-display text-2xl font-bold text-brand-light">
                          $999/mo
                        </strong>{" "}
                        with managed accounts
                      </p>
                      <div className="mt-4 rounded-xl border border-ink-border bg-ink/20 p-3 text-sm">
                        <p className="font-semibold text-brand-light">Monthly total</p>
                        <p className="mt-1"><strong>$709/month</strong> · client accounts</p>
                        <p className="mt-1"><strong>$1,318/month</strong> · managed accounts</p>
                        <p className="mt-2 text-xs text-ink-muted">Plus $1,199 one-time setup.</p>
                      </div>
                      <p className="mt-3 text-xs text-ink-muted">
                        Choose one account option, not both. Monthly totals include the $319 ops fee.
                      </p>
                    </div>
                  )}
                  <p className="mt-4 text-xs font-semibold text-brand-light">{offer.note}</p>
                  <div className="my-6 border-t border-ink-border" />
                  <ul className="space-y-2.5 text-xs text-ink-muted">
                    {offer.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-center gap-2">
                        <Check className="size-4 shrink-0 text-primary" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <CtaButton>{offer.cta}</CtaButton>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        <div className="mt-14">
          <Reveal>
            <div className="text-center">
              <h3 className="font-display text-2xl font-bold">Everything Has A Clear Role.</h3>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((outcome, idx) => (
              <Reveal key={outcome} delay={40 * (idx + 1)}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-soft p-4">
                  <CircleCheck className="size-4 shrink-0 text-success" />
                  <span className="font-display text-xs font-bold">{outcome}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SmallCta({ children = "Book a Strategy Call" }: { children?: ReactNode }) {
  return (
    <Button
      asChild
      className="h-10 rounded-full px-5 text-sm font-semibold shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
    >
      <a href={BOOKING_URL} target="_blank" rel="noreferrer">{children}</a>
    </Button>
  );
}

function CenterHead({ title, text }: { title: string; text?: string }) {
  return (
    <Reveal>
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="section-title">{title}</h2>
        {text && (
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {text}
          </p>
        )}
      </div>
    </Reveal>
  );
}

function SplitHead({ title, text, cta }: { title: string; text: string; cta?: string }) {
  return (
    <Reveal>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,.6fr)] lg:gap-16">
        <h2 className="section-title">{title}</h2>
        <div className="lg:pt-2">
          <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          {cta && (
            <div className="mt-5">
              <SmallCta>{cta}</SmallCta>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const proofStats = [
  { value: "300+", label: "Brands Served" },
  { value: "18+", label: "Industries" },
  { value: "2020", label: "Running Since" },
];

const proofCases = [
  {
    channel: "LinkedIn + Email",
    client: "Event Horizon Dynamics",
    about: "Outreach & fundraising firm · Dublin, Ohio",
    metrics: [
      ["100K", "Clicks"],
      ["3.0%", "CTR"],
      ["19K", "Conversions"],
    ],
    result: "Client retention improved and conversations became more frequent and personal.",
  },
  {
    channel: "Cold Email",
    client: "Crystal Clear Cleaning",
    about: "Family-owned cleaning company · Savannah, Georgia",
    metrics: [
      ["8K", "People Targeted"],
      ["2K", "Connections"],
      ["500+", "Leads"],
    ],
    result: "A steady increase in qualified leads and direct inquiries from property managers and business owners.",
  },
  {
    channel: "LinkedIn + Email",
    client: "Turtlemint",
    about: "Insurtech platform",
    metrics: [
      ["82%", "Open Rate"],
      ["18%", "CTR"],
      ["4.7%", "Conversion"],
    ],
    result: "Cost per acquisition reduced within a few months, with qualified leads from personalised follow-ups.",
  },
  {
    channel: "LinkedIn Ads",
    client: "Kotak Mutual Funds",
    about: "Investment management firm",
    metrics: [
      ["200K", "Clicks"],
      ["4.0%", "CTR"],
      ["14K", "Conversions"],
    ],
    result: "Clicks up 321% and impressions up 314% with high-intent professionals and investors.",
  },
  {
    channel: "LinkedIn Ads",
    client: "BancoAgrícola",
    about: "Financial institution",
    metrics: [
      ["101K", "Clicks"],
      ["5%", "CTR"],
      ["10K", "Conversions"],
    ],
    result: "More profile visits, higher engagement and deeper connections with potential and existing clients.",
  },
  {
    channel: "Paid Ads",
    client: "The Wine Factor",
    about: "Wine merchant · London",
    metrics: [
      ["2.0M", "Reach"],
      ["11K", "Clicks"],
      ["1.0%", "CTR"],
    ],
    result: "Repeat orders increased and customer acquisition picked up.",
  },
] as const;

function ProofSection() {
  return (
    <section id="proof" className="section-space bg-soft">
      <div className="page-container max-w-[1120px]">
        <CenterHead
          title="Real Campaigns. Real Numbers."
          text="Results from Brnd Guru client campaigns on the same channels your engine runs on: LinkedIn, email and paid ads."
        />
        <Reveal delay={80}>
          <dl className="mx-auto mt-10 grid max-w-[720px] grid-cols-3 gap-3">
            {proofStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card px-3 py-5 text-center"
              >
                <dd className="font-display text-3xl font-bold text-primary md:text-4xl">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs font-semibold text-muted-foreground md:text-sm">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {proofCases.map((item, idx) => (
            <Reveal key={item.client} delay={idx * 60}>
              <article
                data-testid="proof-case"
                className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg"
              >
                <span className="self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  {item.channel}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{item.client}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.about}</p>
                <dl className="mt-5 grid grid-cols-3 gap-2 border-y border-border py-4">
                  {item.metrics.map(([value, label]) => (
                    <div key={label} className="min-w-0">
                      <dd className="font-display text-xl font-bold md:text-2xl">{value}</dd>
                      <dt className="mt-0.5 text-xs leading-tight text-muted-foreground">
                        {label}
                      </dt>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.result}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">
          Figures come from individual client campaigns across different industries. Your results
          depend on your offer, market and response speed.
        </p>
        <div className="mt-6 flex justify-center">
          <SmallCta />
        </div>
      </div>
    </section>
  );
}

function ConsultingFitSection() {
  const [active, setActive] = useState(0);
  const profiles = [
    {
      title: "Management & Operations",
      role: "Founders & Managing Partners",
      text: "Turn strategic expertise into targeted conversations with the right US decision-makers.",
    },
    {
      title: "IT / Tech & GTM",
      role: "Founders & Directors",
      text: "Position your specialist offer and build a repeatable outreach-to-appointment workflow.",
    },
    {
      title: "HR & People Consulting",
      role: "Managing Partners & Directors",
      text: "Reach relevant business buyers with clear messaging and connected follow-ups.",
    },
  ];
  const current = profiles[active] ?? profiles[0]!;
  return (
    <section id="fit" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <CenterHead
          title="US Consulting Firms. Clear Buyer Fit."
          text="A defined consulting offer. The capacity to take sales calls. A team ready to grow beyond referrals."
        />
        <Reveal delay={100}>
          <div
            className="mt-10 flex flex-wrap justify-center gap-3"
            role="group"
            aria-label="Consulting type"
          >
            {profiles.map((profile, idx) => (
              <button
                key={profile.title}
                type="button"
                aria-pressed={idx === active}
                onClick={() => setActive(idx)}
                className={`rounded-full border px-5 py-2.5 font-display text-sm font-semibold transition-colors ${
                  idx === active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {profile.title}
              </button>
            ))}
          </div>
          <div
            key={current.title}
            className="hero-tab-content mt-6 rounded-2xl border border-border bg-soft px-6 py-10 text-center"
          >
            <BriefcaseBusiness className="mx-auto size-7 text-primary" />
            <h3 className="mt-4 font-display text-lg font-bold">{current.title}</h3>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {current.text}
            </p>
            <p className="mt-4 text-xs font-semibold text-primary">{current.role}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function VariableCostsSection() {
  const [tierIndex, setTierIndex] = useState(2);
  const currentTier = volumeTiers[tierIndex]!;
  const tiles = [
    { label: "Dedicated Inboxes", value: String(currentTier.inboxes), note: "Warmed & Rotated" },
    { label: "Verified Prospects", value: currentTier.leads, note: "Illustrative Lead Capacity" },
    { label: "Scale Cost Example", value: currentTier.estInfra, note: "Example · / month" },
    { label: "Management", value: "100%", note: "Fully Done For You" },
  ];

  return (
    <section id="variable-costs" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <CenterHead
          title="Email Reach That Scales With You."
          text="Cold Email GTM · Optional Top-Up. Move the slider to see how email infrastructure requirements change with volume."
        />

        <Reveal scale delay={150}>
          <div className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2">
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-base font-bold">Your Email Scope</h3>
              <div className="mt-5 flex items-center justify-between gap-4">
                <span className="text-sm text-muted-foreground">
                  Cold Email Monthly Outreach Scale
                </span>
                <span className="tabular-nums font-display text-base font-bold text-foreground">
                  {currentTier.volume}{" "}
                  <span className="text-xs font-normal text-muted-foreground">emails/mo</span>
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="4"
                step="1"
                value={tierIndex}
                onChange={(e) => setTierIndex(Number(e.target.value))}
                style={{ touchAction: "pan-y" }}
                className="range-input mt-4 min-h-11"
                aria-label="Monthly outreach scale slider"
              />

              <div className="mt-3 grid grid-cols-5 gap-1 font-display text-xs font-medium text-muted-foreground">
                {volumeTiers.map((t, idx) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setTierIndex(idx)}
                    aria-pressed={idx === tierIndex}
                    className={`min-h-11 cursor-pointer rounded-lg transition-colors ${idx === tierIndex ? "font-bold text-primary" : "hover:text-foreground"}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-primary sm:text-3xl">
                  $150 – $2,000+
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  Variable email infrastructure / month
                </span>
              </div>

              <div className="mt-5 rounded-xl bg-soft p-4 text-xs leading-relaxed text-muted-foreground">
                Email pricing:{" "}
                <strong className="text-foreground">
                  $650 activation + $347/month retainer + $750/month infrastructure.
                </strong>{" "}
                The $750/month is the offer’s starting quote, not a price for the selected slider volume. Included sending volume is agreed before launch. If your scope needs a revised infrastructure quote, it replaces $750 — it is never added on top.
              </div>
            </div>

            <div className="border-t border-border bg-soft p-6 sm:p-8 lg:border-l lg:border-t-0">
              <h3 className="font-display text-base font-bold">Scale Examples — Not Your Quote</h3>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {tiles.map((tile) => (
                  <div key={tile.label} className="rounded-xl border border-border bg-card p-4">
                    <p className="text-xs text-muted-foreground">{tile.label}</p>
                    <strong className="mt-1 block font-display text-xl font-bold tabular-nums text-foreground sm:text-2xl">
                      {tile.value}
                    </strong>
                    <span className="text-xs text-muted-foreground">{tile.note}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                <span className="text-sm text-muted-foreground">Email offer infrastructure</span>
                <strong className="font-display text-2xl font-bold text-foreground">
                  $750<span className="text-sm font-semibold text-muted-foreground"> / month</span>
                </strong>
              </div>
              <Button
                asChild
                className="mt-6 h-11 w-full rounded-full text-sm font-semibold shadow-soft"
              >
                <a href={BOOKING_URL} target="_blank" rel="noreferrer">Discuss Email GTM</a>
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-14">
          <Reveal>
            <h3 className="text-center font-display text-xl font-bold">
              What Shapes Your Email Infrastructure Cost?
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-center text-xs leading-relaxed text-muted-foreground">
              Domains, inboxes, data and usage depend on your email scope. Infrastructure is
              client-funded; we agree the costs before launch.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {variableFactors.map((factor, idx) => (
              <Reveal key={factor.name} delay={40 * (idx + 1)}>
                <div className="h-full rounded-xl border border-border bg-soft p-5">
                  <div className="flex items-center gap-2">
                    <CircleCheck className="size-4 shrink-0 text-primary" />
                    <strong className="font-display text-sm font-bold">{factor.name}</strong>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {factor.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EcosystemSection() {
  return (
    <section id="ecosystem" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <SplitHead
          title="One Engine. From Outreach To Appointments."
          text="Consulting Rev Engine™ connects your US buyer targeting, LinkedIn outreach, AI replies and complimentary CRM."
          cta="Book a Strategy Call"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystemSteps.map((step, idx) => (
            <Reveal key={step.number} delay={80 * (idx + 1)}>
              <article className="h-full rounded-2xl border border-border bg-soft p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <span className="font-display text-3xl font-bold text-primary">{step.number}</span>
                <h3 className="mt-3 font-display text-base font-bold">{step.title}</h3>
                <p className="text-xs font-semibold text-primary">{step.subtitle}</p>
                <ul className="mt-4 space-y-2">
                  {step.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-muted-foreground"
                    >
                      <Check className="size-3.5 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={200}>
          <p className="mt-6 text-center text-xs text-muted-foreground">
            10 qualified appointments per quarter. Ops fee paused until hit.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const oldWayRows = [
  "Relying on referrals without a repeatable outbound pipeline",
  "Partners spend selling time coordinating disconnected tools",
  "Generic messages fail to communicate your consulting expertise",
  "Interested buyers wait while replies and follow-ups fall behind",
  "Multiple channels create fragmented reporting and ownership",
];

const newWayRows = [
  "Consulting Rev Engine™ deployed in 7–14 days",
  "10+ LinkedIn accounts, ICP prospecting and founder content",
  "AI replies and calendar routing support qualified conversations",
  "Complimentary GHL CRM and real-time pipeline visibility",
  "Optional email and retargeting connect to the same pipeline",
];

function OldWaySection() {
  return (
    <section id="compare" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <CenterHead title="Scattered Effort vs. A Consulting Rev Engine" />
        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
            <p className="bg-soft px-5 py-4 text-center font-display text-base font-bold">
              Old Way: Tools Without An Operator
            </p>
            {oldWayRows.map((row) => (
              <div
                key={row}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border px-5 py-4 text-sm text-muted-foreground sm:px-8"
              >
                <span className="min-w-0">{row}</span>
                <X className="size-4 shrink-0 text-destructive" aria-label="Not covered" />
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-8 overflow-hidden rounded-2xl border border-primary bg-card">
            <p className="bg-primary px-5 py-4 text-center font-display text-base font-bold text-primary-foreground">
              The Consulting Rev Engine Way: One Partner. One Consulting Pipeline.
            </p>
            {newWayRows.map((row) => (
              <div
                key={row}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border px-5 py-4 text-sm text-foreground sm:px-8"
              >
                <span className="min-w-0">{row}</span>
                <span className="shrink-0 rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                  Included
                </span>
              </div>
            ))}
            <div className="flex flex-col items-start justify-between gap-4 border-t border-border bg-primary-soft px-5 py-5 sm:flex-row sm:items-center sm:px-8">
              <strong className="font-display text-base font-bold text-primary">
                Consulting Rev Engine™, one connected pipeline
              </strong>
              <SmallCta />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const techIntegrations = [
  {
    title: "Consulting Rev Engine™",
    category: "Core",
    description: "Your primary consulting acquisition engine.",
    points: [
      "Deployed in 7–14 days",
      "10+ LinkedIn accounts & ICP prospecting",
      "AI reply agent & founder content",
      "Real-time dashboard & complimentary GHL CRM",
    ],
    tools: [
      { name: "LinkedIn Outreach", role: "10+ Accounts & ICP Prospecting", badge: "Core" },
      { name: "Founder Content", role: "Consulting Authority", badge: "Core" },
      { name: "AI Reply Agent", role: "Intent & Calendar Routing", badge: "Core" },
      { name: "GHL CRM", role: "Pipeline & Real-Time Dashboard", badge: "Complimentary" },
    ],
  },
  {
    title: "Cold Email GTM",
    category: "Optional Top-Up #1",
    description: "Extend reach with email and complimentary assets.",
    points: [
      "14-day email launch sprint",
      "AI scraping & reply agents",
      "8M+ B2B leads + 50K Agency Owners — complimentary",
      "20K ManyReach credits — complimentary",
    ],
    tools: [
      { name: "AI Scraping & Reply Agents", role: "Research & Reply Workflows", badge: "Email" },
      { name: "Multi-Inbox Sending", role: "Warmup & Deliverability Management", badge: "Email" },
      {
        name: "8M+ Leads & 50K Agency Owners",
        role: "Supplementary Lead Assets",
        badge: "Complimentary",
      },
      { name: "ManyReach", role: "20K Email Credits", badge: "Complimentary" },
    ],
  },
  {
    title: "Paid Ads Retargeting",
    category: "Optional Top-Up #2",
    description: "Re-engage warm buyers in the same pipeline.",
    points: [
      "Google, Meta & LinkedIn retargeting",
      "One core campaign per platform",
      "Lead forms routed to complimentary GHL CRM",
      "Ad spend paid directly by you",
    ],
    tools: [
      { name: "Google", role: "Retargeting Campaign", badge: "Optional" },
      { name: "Meta", role: "Retargeting Campaign", badge: "Optional" },
      { name: "LinkedIn", role: "Retargeting Campaign", badge: "Optional" },
      { name: "GHL Lead-Form Routing", role: "One Core Campaign Per Platform", badge: "Connected" },
    ],
  },
];

function TechStackSection() {
  return (
    <section id="channels" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <SplitHead
          title="Your Channels. Connected To One CRM."
          text="Core LinkedIn outreach, optional email and optional retargeting — all connected to your complimentary GHL CRM."
          cta="Book a Strategy Call"
        />
        <div className="mt-14 space-y-16 lg:space-y-20">
          {techIntegrations.map((group, idx) => (
            <Reveal key={group.title}>
              <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <span
                    aria-hidden="true"
                    className="block font-display text-6xl font-bold leading-none text-foreground/10"
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold">{group.title}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-primary">
                    {group.category}
                  </p>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>
                  <div className="mt-5">
                    <CheckList items={group.points} />
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-soft p-4 sm:p-6">
                  <div className="space-y-3">
                    {group.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-card p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40"
                      >
                        <div className="min-w-0">
                          <strong className="block font-display text-sm font-bold">
                            {tool.name}
                          </strong>
                          <span className="text-xs text-muted-foreground">{tool.role}</span>
                        </div>
                        <span className="shrink-0 rounded-full border border-primary/20 bg-primary-soft px-2.5 py-0.5 font-display text-xs font-semibold text-primary">
                          {tool.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function IncludedSection() {
  return (
    <section id="included" className="section-space bg-background">
      <div className="page-container grid max-w-[1040px] gap-10 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-36">
            <h2 className="section-title">Everything Inside Your Engine.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Start with Consulting Rev Engine™. Add email reach or paid retargeting when you need
              it — without rebuilding your pipeline.
            </p>
            <div className="mt-6">
              <SmallCta />
            </div>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {inclusions.map((item, idx) => (
            <Reveal key={item.title} delay={40 * (idx + 1)}>
              <article className="h-full rounded-2xl border border-border bg-soft p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40">
                <div className="flex items-center justify-between gap-3">
                  <item.icon className="size-5 text-primary" />
                  <span className="rounded-full border border-primary/20 bg-primary-soft px-2.5 py-0.5 font-display text-xs font-semibold text-primary">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoadmapSection() {
  return (
    <section id="roadmap" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="section-title">Deploy In 7–14 Days. Improve Every Quarter.</h2>
            <p className="mt-4 text-muted-foreground">
              Start with a focused deployment. Then refine targeting, messaging and appointments
              with ongoing support.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-4">
          {roadmap.map((item, idx) => (
            <Reveal key={item.stage} delay={100 * (idx + 1)}>
              <div className="flex flex-col gap-6 rounded-2xl border border-border bg-soft p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4 lg:w-1/4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft font-display text-sm font-bold text-primary">
                    {item.stage}
                  </span>
                  <div>
                    <span className="font-display text-xs font-bold text-primary">
                      {item.period}
                    </span>
                    <h3 className="font-display text-base font-bold text-foreground">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <div className="lg:w-2/5">
                  <p className="text-xs font-semibold text-foreground">{item.focus}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3 lg:w-1/4">
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground font-display">
                      Phase Deliverable
                    </span>
                    <strong className="text-xs font-bold text-primary font-display">
                      {item.deliverable}
                    </strong>
                  </div>
                  <BadgeCheck className="size-5 text-primary" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const builtFor = [
  "US B2B consulting firms in Management, IT/Tech, GTM, HR and Operations",
  "Founders, managing partners and directors",
  "Firms with a clear consulting offer",
  "Teams that can take qualified sales calls",
  "Firms ready to grow beyond referrals",
];

const notFor = [
  "Coaches, B2C businesses or firms outside B2B consulting",
  "Firms not selling to US buyers",
  "Firms still defining their consulting offer",
  "Teams with no one available to take sales calls",
  "Anyone expecting guaranteed closed revenue",
];

function BuiltForSection() {
  return (
    <section id="built-for" className="section-space bg-background">
      <div className="page-container max-w-[1040px]">
        <CenterHead title="Built For US Consulting Firms Ready To Grow Beyond Referrals." />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal delay={100}>
            <article className="h-full rounded-2xl border border-primary/40 bg-card p-7 sm:p-8">
              <h3 className="font-display text-lg font-bold">This is for…</h3>
              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                {builtFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <BadgeCheck className="size-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={200}>
            <article className="h-full rounded-2xl border border-border bg-card p-7 sm:p-8">
              <h3 className="font-display text-lg font-bold">Not a fit if…</h3>
              <ul className="mt-6 space-y-4 text-sm text-muted-foreground">
                {notFor.map((item) => (
                  <li key={item} className="flex gap-3">
                    <X className="size-5 shrink-0 text-muted-foreground" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={300} className="lg:col-span-2">
            <article className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-border bg-soft p-7 text-center shadow-soft sm:p-8 lg:flex-row lg:text-left">
              <div>
                <h3 className="font-display text-lg font-bold leading-snug">
                  Not sure if Consulting Rev Engine™ is right for you?
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Book a 30-minute strategy call · No obligation
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-center gap-3 sm:flex-row">
                <SmallCta />
                <Link
                  to="/deck"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4"
                >
                  View the sales deck
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function EnginePillarsSection() {
  return (
    <section id="engine" className="section-space bg-soft">
      <div className="page-container grid max-w-[1040px] items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:gap-16">
        <Reveal>
          <div>
            <h2 className="section-title">Built For Consulting. Run For Growth.</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Your expertise deserves more than referrals and random outreach. We connect the work
              that turns buyer interest into sales conversations.
            </p>
            <ul className="mt-7 space-y-3.5 text-sm">
              {enginePillars.map((pillar) => (
                <li key={pillar.number} className="flex gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span className="text-muted-foreground">
                    <strong className="font-semibold text-foreground">{pillar.title}.</strong>{" "}
                    {pillar.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <article
            id="commitment"
            className="rounded-2xl border border-border bg-card p-7 text-center shadow-soft sm:p-10"
          >
            <ShieldCheck className="mx-auto size-10 text-primary" />
            <h3 className="mt-5 font-display text-xl font-bold">
              10 Qualified Appointments Per Quarter
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Our Consulting Rev Engine™ commitment: if we haven’t hit the agreed 10 qualified
              appointments, the ops fee is paused until we do. Monthly tool and account fees
              continue. We agree qualification criteria before launch. This applies to the core
              offer, not a promise of closed revenue.
            </p>
            <Button
              asChild
              className="mt-7 h-11 w-full rounded-full text-sm font-semibold shadow-soft"
            >
              <a href={BOOKING_URL} target="_blank" rel="noreferrer">Book a Strategy Call</a>
            </Button>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="section-space bg-background">
      <div className="page-container grid max-w-[1040px] gap-10 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <Reveal>
          <div>
            <h2 className="section-title">Everything You Need To Know</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Core offer, optional top-ups, pricing and commitment — explained clearly.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-border bg-soft px-5 py-4 transition-colors open:bg-card hover:border-primary/40"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-semibold">
                  <span>{item.question}</span>
                  <ChevronDown className="size-4 shrink-0 text-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="pt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  const previewRows = techIntegrations[0]?.tools ?? [];
  return (
    <section id="strategy-call" className="bg-background pb-20 pt-4 md:pb-28">
      <div className="page-container max-w-[1040px]">
        <Reveal scale>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-soft p-8 sm:p-12 lg:min-h-[440px]">
            <div className="relative z-10 max-w-xl">
              <p className="font-display text-xs font-bold uppercase tracking-widest text-primary">
                Stop Chasing. Start Closing.
              </p>
              <h2 className="section-title mt-4">Let’s Build Your Consulting Pipeline.</h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
                Map your US consulting ICP with Shivanshu Kumar, PM Consultant at Brnd Guru (UK). Add email or
                retargeting only when it makes sense.
              </p>
              <div className="mt-7 flex flex-col items-start gap-3">
                <CtaButton href={BOOKING_URL}>
                  Book Your Strategy Call
                </CtaButton>
                <Link
                  to="/deck"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Not ready to talk? View the sales deck
                </Link>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Check className="size-3.5 text-primary" /> 30 Min Strategy Call
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="size-3.5 text-primary" /> No Obligation
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check className="size-3.5 text-primary" /> 5 Firms Onboarded Per Month
                  </span>
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-24 hidden w-[560px] -rotate-6 rounded-2xl border border-border bg-card p-5 shadow-card lg:block"
            >
              <p className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Consulting Rev Engine™ · Pipeline
              </p>
              <div className="mt-4 space-y-2.5">
                {previewRows.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border bg-soft p-3"
                  >
                    <div>
                      <strong className="block font-display text-sm font-bold">{tool.name}</strong>
                      <span className="text-xs text-muted-foreground">{tool.role}</span>
                    </div>
                    <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {tool.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const columns = [
    {
      title: "Navigation",
      links: [
        ["How It Works", "#ecosystem"],
        ["90-Day Plan", "#roadmap"],
        ["FAQ", "#faq"],
      ],
    },
    {
      title: "Offers",
      links: [
        ["Pricing", "#investment"],
        ["Email Scale", "#variable-costs"],
        ["Commitment", "#commitment"],
      ],
    },
  ] as const;
  return (
    <footer className="bg-background pb-10">
      <div className="page-container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 text-sm text-muted-foreground">
              Brnd Guru (UK) · Serving US B2B consulting firms
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              US business hours: 9am–5pm ET, Monday to Friday
            </p>
            <a
              href="mailto:admin@brndguru.com"
              className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-primary hover:underline"
            >
              admin@brndguru.com
            </a>
            <a
              href="https://www.linkedin.com/company/brndguru"
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              <Linkedin className="size-4" />
              linkedin.com/company/brndguru
            </a>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3 className="font-display text-base font-bold">{column.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="inline-flex min-h-11 items-center hover:text-primary">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Resources">
            <h3 className="font-display text-base font-bold">Resources</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/deck" className="inline-flex min-h-11 items-center hover:text-primary">
                  Sales Deck
                </Link>
              </li>
              <li>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary"
                >
                  Book a call <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            © 2026 Brnd Guru. All product trademarks, names, logos, and brands are property of
            their respective owners.
          </p>
          <nav aria-label="Legal" className="flex gap-6">
            <Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="inline-flex min-h-11 items-center hover:text-primary">
              Terms
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function MobileBookingBar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const closing = document.getElementById("strategy-call");
      const nearClosing = closing ? closing.getBoundingClientRect().top < window.innerHeight : false;
      setVisible(window.scrollY > 700 && !nearClosing);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      data-testid="mobile-booking-bar"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl transition-transform duration-300 md:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
    >
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noreferrer"
        tabIndex={visible ? 0 : -1}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground shadow-soft"
      >
        Book a Strategy Call <ArrowRight className="size-4" />
      </a>
    </div>
  );
}

function HomePage() {
  const hydrated = useHydrated();
  return (
    <main data-testid={hydrated ? "landing-page-ready" : undefined} className="landing-page min-h-screen overflow-x-clip">
      <ScrollProgress />
      <Header />
      <Hero />
      <ProofSection />
      <InvestmentSection />
      <ConsultingFitSection />
      <VariableCostsSection />
      <EcosystemSection />
      <OldWaySection />
      <TechStackSection />
      <IncludedSection />
      <RoadmapSection />
      <BuiltForSection />
      <EnginePillarsSection />
      <FaqSection />
      <FinalCta />
      <Footer />
      <MobileBookingBar />
    </main>
  );
}
