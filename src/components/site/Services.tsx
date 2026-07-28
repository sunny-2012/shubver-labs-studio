import {
import { Reveal } from "./Reveal";
  Globe,
  Rocket,
  RefreshCw,
  Smartphone,
  Server,
  LifeBuoy,
} from "lucide-react";

const SERVICES = [
  {
    icon: Globe,
    title: "Business Websites",
    body: "Custom websites built specifically for your business.",
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    body: "High-converting landing pages for campaigns and promotions.",
  },
  {
    icon: RefreshCw,
    title: "Website Redesign",
    body: "Transform outdated websites into modern experiences.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    body: "Optimized for mobile, tablet, and desktop.",
  },
  {
    icon: Server,
    title: "Domain & Hosting Setup",
    body: "Complete deployment with your own custom domain.",
  },
  {
    icon: LifeBuoy,
    title: "Maintenance & Support",
    body: "Ongoing updates and technical support after launch.",
  },
];

export function Services() {
  return (
    <section id="services" className="relative border-t border-white/5 py-28 lg:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-20 h-[380px] w-[520px] rounded-full bg-[var(--neutral-soft)]/[0.06] blur-[130px]"
      />
      <div className="container-page relative">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
          Services
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
          Services Designed for{" "}
          <span className="italic text-primary">Growing Businesses.</span>
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
          Professional web solutions tailored to your business needs.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, body }) => (
            <Reveal as="article"
              key={title}
              className="glass-card group relative overflow-hidden rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_28px_60px_-30px_var(--color-primary)]"
            >
              <div className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/80 transition-all duration-500 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <h3 className="text-xl tracking-tight text-foreground transition-colors duration-500 group-hover:text-primary">
                {title}
              </h3>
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
