import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FILTERS, PROJECTS, type FilterId, type Project } from "./portfolio-data";
import { CaseStudyDialog } from "./CaseStudyDialog";
import { FolioShowcase } from "./FolioShowcase";
import { Reveal } from "./Reveal";

export function Portfolio() {
  const [active, setActive] = useState<FilterId>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const visible =
    active === "all" ? PROJECTS : PROJECTS.filter((p) => p.filter === active);

  return (
    <section id="work" className="relative border-t border-white/5 py-28 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-12%] top-24 h-[420px] w-[560px] rounded-full bg-primary/[0.05] blur-[140px]"
      />
      <div className="container-page relative">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
          Selected Work
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
          Selected <span className="italic text-primary">Work.</span>
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-foreground/65 md:text-lg">
          Every project begins with understanding the business, its customers, and
          its goals. These concepts demonstrate how strategy and thoughtful design
          come together to create meaningful digital experiences.
        </p>

        <FolioShowcase />

        <div id="work-projects" className="mt-10 flex scroll-mt-24 flex-wrap gap-2.5">
          {FILTERS.map((f) => {
            const isActive = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActive(f.id)}
                aria-pressed={isActive}
                className={`rounded-full border px-4 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 text-xs font-medium tracking-wide transition-all duration-300 md:text-sm ${
                  isActive
                    ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_30px_-12px_var(--color-primary)]"
                    : "border-white/10 bg-white/[0.03] text-foreground/60 hover:border-primary/30 hover:text-foreground"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2">
          {visible.map((p, i) => (
            <Reveal
              key={p.id}
              as="article"
              delay={(i % 3) as 0 | 1 | 2}
              className="glass-card group relative flex flex-col overflow-hidden rounded-3xl transition-all duration-[600ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-2 hover:border-primary/35 hover:shadow-[0_40px_90px_-42px_var(--color-primary),0_0_0_1px_color-mix(in_oklab,var(--color-primary)_22%,transparent)] focus-within:border-primary/35"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.name} — ${p.category} concept preview`}
                  loading="lazy"
                  width={1200}
                  height={800}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.045]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/20 to-transparent"
                />
                <span className="absolute left-5 top-5 rounded-full border border-primary/30 bg-[var(--background)]/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-primary backdrop-blur-md">
                  {p.tag}
                </span>
                <span className="absolute right-5 top-5 rounded-full border border-white/15 bg-[var(--background)]/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/70 backdrop-blur-md">
                  Concept Project
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-[11px] uppercase tracking-[0.18em] text-foreground/40">
                  {p.category}
                </p>
                <h3 className="mt-2 text-2xl tracking-tight text-foreground transition-colors duration-500 group-hover:text-primary">
                  {p.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                  {p.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-foreground/60 transition-colors duration-300 group-hover:border-primary/20"
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:scale-[1.03] hover:border-primary/50 hover:bg-primary/20 hover:shadow-[0_0_36px_-10px_var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
                >
                  View Case Study
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>

              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-7 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-dashed border-white/10 bg-white/[0.02] px-8 py-12 text-center">
          <p className="text-lg tracking-tight text-foreground/80 md:text-xl">
            More exciting projects are currently in development.
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-foreground/50">
            We believe in quality over quantity, and every project is crafted with
            purpose.
          </p>
        </div>
      </div>

      <CaseStudyDialog
        project={selected}
        onOpenChange={(open) => !open && setSelected(null)}
      />
    </section>
  );
}
