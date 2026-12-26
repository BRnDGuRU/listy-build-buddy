import { createFileRoute } from "@tanstack/react-router";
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
  Mail,
  Menu,
  MessageSquareText,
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
import brndGuruLogo from "@/assets/brndguru-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Consulting Rev Engine™ for US Consulting Firms | BrndGuru" },
      {
        name: "description",
        content:
          "Deploy your Consulting Rev Engine™ in 7–14 days. LinkedIn outreach, AI replies and complimentary GHL CRM, with optional Cold Email GTM and Paid Ads Retargeting for US B2B consulting firms.",
      },
      {
        property: "og:title",
        content: "Consulting Rev Engine™ for US Consulting Firms | BrndGuru",
      },
      {
        property: "og:description",
        content:
          "One consulting pipeline. Three connected offers. Consulting Rev Engine™, Cold Email GTM and Paid Ads Retargeting by BrndGuru.",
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

const variableFactors = [
  {
    name: "Outreach Volume",
    desc: "Scale from 5k to 100k+ emails per month based on target goals",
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
      "$1,199 one-time setup + $319/month ops. Account costs are separate: choose $390/month with client accounts or $999/month with managed accounts. Choose one account option, not both.",
  },
  {
    question: "What is the appointment commitment?",
    answer:
      "10 qualified appointments per quarter for Consulting Rev Engine™. If the commitment is not met, the ops fee is paused until it is hit. Qualification criteria are agreed before launch; this is not a guarantee of closed revenue.",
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
      "The $750/month infrastructure line covers senders, lead scraping and related tools at the quoted scope. The $150–$2,000+ slider illustrates variable infrastructure requirements as email volume changes; it is not an extra fee to add on top. We confirm your actual scope and costs before launch.",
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
  href = "#strategy-call",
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
            AI GTM
          </span>
        </p>
        <p
          className={`hidden truncate text-[9px] tracking-wide ${inverse ? "text-ink-muted" : "text-muted-foreground"} sm:block`}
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
        href="#strategy-call"
        className="block w-full bg-primary px-4 py-2 text-center text-[12px] font-semibold leading-snug tracking-[-0.2px] text-primary-foreground transition-colors hover:bg-primary/90 sm:text-[13px]"
      >
        <span aria-hidden="true" className="mr-1.5">
          🚀
        </span>
        <strong>For US B2B Consulting Firms</strong> • Consulting Rev Engine™ in{" "}
        <strong>7–14 days</strong> • 10 qualified appointments / quarter →
      </a>

      <header className="border-b border-border/80 bg-background/90 backdrop-blur-xl transition-all duration-300">
        <div className="page-container flex h-[66px] items-center justify-between gap-6 py-2">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            <a
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              href="#ecosystem"
            >
              Ecosystem
            </a>
            <a
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              href="#included"
            >
              What’s Included
            </a>
            <a
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              href="#roadmap"
            >
              90-Day Plan
            </a>
            <a
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              href="#variable-costs"
            >
              Infrastructure
            </a>
            <a
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              href="#investment"
            >
              Investment
            </a>
            <a
              className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
              href="#faq"
            >
              FAQ
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <Button
              asChild
              size="sm"
              className="hidden rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-soft transition-transform duration-200 hover:scale-[1.03] sm:inline-flex sm:text-sm"
            >
              <a href="#strategy-call">Book a Strategy Call →</a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-9 rounded-lg border-border bg-card text-foreground hover:bg-muted hover:text-foreground lg:hidden"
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
                ["Ecosystem", "#ecosystem"],
                ["What’s Included", "#included"],
                ["90-Day Plan", "#roadmap"],
                ["Infrastructure", "#variable-costs"],
                ["Investment", "#investment"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  className="text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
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
                  <a href="#strategy-call" onClick={() => setOpen(false)}>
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

function Hero() {
  const [activeTab, setActiveTab] = useState<"outreach" | "replies" | "crm">("outreach");
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="hero-consulting relative overflow-hidden px-5 pb-16 pt-12 text-foreground sm:px-8 md:py-20"
    >
      <div className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center gap-10 sm:gap-12">
        <div className="flex w-full flex-col items-center gap-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-center text-[13px] font-semibold text-primary sm:text-sm">
              <Sparkles className="size-3.5 shrink-0" /> Built For US B2B Consulting Firms
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h1
              id="hero-heading"
              className="font-hero text-balance text-center text-[34px] font-bold leading-[1.04] tracking-[-0.05em] text-foreground sm:text-[52px] md:text-[72px]"
            >
              Deploy Your <span className="hero-keyword text-primary">Consulting Rev Engine™</span>{" "}
              In 7–14 Days.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="max-w-3xl text-center text-base font-medium leading-snug tracking-tight text-muted-foreground sm:text-xl md:text-2xl">
              LinkedIn outreach. AI replies. Complimentary GHL CRM.
              <br className="hidden sm:block" /> One partner builds and runs your pipeline — so you
              can focus on closing.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="flex flex-col items-center gap-4">
              <div className="flex flex-wrap justify-center gap-3">
                <CtaButton>Book a Strategy Call</CtaButton>
                <a href="#investment" className="button-secondary rounded-full">
                  Explore The Three Offers
                </a>
              </div>
              <p className="text-center text-sm text-muted-foreground">
                For founders, managing partners and directors in Management, IT/Tech, GTM, HR &amp;
                Ops.
              </p>
              <a
                href="#commitment"
                className="hero-commitment rounded-2xl border border-success/40 bg-success/10 px-6 py-4 text-center"
              >
                <strong className="block font-display text-base font-bold text-foreground sm:text-lg">
                  10 Qualified Appointments Per Quarter
                </strong>
                <span className="mt-1 block text-xs text-muted-foreground sm:text-sm">
                  Our ops fee is paused until the commitment is hit.
                </span>
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={300}>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs font-semibold text-foreground sm:text-sm">
            <span>10+ LinkedIn Accounts</span>
            <span aria-hidden="true" className="text-muted-foreground">
              •
            </span>
            <span>AI Reply Agent</span>
            <span aria-hidden="true" className="text-muted-foreground">
              •
            </span>
            <span>Founder Content</span>
            <span aria-hidden="true" className="text-muted-foreground">
              •
            </span>
            <span>Complimentary GHL CRM</span>
          </div>
        </Reveal>
        <Reveal scale delay={350} className="w-full">
          <div
            className="hero-preview overflow-hidden rounded-3xl border border-border bg-card shadow-card"
            onPointerMove={(event) => {
              if (event.pointerType !== "mouse") return;
              const bounds = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty(
                "--pointer-x",
                `${event.clientX - bounds.left}px`,
              );
              event.currentTarget.style.setProperty(
                "--pointer-y",
                `${event.clientY - bounds.top}px`,
              );
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/50 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-destructive/80" />
                <span className="size-3 rounded-full bg-warning/80" />
                <span className="size-3 rounded-full bg-success/80" />
                <span className="ml-2 text-[11px] text-muted-foreground">
                  Consulting Rev Engine™
                </span>
              </div>
              <span className="rounded-full border border-primary/20 bg-primary-soft px-3 py-1 text-xs font-semibold text-primary">
                Illustrative Preview
              </span>
            </div>
            <div
              role="tablist"
              aria-label="Consulting engine preview"
              onKeyDown={(event) => {
                const ids = ["outreach", "replies", "crm"] as const;
                const index = ids.indexOf(activeTab);
                const next =
                  event.key === "ArrowRight"
                    ? ids[(index + 1) % ids.length]
                    : event.key === "ArrowLeft"
                      ? ids[(index + ids.length - 1) % ids.length]
                      : event.key === "Home"
                        ? ids[0]
                        : event.key === "End"
                          ? ids[2]
                          : undefined;
                if (!next) return;
                event.preventDefault();
                setActiveTab(next);
                event.currentTarget.querySelector<HTMLButtonElement>(`#tab-${next}`)?.focus();
              }}
              className="grid grid-cols-3 border-b border-border text-center text-[11px] font-bold sm:text-sm"
            >
              {(
                [
                  { id: "outreach", label: "LinkedIn Outreach", icon: Users },
                  { id: "replies", label: "AI Reply Agent", icon: MessageSquareText },
                  { id: "crm", label: "Complimentary GHL CRM", icon: Layers },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  type="button"
                  role="tab"
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  aria-selected={activeTab === tab.id}
                  aria-controls="engine-preview-panel"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex min-h-16 items-center justify-center gap-2 border-b-2 px-2 py-3.5 transition-colors ${activeTab === tab.id ? "border-primary bg-primary-soft/30 text-primary" : "border-transparent text-muted-foreground hover:bg-soft hover:text-foreground"}`}
                >
                  <tab.icon className="hidden size-4 shrink-0 sm:block" />
                  {tab.label}
                </button>
              ))}
            </div>
            <div
              id="engine-preview-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeTab}`}
              className="relative p-5 sm:p-8"
              key={activeTab}
            >
              {activeTab === "outreach" && (
                <div className="hero-tab-content grid gap-6 lg:grid-cols-3">
                  <div className="space-y-3 lg:col-span-2">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Your Consulting Buyer Pipeline
                    </p>
                    {[
                      {
                        role: "Managing Partner",
                        firm: "Management Consulting",
                        stage: "ICP Matched",
                      },
                      { role: "Founder", firm: "IT / Tech Consulting", stage: "Outreach Ready" },
                      {
                        role: "Director",
                        firm: "HR & Operations Consulting",
                        stage: "Follow-Up Queued",
                      },
                    ].map((lead) => (
                      <div
                        key={lead.role}
                        className="hero-preview-row flex items-center justify-between gap-3 rounded-xl border border-border bg-soft p-4"
                      >
                        <div className="min-w-0">
                          <strong className="block text-sm">{lead.role}</strong>
                          <span className="text-xs text-muted-foreground">{lead.firm} · US</span>
                        </div>
                        <span className="shrink-0 rounded-full bg-primary-soft px-2 py-1 text-[10px] font-bold text-primary">
                          {lead.stage}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl border border-primary/20 bg-primary-soft/30 p-6">
                    <Users className="size-6 text-primary" />
                    <strong className="mt-4 block font-display text-3xl text-primary">10+</strong>
                    <p className="mt-1 text-sm font-semibold">LinkedIn Accounts</p>
                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      ICP prospecting, personalized outreach and founder content. Built around your
                      consulting expertise.
                    </p>
                  </div>
                </div>
              )}
              {activeTab === "replies" && (
                <div className="hero-tab-content grid gap-6 lg:grid-cols-3">
                  <div className="space-y-4 lg:col-span-2">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      From Buyer Interest To Next Step
                    </p>
                    <div className="rounded-xl border border-border bg-soft p-5">
                      <span className="text-xs font-bold text-muted-foreground">
                        Example buyer reply
                      </span>
                      <p className="mt-2 text-sm">
                        “We’re reviewing our operations strategy. Can you share how your consulting
                        team works?”
                      </p>
                    </div>
                    <div className="rounded-xl border border-primary/20 bg-primary-soft/30 p-5">
                      <span className="text-xs font-bold text-primary">AI-assisted next step</span>
                      <p className="mt-2 text-sm">
                        Classify intent → respond with relevant context → route to your calendar.
                      </p>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-border bg-soft p-6">
                    <Bot className="size-6 text-primary" />
                    <h3 className="mt-4 font-display text-xl font-bold">No Reply Left Unmanaged</h3>
                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      Intent classification, follow-ups and meeting routing — connected to your GHL
                      pipeline.
                    </p>
                  </div>
                </div>
              )}
              {activeTab === "crm" && (
                <div className="hero-tab-content">
                  <p className="font-display text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    Complimentary GHL CRM · One Connected Pipeline
                  </p>
                  <div className="mt-5 grid gap-3 sm:grid-cols-3">
                    {[
                      {
                        stage: "New Conversations",
                        detail: "LinkedIn outreach",
                        text: "Matched US consulting buyers",
                      },
                      {
                        stage: "Qualified Opportunities",
                        detail: "AI reply agent",
                        text: "Buyer intent and follow-ups",
                      },
                      {
                        stage: "Appointments",
                        detail: "Calendar routing",
                        text: "Ready for your sales team",
                      },
                    ].map((column) => (
                      <div
                        key={column.stage}
                        className="hero-preview-row rounded-xl border border-border bg-soft p-4"
                      >
                        <h3 className="font-display text-sm font-bold">{column.stage}</h3>
                        <div className="mt-4 rounded-lg border border-border bg-card p-4">
                          <span className="text-xs font-bold text-primary">{column.detail}</span>
                          <p className="mt-2 text-xs text-muted-foreground">{column.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-xs text-muted-foreground">
                    Optional Cold Email GTM and Paid Ads Retargeting feed into the same CRM.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className="border-b border-ink-border bg-ink py-16 text-primary-foreground md:py-24"
    >
      <div className="page-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow eyebrow-dark">
              <Workflow className="size-3.5 text-primary" /> Core 4-Part Ecosystem
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              One Engine. From Outreach To Appointments.
            </h2>
            <p className="mt-4 text-base text-ink-muted sm:text-lg">
              Consulting Rev Engine™ connects your US buyer targeting, LinkedIn outreach, AI replies
              and complimentary CRM.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystemSteps.map((step, idx) => (
            <Reveal key={step.number} delay={100 * (idx + 1)}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-ink-border bg-ink-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/50">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-black uppercase tracking-wider text-primary">
                      {step.number}
                    </span>
                    <step.icon className="size-5 text-brand-light" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-primary-foreground">
                    {step.title}
                  </h3>
                  <span className="text-xs font-semibold text-brand-light">{step.subtitle}</span>
                  <div className="my-4 border-t border-ink-border" />
                  <ul className="space-y-2.5">
                    {step.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-ink-muted">
                        <Check className="size-3.5 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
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
      <div className="page-container">
        <Reveal>
          <div className="max-w-3xl">
            <span className="eyebrow">Everything Included</span>
            <h2 className="section-title mt-5">Your Core Engine. Two Optional Top-Ups.</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Start with Consulting Rev Engine™. Add email reach or paid retargeting when you need
              it — without rebuilding your pipeline.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {inclusions.map((item, idx) => (
            <Reveal key={item.title} delay={50 * (idx + 1)}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-soft">
                <div>
                  <div className="flex items-center justify-between">
                    <item.icon className="h-6 w-6 text-primary" />
                    <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-[10px] font-bold text-success font-display">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-base font-bold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EnginePillarsSection() {
  return (
    <section className="section-space bg-soft">
      <div className="page-container">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <span className="eyebrow">What We Build</span>
              <h2 className="section-title mt-5">Built For Consulting. Run For Growth.</h2>
            </div>
            <p className="max-w-xl self-end leading-relaxed text-muted-foreground">
              Your expertise deserves more than referrals and random outreach. We connect the work
              that turns buyer interest into sales conversations.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {enginePillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={80 * (idx + 1)}>
              <article className="h-full rounded-2xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-black uppercase tracking-wider text-primary">
                    {pillar.number}
                  </span>
                  <pillar.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold">{pillar.title}</h3>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                  {pillar.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const techIntegrations = [
  {
    category: "Core · Consulting Rev Engine™",
    description: "Your primary consulting acquisition engine.",
    tools: [
      { name: "LinkedIn Outreach", role: "10+ Accounts & ICP Prospecting", badge: "Core" },
      { name: "Founder Content", role: "Consulting Authority", badge: "Core" },
      { name: "AI Reply Agent", role: "Intent & Calendar Routing", badge: "Core" },
      { name: "GHL CRM", role: "Pipeline & Real-Time Dashboard", badge: "Complimentary" },
    ],
  },
  {
    category: "Top-Up #1 · Cold Email GTM",
    description: "Extend reach with email and complimentary assets.",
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
    category: "Top-Up #2 · Paid Ads Retargeting",
    description: "Re-engage warm buyers in the same pipeline.",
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
    <section className="section-space dark-grid text-primary-foreground">
      <div className="page-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow eyebrow-dark">
              <Layers className="size-3.5 text-primary" /> Connected Architecture
            </span>
            <h2 className="section-title mt-5">Three Offers. One Connected Stack.</h2>
            <p className="mt-4 text-ink-muted">
              Core LinkedIn outreach, optional email and optional retargeting — all connected to
              your complimentary GHL CRM.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {techIntegrations.map((group, idx) => (
            <Reveal key={group.category} delay={100 * (idx + 1)}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-ink-border bg-ink-card/90 p-7 shadow-soft">
                <div>
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-brand-light">
                    {group.category}
                  </span>
                  <p className="mt-1 text-xs text-ink-muted">{group.description}</p>
                  <div className="mt-6 space-y-3">
                    {group.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className="flex items-center justify-between rounded-xl border border-ink-border bg-ink-elevated p-3.5 transition-all hover:border-primary/50"
                      >
                        <div>
                          <strong className="block font-display text-sm font-bold text-primary-foreground">
                            {tool.name}
                          </strong>
                          <span className="text-[11px] text-ink-muted">{tool.role}</span>
                        </div>
                        <span className="rounded-md border border-ink-border bg-ink px-2 py-0.5 font-display text-[10px] font-semibold text-primary">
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

function OldWaySection() {
  return (
    <section className="section-space bg-background">
      <div className="page-container">
        <Reveal>
          <div className="max-w-3xl">
            <span className="eyebrow">A Better Operating Model</span>
            <h2 className="section-title mt-5">Scattered Effort vs. A Consulting Rev Engine</h2>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal delay={100}>
            <article className="h-full rounded-2xl border border-border bg-soft p-7 sm:p-9">
              <p className="font-display text-xs font-bold uppercase text-muted-foreground">
                Disconnected Acquisition
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                Tools Without An Operator
              </h3>
              <ul className="mt-8 space-y-4 text-sm text-muted-foreground">
                {[
                  "Relying on referrals without a repeatable outbound pipeline",
                  "Partners spend selling time coordinating disconnected tools",
                  "Generic messages fail to communicate your consulting expertise",
                  "Interested buyers wait while replies and follow-ups fall behind",
                  "Multiple channels create fragmented reporting and ownership",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <X className="h-5 w-5 shrink-0 text-destructive" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={200}>
            <article className="h-full rounded-2xl border border-primary/40 bg-card p-7 shadow-soft sm:p-9">
              <p className="font-display text-xs font-bold uppercase text-primary">
                The Consulting Rev Engine Model
              </p>
              <h3 className="mt-4 font-display text-2xl font-bold text-foreground">
                One Partner. One Consulting Pipeline.
              </h3>
              <ul className="mt-8 space-y-4 text-sm text-foreground">
                {[
                  "Consulting Rev Engine™ deployed in 7–14 days",
                  "10+ LinkedIn accounts, ICP prospecting and founder content",
                  "AI replies and calendar routing support qualified conversations",
                  "Complimentary GHL CRM and real-time pipeline visibility",
                  "Optional email and retargeting connect to the same pipeline",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function RoadmapSection() {
  return (
    <section id="roadmap" className="section-space bg-background">
      <div className="page-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Your First Quarter</span>
            <h2 className="section-title mt-5">Deploy In 7–14 Days. Improve Every Quarter.</h2>
            <p className="mt-4 text-muted-foreground">
              Start with a focused deployment. Then refine targeting, messaging and appointments
              with ongoing support.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 space-y-4">
          {roadmap.map((item, idx) => (
            <Reveal key={item.stage} delay={100 * (idx + 1)}>
              <div className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 lg:flex-row lg:items-center lg:justify-between">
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

                <div className="flex items-center justify-between rounded-xl border border-border bg-soft px-4 py-3 lg:w-1/4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-muted-foreground font-display">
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

function VariableCostsSection() {
  const [tierIndex, setTierIndex] = useState(2);
  const currentTier = volumeTiers[tierIndex]!;

  return (
    <section
      id="variable-costs"
      className="border-y border-ink-border bg-ink py-16 text-primary-foreground md:py-24"
    >
      <div className="page-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow eyebrow-dark">
              <ServerCog className="size-3.5 text-primary" /> Cold Email GTM · Optional Top-Up
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Email Reach That Scales With You.
            </h2>
            <div className="mx-auto mt-6 inline-block rounded-2xl border border-primary/40 bg-primary/10 px-6 py-3">
              <span className="font-display text-2xl font-black text-primary sm:text-3xl">
                $150 – $2,000+
              </span>
              <span className="ml-2 text-xs font-medium text-ink-muted">
                Variable email infrastructure / month
              </span>
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-muted sm:text-base">
              Email pricing:{" "}
              <strong className="text-primary-foreground">
                $650 activation + $347/month retainer + $750/month infrastructure.
              </strong>{" "}
              The scale slider illustrates changing requirements, not an additional charge. Your
              actual scope is confirmed before launch.
            </p>
          </div>
        </Reveal>

        {/* Dynamic Volume Estimator */}
        <Reveal scale delay={150}>
          <div className="mx-auto mt-12 max-w-4xl rounded-3xl border border-ink-border bg-ink-card p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-display text-sm font-semibold text-ink-muted sm:text-base">
                Cold Email Monthly Outreach Scale
              </span>
              <span className="tabular-nums font-display text-xl font-bold text-primary sm:text-2xl">
                {currentTier.volume}{" "}
                <span className="text-xs font-normal text-ink-muted">emails/mo</span>
              </span>
            </div>

            <input
              type="range"
              min="0"
              max="4"
              step="1"
              value={tierIndex}
              onChange={(e) => setTierIndex(Number(e.target.value))}
              className="range-input mt-4"
              aria-label="Monthly outreach scale slider"
            />

            <div className="mt-3 flex justify-between font-display text-xs font-medium text-ink-muted">
              {volumeTiers.map((t, idx) => (
                <button
                  key={t.label}
                  type="button"
                  onClick={() => setTierIndex(idx)}
                  className={`cursor-pointer transition-colors ${idx === tierIndex ? "font-bold text-primary" : "hover:text-primary-foreground"}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-ink-border pt-6 sm:grid-cols-4">
              <div className="rounded-xl border border-ink-border bg-ink-elevated p-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Dedicated Inboxes
                </p>
                <strong className="mt-1 block font-display text-2xl font-bold text-primary-foreground">
                  {currentTier.inboxes}
                </strong>
                <span className="text-[10px] text-ink-muted">Warmed &amp; Rotated</span>
              </div>
              <div className="rounded-xl border border-ink-border bg-ink-elevated p-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Verified Prospects
                </p>
                <strong className="mt-1 block font-display text-2xl font-bold text-brand-light">
                  {currentTier.leads}
                </strong>
                <span className="text-[10px] text-ink-muted">Illustrative Lead Capacity</span>
              </div>
              <div className="rounded-xl border border-ink-border bg-ink-elevated p-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Est. Infrastructure
                </p>
                <strong className="mt-1 block font-display text-2xl font-bold text-success">
                  {currentTier.estInfra}
                </strong>
                <span className="text-[10px] text-ink-muted">Illustrative / month</span>
              </div>
              <div className="rounded-xl border border-ink-border bg-ink-elevated p-4 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                  Management
                </p>
                <strong className="mt-1 block font-display text-2xl font-bold text-primary">
                  100%
                </strong>
                <span className="text-[10px] text-ink-muted">Fully Done For You</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 9 Cost Factors Grid */}
        <div className="mt-14">
          <Reveal>
            <h3 className="text-center font-display text-xl font-bold text-primary-foreground">
              What Shapes Your Email Infrastructure Cost?
            </h3>
            <p className="mt-2 text-center text-xs text-ink-muted">
              Domains, inboxes, data and usage depend on your email scope. Infrastructure is
              client-funded; we agree the costs before launch.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {variableFactors.map((factor, idx) => (
              <Reveal key={factor.name} delay={60 * (idx + 1)}>
                <div className="h-full rounded-2xl border border-ink-border bg-ink-card p-5 transition-all hover:border-primary/50">
                  <div className="flex items-center gap-2">
                    <CircleCheck className="size-4 text-primary" />
                    <strong className="font-display text-sm font-bold text-primary-foreground">
                      {factor.name}
                    </strong>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{factor.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InvestmentSection() {
  return (
    <section id="investment" className="section-space bg-soft">
      <div className="page-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Choose Your Growth Stack</span>
            <h2 className="section-title mt-5">One Core Engine. Two Optional Top-Ups.</h2>
            <p className="mt-4 text-muted-foreground">
              Start with Consulting Rev Engine™. Add the channels your consulting firm needs.
            </p>
          </div>
        </Reveal>
        <Reveal scale delay={150}>
          <article
            aria-label="Consulting Rev Engine pricing"
            className="mt-12 grid overflow-hidden rounded-3xl border border-border bg-card shadow-card lg:grid-cols-[1.1fr_.9fr]"
          >
            <div className="p-7 sm:p-10">
              <span className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                Core Offer · US B2B Consulting Firms
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold">Consulting Rev Engine™</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Built and deployed in 7–14 days. We run the outreach engine; you focus on consulting
                and closing.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  "10+ LinkedIn accounts & ICP prospecting",
                  "AI reply agent & founder content",
                  "Real-time dashboard & complimentary GHL CRM",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-border bg-soft p-4"
                  >
                    <Check className="size-5 shrink-0 text-primary" />
                    <strong className="font-display text-sm">{item}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div className="dark-grid p-7 text-primary-foreground sm:p-10">
              <div className="border-b border-ink-border pb-4">
                <span className="text-xs font-bold uppercase text-ink-muted">One-Time Setup</span>
                <p className="mt-1">
                  <strong className="font-display text-4xl text-primary">$1,199</strong>
                  <span className="ml-2 text-sm text-ink-muted">one-time</span>
                </p>
              </div>
              <div className="mt-4 border-b border-ink-border pb-4">
                <span className="text-xs font-bold uppercase text-ink-muted">Ongoing Ops</span>
                <p className="mt-1">
                  <strong className="font-display text-4xl text-primary">$319</strong>
                  <span className="ml-2 text-sm text-ink-muted">/ month</span>
                </p>
              </div>
              <div className="mt-4">
                <span className="text-xs font-bold uppercase text-ink-muted">
                  Plus One Account Option
                </span>
                <p className="mt-2 text-sm">
                  <strong className="font-display text-2xl text-brand-light">$390/mo</strong> with
                  client accounts
                </p>
                <p className="mt-2 text-sm">
                  <span className="text-ink-muted">OR </span>
                  <strong className="font-display text-2xl text-brand-light">$999/mo</strong> with
                  managed accounts
                </p>
                <p className="mt-3 text-xs text-ink-muted">
                  Account costs are separate from the $319/month ops fee. Choose one option, not
                  both.
                </p>
              </div>
              <div className="mt-7">
                <CtaButton>Build My Consulting Engine</CtaButton>
              </div>
            </div>
          </article>
        </Reveal>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal delay={200}>
            <article
              aria-label="Cold Email GTM pricing"
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9"
            >
              <span className="eyebrow self-start">Optional Top-Up #1</span>
              <h3 className="mt-4 font-display text-2xl font-bold">Cold Email GTM</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Extend your consulting outreach beyond LinkedIn.
              </p>
              <div className="mt-6 divide-y divide-border">
                <div className="py-4">
                  <span className="text-xs font-bold uppercase text-muted-foreground">
                    Activation
                  </span>
                  <p className="mt-1">
                    <strong className="font-display text-3xl text-primary">$650</strong>
                    <span className="ml-2 text-sm text-muted-foreground">one-time</span>
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Campaign &amp; sender setup, AI reply agent setup and AI scraping agent setup.
                  </p>
                </div>
                <div className="py-4">
                  <span className="text-xs font-bold uppercase text-muted-foreground">
                    Service Retainer
                  </span>
                  <p className="mt-1">
                    <strong className="font-display text-3xl text-primary">$347</strong>
                    <span className="ml-2 text-sm text-muted-foreground">/ month</span>
                  </p>
                </div>
                <div className="py-4">
                  <span className="text-xs font-bold uppercase text-muted-foreground">
                    Infrastructure
                  </span>
                  <p className="mt-1">
                    <strong className="font-display text-3xl text-primary">$750</strong>
                    <span className="ml-2 text-sm text-muted-foreground">/ month</span>
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Senders, lead scraping and related tools. Client-funded; final scope confirmed
                    before launch.
                  </p>
                </div>
              </div>
              <p className="mt-2 text-xs font-semibold text-primary">
                14-day launch sprint · 90-day minimum
              </p>
              <div className="mt-5 rounded-xl border border-primary/20 bg-primary-soft/40 p-4">
                <strong className="font-display text-sm">Complimentary With The Email Offer</strong>
                <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                  {[
                    "8M+ triple-verified B2B leads",
                    "50K Agency Owners — supplementary dataset",
                    "20K ManyReach credits",
                    "AI scraping & reply agents",
                  ].map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check className="size-3.5 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                Deliverability target: 99.4%, not a guaranteed result. Actual results depend on
                infrastructure and campaign conditions.
              </p>
              <a
                href="#variable-costs"
                className="mt-4 text-sm font-semibold text-primary underline underline-offset-4"
              >
                Explore the $150–$2,000+ scale slider →
              </a>
              <div className="mt-auto pt-7">
                <CtaButton>Discuss Email GTM</CtaButton>
              </div>
            </article>
          </Reveal>
          <Reveal delay={250}>
            <article
              aria-label="Paid Ads Retargeting pricing"
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft sm:p-9"
            >
              <span className="eyebrow self-start">Optional Top-Up #2</span>
              <h3 className="mt-4 font-display text-2xl font-bold">Paid Ads Retargeting</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Bring interested buyers back to your consulting offer.
              </p>
              <div className="mt-6 border-y border-border py-5">
                <span className="text-xs font-bold uppercase text-muted-foreground">
                  Management
                </span>
                <p className="mt-2">
                  <strong className="font-display text-4xl text-primary">+$159</strong>
                  <span className="ml-2 text-sm text-muted-foreground">/ month</span>
                </p>
                <p className="mt-3 text-xs font-semibold text-muted-foreground">
                  Plus ad spend, paid directly by you.
                </p>
              </div>
              <ul className="mt-7 space-y-4 text-sm">
                {[
                  "Google, Meta & LinkedIn retargeting",
                  "One core campaign per platform",
                  "Lead forms routed to complimentary GHL CRM",
                  "Connected to your existing consulting pipeline",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="size-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 rounded-xl border border-border bg-soft p-5">
                <h4 className="font-display text-sm font-bold">
                  No Separate CRM. No Disconnected Leads.
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  Retargeting supports the core engine. Your team follows every opportunity in the
                  same GHL CRM.
                </p>
              </div>
              <div className="mt-auto pt-7">
                <CtaButton>Discuss Retargeting</CtaButton>
              </div>
            </article>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <div
            id="commitment"
            className="mt-8 rounded-2xl border border-primary/40 bg-card p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-center gap-3">
              <ShieldCheck className="size-6 shrink-0 text-primary" />
              <h3 className="font-display text-lg font-bold">
                10 Qualified Appointments Per Quarter
              </h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Our Consulting Rev Engine™ commitment: if we haven’t hit the agreed 10 qualified
              appointments, the ops fee is paused until we do. We agree qualification criteria
              before launch. This applies to the core offer, not a promise of closed revenue.
            </p>
          </div>
        </Reveal>
        <div className="mt-14">
          <Reveal>
            <div className="text-center">
              <span className="eyebrow">Your Connected Growth Stack</span>
              <h3 className="mt-3 font-display text-2xl font-bold">Everything Has A Clear Role.</h3>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((outcome, idx) => (
              <Reveal key={outcome} delay={40 * (idx + 1)}>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm">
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

function ConsultingFitSection() {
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
  return (
    <section className="section-space bg-background">
      <div className="page-container">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Built For Your Niche</span>
            <h2 className="section-title mt-5">US Consulting Firms. Clear Buyer Fit.</h2>
            <p className="mt-4 text-muted-foreground">
              A defined consulting offer. The capacity to take sales calls. A team ready to grow
              beyond referrals.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {profiles.map((profile, idx) => (
            <Reveal key={profile.title} delay={120 * (idx + 1)}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1 sm:p-8">
                <div>
                  <BriefcaseBusiness className="size-6 text-primary" />
                  <h3 className="mt-5 font-display text-xl font-bold">{profile.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {profile.text}
                  </p>
                </div>
                <p className="mt-6 border-t border-border pt-4 text-xs font-semibold text-primary">
                  {profile.role}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section id="faq" className="section-space bg-soft">
      <div className="page-container grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
        <Reveal>
          <div>
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title mt-5">Everything You Need To Know</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Core offer, optional top-ups, pricing and commitment — explained clearly.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((item) => (
              <details key={item.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold">
                  <span>{item.question}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section id="strategy-call" className="dark-grid py-20 text-primary-foreground">
      <div className="page-container text-center">
        <Reveal>
          <CalendarCheck className="mx-auto h-11 w-11 text-brand-light" />
          <p className="mt-6 font-display text-xs font-bold uppercase tracking-widest text-brand-light">
            Stop Chasing. Start Closing.
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-5xl">
            Let’s Build Your Consulting Pipeline.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Map your US consulting ICP and core engine with Shivanshu Kumar. Add email or
            retargeting only when it makes sense.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <CtaButton href="https://www.brndgurumedia.com/widget/bookings/brndguru">
              Book Your Strategy Call
            </CtaButton>
            <div className="flex items-center gap-4 text-xs text-ink-muted">
              <span className="flex items-center gap-1.5">
                <Check className="size-3.5 text-primary" /> 30 Min Strategy Call
              </span>
              <span className="text-ink-border">•</span>
              <span className="flex items-center gap-1.5">
                <Check className="size-3.5 text-primary" /> No Obligation
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink-border bg-ink py-10 text-primary-foreground">
      <div className="page-container flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
        <div>
          <Logo inverse />
          <p className="mt-3 text-xs text-ink-muted">Consulting Rev Engine™ • BRND GURU (UK)</p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-ink-muted">
          <a href="#ecosystem" className="hover:text-primary-foreground">
            Ecosystem
          </a>
          <a href="#included" className="hover:text-primary-foreground">
            What’s Included
          </a>
          <a href="#roadmap" className="hover:text-primary-foreground">
            90-Day Plan
          </a>
          <a href="#variable-costs" className="hover:text-primary-foreground">
            Infrastructure
          </a>
          <a href="#investment" className="hover:text-primary-foreground">
            Investment
          </a>
          <a href="#faq" className="hover:text-primary-foreground">
            FAQ
          </a>
          <a href="/deck" className="hover:text-primary-foreground">
            Sales Deck
          </a>
          <a
            href="https://www.brndgurumedia.com/widget/bookings/brndguru"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-brand-light"
          >
            Book a call <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <Hero />
      <EcosystemSection />
      <IncludedSection />
      <EnginePillarsSection />
      <TechStackSection />
      <OldWaySection />
      <RoadmapSection />
      <VariableCostsSection />
      <InvestmentSection />
      <ConsultingFitSection />
      <FaqSection />
      <FinalCta />
      <Footer />
    </main>
  );
}
