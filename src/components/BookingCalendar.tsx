import { useEffect, useRef, useState } from "react";

const EMBED_SCRIPT_URL = "https://www.brndgurumedia.com/js/form_embed.js";

/**
 * The GHL booking calendar, shown inside the page. The visitor picks a time and
 * enters their details in the calendar itself; nothing is collected by this site.
 * GHL's embed script resizes the frame to fit each calendar step.
 */
export function BookingCalendar({ url }: { url: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const script = document.createElement("script");
    script.src = EMBED_SCRIPT_URL;
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, [near]);

  return (
    <div ref={holder} data-testid="booking-calendar" className="booking-calendar relative min-h-[800px] bg-ink">
      {!loaded && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col gap-4 p-6 text-ink-muted motion-safe:animate-pulse"
        >
          <span className="sr-only">Loading the live calendar</span>
          <div className="size-14 rounded-full bg-ink-elevated" />
          <div className="h-5 w-44 rounded bg-ink-elevated" />
          <div className="h-28 rounded-xl border border-ink-border" />
          <div className="mx-auto h-5 w-40 rounded bg-ink-elevated" />
          <div className="grid flex-1 grid-cols-7 gap-3">
            {Array.from({ length: 35 }, (_, index) => (
              <div key={index} className="mx-auto size-8 rounded-full bg-ink-elevated" />
            ))}
          </div>
        </div>
      )}
      {near && (
        <iframe
          id="brndguru-booking-calendar"
          title="Book a strategy call with Brnd Guru"
          src={url}
          scrolling="no"
          onLoad={() => setLoaded(true)}
          className={`relative block min-h-[800px] w-full border-0 transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
