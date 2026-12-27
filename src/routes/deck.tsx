import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, LayoutGrid, Maximize2, Minimize2, StickyNote, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import brndGuruLogo from "@/assets/brndguru-logo.png.asset.json";

export const Route = createFileRoute("/deck")({
  head: () => ({
    meta: [
      { title: "Consulting Rev Engine™ Sales Deck — Brnd Guru" },
      {
        name: "description",
        content:
          "Consulting Rev Engine™, Cold Email GTM and Paid Ads Retargeting for US B2B consulting firms.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Consulting Rev Engine™ Sales Deck — Brnd Guru" },
      {
        property: "og:description",
        content:
          "Three consulting offers with clear benefits, pricing and commitment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DeckPage,
});

interface SlideData {
  id: number;
  category: string;
  kicker: string;
  title: string;
  titleHighlight?: string;
  subtitle?: string;
  notes: string;
  content: ReactNode;
}

const slides: SlideData[] = [
  {
    id: 1, category: "OFFER", kicker: "For US B2B Consulting Firms",
    title: "Consulting Rev Engine™", titleHighlight: "Live in 7–14 Days.", subtitle: "One core engine. Two optional top-ups. One connected consulting pipeline.",
    notes: "One core engine. Two optional top-ups. One connected consulting pipeline. Core engine: LinkedIn outreach, AI replies, founder content and complimentary GHL CRM. Optional email: Cold Email GTM with AI scraping, sender setup and email-only bonuses. Optional retargeting: Google, Meta and LinkedIn campaigns connected to the same CRM.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Core engine" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Core engine</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">LinkedIn outreach, AI replies, founder content and complimentary GHL CRM.</p>
          </article>
          <article key="Optional email" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Optional email</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Cold Email GTM with AI scraping, sender setup and email-only bonuses.</p>
          </article>
          <article key="Optional retargeting" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Optional retargeting</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Google, Meta and LinkedIn campaigns connected to the same CRM.</p>
          </article></div></div>),
  },
  {
    id: 2, category: "FIT", kicker: "Your Consulting Niche",
    title: "Built for US", titleHighlight: "Consulting Firms.", subtitle: "For founders, managing partners and directors with a clear offer and capacity for qualified sales calls.",
    notes: "For founders, managing partners and directors with a clear offer and capacity for qualified sales calls. Management & Operations: Reach buyers who need strategic and operational expertise. IT, Tech & GTM: Build targeted outreach around your specialist consulting offer. HR Consulting: Connect relevant decision-makers to your consulting pipeline.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Management & Operations" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Management & Operations</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Reach buyers who need strategic and operational expertise.</p>
          </article>
          <article key="IT, Tech & GTM" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">IT, Tech & GTM</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Build targeted outreach around your specialist consulting offer.</p>
          </article>
          <article key="HR Consulting" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">HR Consulting</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Connect relevant decision-makers to your consulting pipeline.</p>
          </article></div></div>),
  },
  {
    id: 3, category: "CORE", kicker: "The Primary Offer",
    title: "Your Core", titleHighlight: "Acquisition Engine.", subtitle: "Deployment in 7–14 days, followed by ongoing management and optimization.",
    notes: "Deployment in 7–14 days, followed by ongoing management and optimization. Target & Reach: 10+ LinkedIn accounts, ICP prospecting and founder content. Reply & Route: AI reply agent supports qualification and calendar routing. Track & Manage: Real-time dashboard and complimentary GHL CRM.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Target & Reach" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Target & Reach</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">10+ LinkedIn accounts, ICP prospecting and founder content.</p>
          </article>
          <article key="Reply & Route" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Reply & Route</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">AI reply agent supports qualification and calendar routing.</p>
          </article>
          <article key="Track & Manage" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Track & Manage</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Real-time dashboard and complimentary GHL CRM.</p>
          </article></div></div>),
  },
  {
    id: 4, category: "PRICING", kicker: "Core Consulting Rev Engine™",
    title: "Clear Setup.", titleHighlight: "Clear Monthly Total.", subtitle: "Choose one account option, not both. Monthly totals include the $319 ops fee.",
    notes: "Choose one account option, not both. Monthly totals include the $319 ops fee. One-time setup · $1,199: Consulting Rev Engine™ setup and deployment. Client accounts · $709/month: $319 ops + $390 account option. Managed accounts · $1,318/month: $319 ops + $999 account option.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="One-time setup · $1,199" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">One-time setup · $1,199</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Consulting Rev Engine™ setup and deployment.</p>
          </article>
          <article key="Client accounts · $709/month" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Client accounts · $709/month</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">$319 ops + $390 account option.</p>
          </article>
          <article key="Managed accounts · $1,318/month" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Managed accounts · $1,318/month</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">$319 ops + $999 account option.</p>
          </article></div></div>),
  },
  {
    id: 5, category: "COMMITMENT", kicker: "Mutual Accountability",
    title: "10 Qualified Appointments", titleHighlight: "Per Quarter.", subtitle: "If the commitment is not met, the ops fee is paused until it is hit.",
    notes: "If the commitment is not met, the ops fee is paused until it is hit. Agree qualification: Define your US consulting ICP and qualification criteria before launch. Measure appointments: Track qualified appointments in the connected pipeline. Scope of commitment: Applies to the core offer. Not a guarantee of closed revenue.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Agree qualification" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Agree qualification</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Define your US consulting ICP and qualification criteria before launch.</p>
          </article>
          <article key="Measure appointments" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Measure appointments</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Track qualified appointments in the connected pipeline.</p>
          </article>
          <article key="Scope of commitment" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Scope of commitment</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Applies to the core offer. Not a guarantee of closed revenue.</p>
          </article></div></div>),
  },
  {
    id: 6, category: "EMAIL", kicker: "Optional Top-Up #1",
    title: "Cold Email", titleHighlight: "GTM.", subtitle: "14-day launch sprint · 90-day minimum implementation commitment.",
    notes: "14-day launch sprint · 90-day minimum implementation commitment. Activation · $650 once: Campaign and sender setup, AI reply agent setup and AI scraping agent setup. Service retainer · $347/month: Strategy, implementation, optimization and training. Infrastructure · $750/month: Senders, lead scraping and related tools. Sending scope agreed before launch.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Activation · $650 once" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Activation · $650 once</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Campaign and sender setup, AI reply agent setup and AI scraping agent setup.</p>
          </article>
          <article key="Service retainer · $347/month" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Service retainer · $347/month</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Strategy, implementation, optimization and training.</p>
          </article>
          <article key="Infrastructure · $750/month" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Infrastructure · $750/month</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Senders, lead scraping and related tools. Sending scope agreed before launch.</p>
          </article></div></div>),
  },
  {
    id: 7, category: "EMAIL BONUSES", kicker: "Complimentary With Cold Email GTM",
    title: "Email-Only", titleHighlight: "Included Assets.", subtitle: "These bonuses belong to the email offer, not the core engine.",
    notes: "These bonuses belong to the email offer, not the core engine. 8M+ triple-verified B2B leads: Supplementary lead assets for your agreed outreach scope. 50K Agency Owners: Optional supplementary pool; it does not change your consulting ICP. 20K ManyReach credits: Complimentary credits with the email offer.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="8M+ triple-verified B2B leads" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">8M+ triple-verified B2B leads</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Supplementary lead assets for your agreed outreach scope.</p>
          </article>
          <article key="50K Agency Owners" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">50K Agency Owners</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Optional supplementary pool; it does not change your consulting ICP.</p>
          </article>
          <article key="20K ManyReach credits" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">20K ManyReach credits</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Complimentary credits with the email offer.</p>
          </article></div></div>),
  },
  {
    id: 8, category: "EMAIL SCALE", kicker: "Scope Before Spend",
    title: "Scale Examples.", titleHighlight: "Not Extra Fees.", subtitle: "The $750 quote is not tied to a specific sending volume. Actual scope is confirmed before launch.",
    notes: "The $750 quote is not tied to a specific sending volume. Actual scope is confirmed before launch. Variable infrastructure · $150–$2,000+: Illustrative scale range; not an additional charge on top of $750. Agree the sending volume: Domains, inboxes, lead data and usage shape the actual requirements. One infrastructure quote: A revised quote replaces $750 if requirements change. Never add both.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Variable infrastructure · $150–$2,000+" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Variable infrastructure · $150–$2,000+</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Illustrative scale range; not an additional charge on top of $750.</p>
          </article>
          <article key="Agree the sending volume" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Agree the sending volume</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Domains, inboxes, lead data and usage shape the actual requirements.</p>
          </article>
          <article key="One infrastructure quote" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">One infrastructure quote</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">A revised quote replaces $750 if requirements change. Never add both.</p>
          </article></div></div>),
  },
  {
    id: 9, category: "RETARGETING", kicker: "Optional Top-Up #2",
    title: "Paid Ads", titleHighlight: "Retargeting.", subtitle: "+$159/month management, plus ad spend paid directly by you.",
    notes: "+$159/month management, plus ad spend paid directly by you. Google, Meta & LinkedIn: One core retargeting campaign per platform. Connected lead forms: Lead forms route to your complimentary GHL CRM. Optional channel: Re-engage interested buyers without rebuilding your consulting pipeline.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="Google, Meta & LinkedIn" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Google, Meta & LinkedIn</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">One core retargeting campaign per platform.</p>
          </article>
          <article key="Connected lead forms" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Connected lead forms</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Lead forms route to your complimentary GHL CRM.</p>
          </article>
          <article key="Optional channel" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Optional channel</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Re-engage interested buyers without rebuilding your consulting pipeline.</p>
          </article></div></div>),
  },
  {
    id: 10, category: "NEXT STEP", kicker: "Your Consulting Pipeline",
    title: "Let’s Map Your", titleHighlight: "Strategy.", subtitle: "Meet Shivanshu Kumar, PM Consultant at Brnd Guru (UK), serving US B2B consulting firms.",
    notes: "Meet Shivanshu Kumar, PM Consultant at Brnd Guru (UK), serving US B2B consulting firms. 30-minute strategy call: Map your ICP and core engine. Choose your channels: Add email or retargeting only when it makes sense. Agree scope before launch: Confirm account option, infrastructure requirements and qualification criteria.",
    content: (<div className="w-full max-w-4xl"><div className="grid gap-4 md:grid-cols-3">          <article key="30-minute strategy call" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">30-minute strategy call</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Map your ICP and core engine.</p>
          </article>
          <article key="Choose your channels" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Choose your channels</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Add email or retargeting only when it makes sense.</p>
          </article>
          <article key="Agree scope before launch" className="rounded-2xl border border-border bg-card p-5 text-left shadow-soft">
            <h2 className="font-display text-base font-bold text-primary">Agree scope before launch</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Confirm account option, infrastructure requirements and qualification criteria.</p>
          </article></div><a href="https://www.brndgurumedia.com/widget/bookings/brndguru" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground">Book a Strategy Call <ArrowRight className="size-4" /></a></div>),
  },
];

function DeckPage() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const totalSlides = slides.length;
  const currentSlide = slides[currentSlideIndex]!;

  // Navigation handlers
  const nextSlide = () => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  };

  const goToSlide = (index: number) => {
    setCurrentSlideIndex(index);
    setShowGrid(false);
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
        case "PageDown":
          e.preventDefault();
          nextSlide();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          prevSlide();
          break;
        case "g":
        case "G":
          e.preventDefault();
          setShowGrid((prev) => !prev);
          break;
        case "n":
        case "N":
          e.preventDefault();
          setShowNotes((prev) => !prev);
          break;
        case "f":
        case "F":
          e.preventDefault();
          toggleFullscreen();
          break;
        case "Escape":
          setShowGrid(false);
          setShowNotes(false);
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [totalSlides]);

  // Fullscreen change listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const progressPercentage = ((currentSlideIndex + 1) / totalSlides) * 100;

  return (
    <div className="fixed inset-0 overflow-hidden bg-zinc-50 text-zinc-900 font-sans">
      {/* Top Progress Bar */}
      <div className="absolute inset-x-0 top-0 z-40 h-1.5 bg-zinc-200">
        <div
          className="h-full bg-gradient-to-r from-primary via-amber-500 to-primary transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Main Slide Canvas - Perfectly Centered Container */}
      <div className="relative mx-auto flex size-full max-w-6xl flex-col justify-between px-6 py-6 md:px-12 md:py-8">
        {/* Background Subtle Grid & Orange Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 size-[500px] rounded-full bg-primary/10 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 size-[500px] rounded-full bg-amber-500/10 blur-[120px]"
        />

        {/* Slide Header */}
        <header className="relative z-10 flex shrink-0 items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={brndGuruLogo.url}
              alt="Brnd Guru logo"
              className="size-8 rounded-lg object-contain md:size-9"
            />
            <span className="font-display text-sm font-extrabold tracking-wider text-zinc-900 uppercase">
              Brnd Guru
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-primary">
              {currentSlide.category}
            </span>
          </div>
        </header>

        {/* Slide Body Content - Vertically & Horizontally Centered */}
        <main className="relative z-10 my-auto flex min-h-0 flex-1 flex-col items-center justify-start overflow-y-auto py-6 pb-24 w-full text-center">
          <div className="mx-auto flex shrink-0 max-w-3xl flex-col items-center text-center">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-primary">
              {currentSlide.kicker}
            </p>
            <h1 className="mt-2 font-hero text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl md:text-4xl lg:text-5xl text-center">
              {currentSlide.title}{" "}
              {currentSlide.titleHighlight && (
                <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">
                  {currentSlide.titleHighlight}
                </span>
              )}
            </h1>
            {currentSlide.subtitle && (
              <p className="mt-2 max-w-2xl text-center text-xs text-zinc-500 sm:text-sm md:text-base">
                {currentSlide.subtitle}
              </p>
            )}
          </div>

          <div className="mx-auto mt-4 flex w-full shrink-0 flex-col items-center justify-center">
            {currentSlide.content}
          </div>
        </main>

        {/* Slide Footer */}
        <footer className="relative z-10 flex shrink-0 items-center justify-between text-xs font-medium text-zinc-400">
          <span>brndguru.com</span>
          <span className="font-semibold text-zinc-600">Consulting Rev Engine™</span>
          <span className="font-display font-bold text-zinc-800">
            {String(currentSlide.id).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
          </span>
        </footer>
      </div>

      {/* Floating Bottom Nav Pill */}
      <div className="absolute inset-x-0 bottom-5 z-40 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-full border border-zinc-200/80 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
          {/* Previous Button */}
          <button
            type="button"
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            aria-label="Previous slide"
            className="flex size-11 items-center justify-center rounded-full text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="size-4.5" />
          </button>

          {/* Slide Indicator */}
          <span className="min-w-14 text-center font-display text-xs font-bold text-zinc-800">
            {currentSlideIndex + 1} / {totalSlides}
          </span>

          {/* Next Button */}
          <button
            type="button"
            onClick={nextSlide}
            disabled={currentSlideIndex === totalSlides - 1}
            aria-label="Next slide"
            className="flex size-11 items-center justify-center rounded-full text-zinc-700 transition hover:bg-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronRight className="size-4.5" />
          </button>

          <span className="mx-1 h-4 w-px bg-zinc-200" />

          {/* Grid Overview Toggle (G) */}
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-label="Slide overview (G)"
            title="Slide overview (G)"
            className={`flex size-11 items-center justify-center rounded-full transition ${
              showGrid ? "bg-primary text-white" : "text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            <LayoutGrid className="size-4" />
          </button>

          {/* Presenter Notes Toggle (N) */}
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            aria-label="Presenter notes (N)"
            title="Presenter notes (N)"
            className={`flex size-11 items-center justify-center rounded-full transition ${
              showNotes ? "bg-primary text-white" : "text-zinc-700 hover:bg-zinc-100"
            }`}
          >
            <StickyNote className="size-4" />
          </button>

          {/* Fullscreen Toggle (F) */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Present fullscreen (F)"
            title="Present fullscreen (F)"
            className="flex size-11 items-center justify-center rounded-full text-zinc-700 transition hover:bg-zinc-100"
          >
            {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </button>
        </div>
      </div>

      {/* Presenter Notes Drawer (N) */}
      {showNotes && (
        <aside
          role="complementary"
          aria-label="Presenter notes"
          className="absolute inset-x-4 bottom-20 z-50 mx-auto max-w-2xl rounded-2xl border border-primary/30 bg-white/98 p-5 shadow-2xl backdrop-blur-xl md:bottom-22"
        >
          <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
            <div className="flex items-center gap-2">
              <StickyNote className="size-4 text-primary" />
              <span className="font-display text-xs font-bold uppercase tracking-wider text-primary">
                Presenter Notes · Slide {currentSlide.id}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowNotes(false)}
              aria-label="Close presenter notes"
              className="rounded-full p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="size-4" />
            </button>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-zinc-700 font-medium">
            {currentSlide.notes}
          </p>
        </aside>
      )}

      {/* Grid Overview Modal (G) */}
      {showGrid && (
        <div className="fixed inset-0 z-50 flex flex-col bg-zinc-900/80 p-6 backdrop-blur-md animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-4">
            <h2 className="font-display text-lg font-bold text-white">
              Slide Overview ({totalSlides} Slides)
            </h2>
            <button
              type="button"
              onClick={() => setShowGrid(false)}
              aria-label="Close slide overview"
              className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-4 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goToSlide(idx)}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                  idx === currentSlideIndex
                    ? "border-primary bg-white ring-2 ring-primary"
                    : "border-zinc-700 bg-zinc-800 text-zinc-300 hover:border-primary/50 hover:bg-zinc-750"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span
                      className={idx === currentSlideIndex ? "text-primary" : "text-zinc-400"}
                    >
                      #{String(s.id).padStart(2, "0")}
                    </span>
                    <span className="text-xs font-semibold text-zinc-400">
                      {s.category}
                    </span>
                  </div>
                  <p
                    className={`mt-2 font-display text-xs font-bold line-clamp-2 ${
                      idx === currentSlideIndex ? "text-zinc-900" : "text-white"
                    }`}
                  >
                    {s.title} {s.titleHighlight}
                  </p>
                </div>
                <p
                  className={`mt-3 text-xs line-clamp-1 ${
                    idx === currentSlideIndex ? "text-zinc-500" : "text-zinc-400"
                  }`}
                >
                  {s.kicker}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
