import { BadgeCheck, Clock3, Pause, Play, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import clutchLogo from "@/assets/logos/clutch.svg.asset.json";
import googleAdsLogo from "@/assets/logos/google-ads.svg.asset.json";
import googleLogo from "@/assets/logos/google.svg.asset.json";
import highLevelLogo from "@/assets/logos/highlevel.png.asset.json";
import hubspotLogo from "@/assets/logos/hubspot.svg.asset.json";
import metaLogo from "@/assets/logos/meta.svg.asset.json";
import trustpilotLogo from "@/assets/logos/trustpilot.svg.asset.json";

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
      className="h-[19px]"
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
      className="h-[25px]"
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
      className="h-[24px]"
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
        className="block h-[25px] w-auto shrink-0 object-contain"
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
      className="h-[22px]"
    />
  );
}

const PLATFORM_LOGOS = [
  { name: "HighLevel", logo: <HighLevelLogo /> },
  { name: "HubSpot", logo: <HubSpotLogo /> },
  { name: "Google Ads", logo: <GoogleAdsLogo /> },
  { name: "Meta", logo: <MetaLogo /> },
];

function PlatformSlider() {
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <div className="w-full min-w-0 max-w-[760px]">
      <div className="mb-2.5 flex items-center justify-center gap-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          Platforms we work with
        </span>
        <button
          type="button"
          aria-label={playing ? "Pause platform logo slider" : "Play platform logo slider"}
          onClick={() => setPlaying((value) => !value)}
          className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-[10px] font-semibold text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div
        className="trust-logo-slider"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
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
    <div data-testid="trust-showcase" className="flex w-full min-w-0 flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <GoogleLogo />
        <TrustpilotLogo />
        <ClutchLogo />
      </div>
      <PlatformSlider />
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-semibold text-muted-foreground shadow-xs">
          <BadgeCheck className="size-3.5 text-primary" aria-hidden="true" />
          UK Registered Agency
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-semibold text-muted-foreground shadow-xs">
          <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
          CAN-SPAM &amp; GDPR Conscious
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-[11px] font-semibold text-muted-foreground shadow-xs">
          <Clock3 className="size-3.5 text-primary" aria-hidden="true" />
          US Business Hours Support
        </span>
      </div>
    </div>
  );
}
