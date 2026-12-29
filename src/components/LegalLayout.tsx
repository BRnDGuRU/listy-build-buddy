import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import brndGuruLogo from "@/assets/brndguru-logo.png.asset.json";

const BOOKING_URL = "https://www.brndgurumedia.com/widget/bookings/brndguru";

/** A company detail the owner still has to supply. Shown highlighted so it cannot be missed. */
export function Fill({ children }: { children: ReactNode }) {
  return (
    <mark
      data-testid="legal-placeholder"
      className="rounded-md border border-primary/40 bg-primary/15 px-1.5 py-0.5 font-semibold text-foreground"
    >
      [ADD: {children}]
    </mark>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-bold md:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3 text-base leading-7 text-muted-foreground [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}

export function LegalLayout({
  title,
  intro,
  children,
}: {
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xl">
        <div className="page-container flex h-[66px] items-center justify-between gap-4">
          <Link to="/" className="flex min-h-11 items-center gap-2.5" aria-label="Brnd Guru home">
            <img
              src={brndGuruLogo.url}
              alt="Brnd Guru logo"
              className="size-8 shrink-0 rounded-lg object-contain md:size-9"
              width="36"
              height="36"
            />
            <span className="font-display text-base font-extrabold tracking-tight md:text-lg">
              Brnd Guru
            </span>
          </Link>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground"
          >
            Book a Strategy Call <ArrowUpRight className="size-4" />
          </a>
        </div>
      </header>

      <article className="page-container max-w-[820px] py-12 md:py-16">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" /> Back to the main page
        </Link>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        <p className="mt-4 text-base leading-7 text-muted-foreground">{intro}</p>
        <p
          data-testid="legal-draft-note"
          className="mt-6 rounded-2xl border border-primary/40 bg-primary/10 p-4 text-sm leading-6 text-foreground"
        >
          <strong>Draft.</strong> Details highlighted like <Fill>example</Fill> are still to be
          completed by Brnd Guru.
        </p>
        {children}
      </article>

      <footer className="border-t border-border py-8">
        <div className="page-container flex max-w-[820px] flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted-foreground">
          <span>© 2026 Brnd Guru</span>
          <Link to="/privacy" className="inline-flex min-h-11 items-center hover:text-primary">
            Privacy Policy
          </Link>
          <Link to="/terms" className="inline-flex min-h-11 items-center hover:text-primary">
            Terms
          </Link>
          <a
            href="mailto:admin@brndguru.com"
            className="inline-flex min-h-11 items-center hover:text-primary"
          >
            admin@brndguru.com
          </a>
        </div>
      </footer>
    </main>
  );
}
