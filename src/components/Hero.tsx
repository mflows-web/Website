"use client";

import { useEffect, useRef } from "react";

const actions = [
  { href: "#contact", label: "Check availability" },
  { href: "#videos", label: "Watch us live" },
  { href: "/weddings", label: "Weddings" },
];

/**
 * Hero section.
 *
 * Layout is fully CSS-driven (no JS breakpoint detection) so the statically
 * exported HTML matches what the browser renders — no hydration mismatch and
 * no layout jump on mobile. A single responsive <img> is the LCP element for
 * every screen size; the browser picks the right file from srcset.
 */
export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);

  // Lightweight parallax on tablet/desktop. Writes styles directly instead of
  // setting React state, so scrolling never triggers a re-render.
  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 640px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const apply = () => {
      raf = 0;
      if (!wide.matches || reduced.matches) {
        el.style.transform = "";
        el.style.opacity = "";
        return;
      }
      const y = window.scrollY * 0.15;
      const vh = window.innerHeight || 1;
      el.style.transform = `translate3d(0, ${y * -0.25}px, 0) scale(${1.08 - Math.min(y / 1600, 0.08)})`;
      el.style.opacity = String(Math.max(0, 1 - y / (vh * 0.6)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    wide.addEventListener("change", onScroll);
    reduced.addEventListener("change", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", onScroll);
      reduced.removeEventListener("change", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative" aria-labelledby="hero-heading">
      <div className="relative overflow-hidden sm:min-h-screen">
        <div ref={bgRef} className="sm:absolute sm:inset-0 sm:scale-[1.08] sm:will-change-transform">
          <picture className="block sm:h-full">
            <source
              type="image/webp"
              srcSet="/hero-640.webp 640w, /hero-1280.webp 1280w, /hero-1920.webp 1920w"
              sizes="100vw"
            />
            <img
              src="/hero-1920.jpg"
              srcSet="/hero-640.jpg 640w, /hero-1920.jpg 1920w"
              sizes="100vw"
              width={1920}
              height={1080}
              alt="The Mersey Flows logo over a Union Jack backdrop"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="block w-full h-auto select-none sm:h-full sm:object-cover sm:brightness-105 sm:contrast-95 sm:saturate-90"
            />
          </picture>
        </div>

        {/* Gradient masks, overlay and vignette (tablet/desktop only) */}
        <div aria-hidden className="hidden sm:block">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-black/35" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 15%, rgba(0,0,0,0.95) 95%)" }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-0 sm:min-h-screen flex sm:items-end">
          <div className="flex w-full flex-col items-center text-center sm:pb-4 md:pb-6">
            <div className="mx-auto max-w-3xl rounded-xl bg-black/50 px-4 py-4 sm:px-6 sm:py-5 backdrop-blur-sm border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              <h1 id="hero-heading" className="text-3xl sm:text-4xl md:text-5xl text-white">
                Britpop &amp; 90s Band for Hire
                <span className="sr-only"> – The Mersey Flows, Runcorn, Cheshire &amp; Liverpool</span>
              </h1>
              <p className="mt-2 text-zinc-100 text-base md:text-lg">
                North-West England&apos;s 90s Britpop band. From Oasis to Travis and Paul Weller to Space, we
                deliver a night of hit anthems for weddings, parties, corporate events and venues.
              </p>
              <div className="mt-3 sm:mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
                {actions.map((a) => (
                  <a
                    key={a.href}
                    href={a.href}
                    className={`inline-flex items-center rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 ${a.href === "#contact" ? "border-white bg-white text-zinc-950 hover:bg-zinc-200" : "border-zinc-600 hover:bg-white/10"}`}
                  >
                    {a.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="my-4">
        <div className="h-2 w-full bg-gradient-to-r from-white via-[#cf142b] to-white shadow-[0_0_10px_rgba(207,20,43,0.35)]" />
      </div>
    </section>
  );
}
