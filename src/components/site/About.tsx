import { User } from "lucide-react";

const BADGES = ["Business Focused", "Personalized Solutions", "Continuous Learning"];

export function About() {
  return (
    <section id="about" className="relative border-t border-white/5 py-28 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        {/* LEFT — portrait placeholder */}
        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-primary/10 blur-3xl"
          />
          <div className="glass-card relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-[var(--neutral-soft)]/10" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="flex flex-col items-center gap-4 text-foreground/40">
                <div className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/[0.03]">
                  <User size={36} strokeWidth={1.2} />
                </div>
                <span className="text-xs uppercase tracking-[0.24em]">
                  Portrait
                </span>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background/70 to-transparent" />
          </div>
        </div>

        {/* RIGHT */}
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
            About ShubVer Labs
          </p>
          <h2 className="mt-4 text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
            Helping Local Businesses Build a{" "}
            <span className="italic text-primary">Stronger Digital Presence.</span>
          </h2>

          <div className="mt-6 space-y-5 text-base leading-relaxed text-foreground/70 md:text-[17px]">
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

          <div className="glass-card mt-10 rounded-2xl p-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/50">
              Meet the Founder
            </p>
            <h3 className="mt-3 text-2xl tracking-tight text-foreground">
              Shubham Vernela
            </h3>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/60">
              <li>Computer Science Student</li>
              <li className="text-foreground/25">•</li>
              <li>Web Developer</li>
              <li className="text-foreground/25">•</li>
              <li>Founder of ShubVer Labs</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {BADGES.map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center rounded-full border border-primary/25 bg-primary/[0.08] px-3 py-1 text-xs font-medium text-primary"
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
