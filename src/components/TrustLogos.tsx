import { Building2, Headset, Pause, RotateCcw, ShieldCheck } from "lucide-react";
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
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => {
      setReducedMotion(preference.matches);
      setPlaying(!preference.matches);
    };
    syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => preference.removeEventListener("change", syncMotion);
  }, []);

  return (
    <div className="w-full min-w-0">
      <div className="mb-2 flex items-center justify-between gap-3 px-2 sm:px-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          Platforms we work with
        </span>
        <div className="flex items-center gap-2">
          {reducedMotion && !playing && (
            <span className="text-[11px] text-muted-foreground">Reduced motion enabled</span>
          )}
          <button
          type="button"
          aria-label={playing ? "Pause platform logo slider" : "Resume platform logo slider"}
          title={playing ? "Pause logo motion" : "Resume logo motion"}
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary-soft hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {playing ? <Pause className="size-3.5" aria-hidden="true" /> : <RotateCcw className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div
        className="trust-logo-slider"
        data-testid="platform-logo-slider"
      >
        <div
          className="trust-logo-track"
          data-testid="platform-logo-track"
          data-playing={playing}
          style={{ animationPlayState: playing ? "running" : "paused" }}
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
    <div data-testid="trust-showcase" className="w-full min-w-0">
      <div role="group" aria-label="Review platforms" className="flex flex-col items-center gap-3 pb-7">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Review platforms</span>
        <div className="flex items-center justify-center gap-6 sm:gap-9">
          <GoogleLogo />
          <TrustpilotLogo />
          <ClutchLogo />
        </div>
      </div>
      <div className="border-y border-border/70 py-4">
        <PlatformSlider />
      </div>
      <div role="group" aria-label="Agency trust details" className="grid gap-6 px-2 pt-7 md:grid-cols-3 md:gap-6 sm:px-4">
        {[
          { Icon: Building2, title: "UK Registered Agency", detail: "Brnd Guru · United Kingdom" },
          { Icon: ShieldCheck, title: "CAN-SPAM & GDPR Conscious", detail: "Responsible B2B outreach" },
          { Icon: Headset, title: "US Business Hours Support", detail: "9am–5pm ET · Monday–Friday" },
        ].map(({ Icon, title, detail }) => (
          <div key={title} className="flex min-w-0 items-center gap-3 text-left">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-primary/15 bg-primary-soft text-primary">
              <Icon className="size-6" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold leading-5 tracking-normal text-foreground">{title}</p>
              <p className="text-xs font-normal leading-5 tracking-normal text-muted-foreground">{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
