import { Quote } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { FounderPortrait } from "./FounderPortrait";

const BADGES = ["Business Focused", "Personalized Solutions", "Continuous Learning"];

export function About() {
  const { ref, visible } = useReveal<HTMLElement>({
    threshold: 0.25,
    once: false,
  });

  return (
    <section
      ref={ref}
      id="about"
      data-light={visible ? "true" : undefined}
      className="about-theme relative border-t border-white/5 py-28 lg:py-36"
    >
      <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-20">
        {/* LEFT — portrait frame */}
        <div
          className={`reveal ${visible ? "is-visible" : ""} relative mx-auto w-full max-w-md`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-primary/10 blur-3xl"
          />
          <div className="about-frame relative aspect-[4/5] overflow-hidden rounded-[2rem] p-2 transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1.5">
            <div className="about-frame-inner relative h-full w-full overflow-hidden rounded-[1.6rem]">
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex flex-col items-center gap-4 opacity-40">
                  <div className="about-avatar grid h-20 w-20 place-items-center rounded-full">
                    <User size={36} strokeWidth={1.2} />
                  </div>
                  <span className="text-xs uppercase tracking-[0.24em]">
                    Portrait
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className={`reveal reveal-delay-1 ${visible ? "is-visible" : ""}`}
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
            About ShubVer Labs
          </p>
          <h2 className="mt-5 text-4xl leading-[1.05] tracking-tight md:text-5xl">
            Helping Local Businesses Build a{" "}
            <span className="italic text-primary">Stronger Digital Presence.</span>
          </h2>

          <div className="about-body mt-7 space-y-5 text-base leading-relaxed md:text-[17px]">
            <p>
              ShubVer Labs was founded with a simple belief: businesses deserve
              websites that are built around their goals—not generic templates.
            </p>
            <p>
              Instead of focusing only on design, we begin by understanding the
              business, its customers, and what success looks like. This allows
              us to create websites that are meaningful, professional, and built
              to support long-term growth.
            </p>
          </div>

          <blockquote className="about-quote mt-9 rounded-2xl border-l-2 border-primary/70 py-2 pl-6 pr-4">
            <Quote
              size={16}
              strokeWidth={1.6}
              className="mb-2 text-primary"
              aria-hidden
            />
            <p className="font-[family-name:var(--font-display)] text-xl leading-snug italic md:text-2xl">
              “Every successful website begins with understanding the business
              behind it.”
            </p>
          </blockquote>

          <div className="about-card mt-10 rounded-2xl p-7 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1">
            <p className="about-muted text-xs font-medium uppercase tracking-[0.2em]">
              Meet the Founder
            </p>
            <h3 className="mt-3 text-2xl tracking-tight">Shubham Vernela</h3>
            <ul className="about-muted mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <li>Computer Science Student</li>
              <li aria-hidden className="opacity-40">•</li>
              <li>Web Developer</li>
              <li aria-hidden className="opacity-40">•</li>
              <li>Founder of ShubVer Labs</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="about-badge inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-transform duration-300 hover:-translate-y-0.5"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
