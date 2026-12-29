import { BadgeCheck, Clock3, Pause, Play, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import clutchLogo from "@/assets/logos/clutch.svg.asset.json";
import googleAdsLogo from "@/assets/logos/google-ads.svg.asset.json";
import googleLogo from "@/assets/logos/google.svg.asset.json";
import highLevelLogo from "@/assets/logos/highlevel.png.asset.json";
import hubspotLogo from "@/assets/logos/hubspot.svg.asset.json";
import linkedinLogo from "@/assets/logos/linkedin.png.asset.json";
import manyreachLogo from "@/assets/logos/manyreach.svg.asset.json";
import metaLogo from "@/assets/logos/meta.svg.asset.json";
import openaiLogo from "@/assets/logos/openai.svg.asset.json";
import trustpilotLogo from "@/assets/logos/trustpilot.svg.asset.json";
import zapierLogo from "@/assets/logos/zapier.svg.asset.json";

type BrandLogoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
};

function BrandLogo({ src, alt, width, height, className }: BrandLogoProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      fetchPriority="low"
      decoding="async"
      className={`block w-auto shrink-0 object-contain ${className}`}
    />
  );
}

export function GoogleLogo() {
  return (
    <BrandLogo
      src={googleLogo.url}
      alt="Google"
      width={272}
      height={92}
      className="h-[22px]"
    />
  );
}

export function TrustpilotLogo() {
  return (
    <BrandLogo
      src={trustpilotLogo.url}
      alt="Trustpilot"
      width={1133}
      height={278}
      className="h-[22px]"
    />
  );
}

export function ClutchLogo() {
  return (
    <BrandLogo
      src={clutchLogo.url}
      alt="Clutch"
      width={406}
      height={115}
      className="h-[23px]"
    />
  );
}

function HighLevelLogo() {
  return (
    <BrandLogo
      src={highLevelLogo.url}
      alt="HighLevel"
      width={3472}
      height={781}
      className="h-[28px]"
    />
  );
}

function HubSpotLogo() {
  return (
    <BrandLogo
      src={hubspotLogo.url}
      alt="HubSpot"
      width={106}
      height={31}
      className="h-[28px]"
    />
  );
}

function GoogleAdsLogo() {
  return (
    <span role="img" aria-label="Google Ads" className="inline-flex items-center gap-2">
      <img
        src={googleAdsLogo.url}
        alt=""
        width={251}
        height={313}
        loading="eager"
        fetchPriority="low"
        decoding="async"
        className="block h-[28px] w-auto shrink-0 object-contain"
      />
      <span aria-hidden="true" className="text-[15px] font-semibold tracking-[-0.03em] text-foreground">
        Google Ads
      </span>
    </span>
  );
}

function MetaLogo() {
  return (
    <BrandLogo
      src={metaLogo.url}
      alt="Meta"
      width={948}
      height={191}
      className="h-[26px]"
    />
  );
}

const PLATFORM_LOGOS = [
  { name: "HighLevel", logo: <HighLevelLogo /> },
  { name: "HubSpot", logo: <HubSpotLogo /> },
  { name: "Google Ads", logo: <GoogleAdsLogo /> },
  { name: "Meta", logo: <MetaLogo /> },
  {
    name: "LinkedIn",
    logo: <BrandLogo src={linkedinLogo.url} alt="LinkedIn" width={2212} height={540} className="h-[27px]" />,
  },
  {
    name: "ManyReach",
    logo: (
      <span role="img" aria-label="ManyReach" className="inline-flex items-center gap-2">
        <img src={manyreachLogo.url} alt="" width={22} height={22} loading="eager" fetchPriority="low" decoding="async" className="size-7 shrink-0 object-contain" />
        <span aria-hidden="true" className="text-[18px] font-semibold tracking-[-0.03em] text-foreground">ManyReach</span>
      </span>
    ),
  },
  {
    name: "OpenAI",
    logo: <BrandLogo src={openaiLogo.url} alt="OpenAI" width={1212} height={542} className="h-[64px]" />,
  },
  {
    name: "Zapier",
    logo: <BrandLogo src={zapierLogo.url} alt="Zapier" width={244} height={66} className="h-[28px]" />,
  },
];

function PlatformSlider() {
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="w-full min-w-0">
      <div className="mb-4 flex items-center justify-between gap-3 px-5 sm:px-7">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Platforms we work with
        </span>
        <button
          type="button"
          aria-label={playing ? "Pause platform logo slider" : "Play platform logo slider"}
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div
        className="trust-logo-slider"
        data-testid="platform-logo-slider"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
      >
        <div
          className="trust-logo-track"
          data-testid="platform-logo-track"
          style={{ animationPlayState: playing && !hovered ? "running" : "paused" }}
        >
          {[0, 1].map((group) => (
            <div key={group} className="trust-logo-group" aria-hidden={group === 1}>
              {PLATFORM_LOGOS.map((platform) => (
                <div key={`${group}-${platform.name}`} className="trust-logo-item">
                  {platform.logo}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TrustShowcase() {
  return (
    <div data-testid="trust-showcase" className="trust-showcase w-full min-w-0 overflow-hidden rounded-3xl border border-border bg-card">
      <div className="flex flex-col items-center justify-between gap-5 px-5 pb-5 pt-6 sm:flex-row sm:items-start sm:px-7 sm:pt-7">
        <div className="text-center sm:text-left">
          <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            <span aria-hidden="true" className="h-px w-5 bg-primary" />
            Built for your pipeline
          </span>
          <p className="font-display text-xl font-semibold tracking-[-0.04em] text-foreground sm:text-2xl">
            One connected platform stack.
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 sm:items-end">
          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">Review platforms</span>
          <div className="flex items-center gap-6">
            <GoogleLogo />
            <TrustpilotLogo />
            <ClutchLogo />
          </div>
        </div>
      </div>
      <div className="pb-6 pt-2">
        <PlatformSlider />
      </div>
      <div className="grid gap-3 border-t border-border bg-muted/40 px-5 py-4 sm:grid-cols-3 sm:gap-5 sm:px-7">
        <span className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold text-muted-foreground sm:justify-start">
          <BadgeCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
          UK Registered Agency
        </span>
        <span className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-primary" aria-hidden="true" />
          CAN-SPAM &amp; GDPR Conscious
        </span>
        <span className="inline-flex items-center justify-center gap-2 text-[11px] font-semibold text-muted-foreground sm:justify-end">
          <Clock3 className="size-4 shrink-0 text-primary" aria-hidden="true" />
          US Business Hours Support
        </span>
      </div>
    </div>
  );
}
