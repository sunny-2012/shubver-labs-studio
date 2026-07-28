import { Search, Compass, Hammer } from "lucide-react";
import { Reveal } from "./Reveal";

const CARDS = [
  {
    icon: Search,
    title: "Understand",
    body: "We learn how your business works before making design decisions.",
  },
  {
    icon: Compass,
    title: "Plan",
    body: "Every page is planned around your customers and business objectives.",
  },
  {
    icon: Hammer,
    title: "Build",
    body: "We create a personalized website designed to represent your business professionally.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="relative border-t border-white/5 py-28 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-10 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[130px]"
      />
      <div className="container-page relative">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
          Every Business Has a Story.
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
          We Build Around Your Business,{" "}
          <span className="italic text-primary">Not Around Templates.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
          Before designing a website, we take time to understand your business,
          customers, goals, and challenges. Every decision we make is guided by
          your business, not by a pre-made template.
        </p>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {CARDS.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="article"
              key={title}
              className="glass-card group relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_28px_60px_-30px_var(--color-primary)]"
            >
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary transition-colors duration-500 group-hover:border-primary/40 group-hover:bg-primary/10">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-display text-sm text-foreground/40">
                  0{i + 1}
                </span>
                <h3 className="text-xl tracking-tight text-foreground">{title}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                {body}
              </p>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-6 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-transparent via-primary/50 to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
