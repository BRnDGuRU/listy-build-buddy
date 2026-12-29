import { BadgeCheck, Clock3, Pause, Play, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

const WORDMARK = "font-display font-bold tracking-[-0.04em] text-foreground";

export function GoogleLogo() {
  return (
    <svg
      viewBox="0 0 272 92"
      role="img"
      aria-label="Google"
      className="h-[19px] w-auto shrink-0"
    >
      <path
        fill="#EA4335"
        d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#FBBC05"
        d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
      />
      <path
        fill="#4285F4"
        d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"
      />
      <path fill="#34A853" d="M225 3v65h-9.5V3h9.5z" />
      <path
        fill="#EA4335"
        d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"
      />
      <path
        fill="#4285F4"
        d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"
      />
    </svg>
  );
}

export function TrustpilotLogo() {
  return (
    <span role="img" aria-label="Trustpilot" className="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[17px] w-[17px] shrink-0">
        <path
          fill="#00B67A"
          d="M17.227 16.67l2.19 6.742-7.413-5.388 5.223-1.354zM24 9.31h-9.165L12.005.589l-2.84 8.723L0 9.3l7.422 5.397-2.84 8.714 7.422-5.388 4.583-3.326L24 9.311z"
        />
      </svg>
      <span className={`${WORDMARK} text-[17px] leading-none`}>Trustpilot</span>
    </span>
  );
}

export function ClutchLogo() {
  return (
    <span role="img" aria-label="Clutch" className={`${WORDMARK} text-[19px] leading-none lowercase`}>
      clutch
    </span>
  );
}

function GoHighLevelLogo() {
  return (
    <span role="img" aria-label="GoHighLevel" className="inline-flex items-center gap-2">
      <span className="grid size-6 shrink-0 place-items-center rounded-md bg-foreground text-[8px] font-bold tracking-[-0.04em] text-background">
        GHL
      </span>
      <span className={`${WORDMARK} text-[16px] leading-none`}>GoHighLevel</span>
    </span>
  );
}

function HubSpotLogo() {
  return (
    <span role="img" aria-label="HubSpot" className="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[21px] w-[21px] shrink-0">
        <g fill="none" stroke="#FF7A59" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
          <path d="M8.5 10.5 5.7 7.7M10.8 8.2V4.5M9.2 12.2l-4.6 4.6M12.4 13.8l3.3 3.3" />
          <circle cx="12.2" cy="11.1" r="4.1" fill="white" />
          <circle cx="10.8" cy="3.2" r="1.3" fill="#FF7A59" stroke="none" />
          <circle cx="4.7" cy="6.7" r="1.3" fill="#FF7A59" stroke="none" />
          <circle cx="16.8" cy="18.2" r="1.3" fill="#FF7A59" stroke="none" />
        </g>
      </svg>
      <span className={`${WORDMARK} text-[18px] leading-none`}>HubSpot</span>
    </span>
  );
}

function GoogleAdsLogo() {
  return (
    <span role="img" aria-label="Google Ads" className="inline-flex items-end gap-1.5">
      <GoogleLogo />
      <span className={`${WORDMARK} pb-px text-[15px] leading-none`}>Ads</span>
    </span>
  );
}

function MetaLogo() {
  return (
    <span role="img" aria-label="Meta" className="inline-flex items-center gap-1.5">
      <svg viewBox="0 0 38 22" aria-hidden="true" className="h-[19px] w-[32px] shrink-0">
        <path
          d="M3 16.5C6.6 5.8 11.1 3.4 15.2 10.2l3.6 6.1c4.4 7.3 9.2 5.2 15.2-5.1M3 16.5c3.4 6.2 7.9 5.4 11.8-1.4l4.1-7c3.9-6.8 8.4-4.7 15.1 3.3"
          fill="none"
          stroke="#0082FB"
          strokeLinecap="round"
          strokeWidth="2.6"
        />
      </svg>
      <span className={`${WORDMARK} text-[18px] leading-none`}>Meta</span>
    </span>
  );
}

const PLATFORM_LOGOS = [
  { name: "GoHighLevel", logo: <GoHighLevelLogo /> },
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
