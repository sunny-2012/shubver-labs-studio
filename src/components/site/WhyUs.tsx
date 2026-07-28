import { Briefcase, Sparkles, MessageSquare, Handshake } from "lucide-react";
import { Reveal } from "./Reveal";

const REASONS = [
  {
    icon: Briefcase,
    title: "Business-First Thinking",
    body: "Every project starts by understanding the business.",
  },
  {
    icon: Sparkles,
    title: "Personalized Websites",
    body: "Every design is created specifically for each client.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    body: "Clear updates throughout the project.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    body: "Support beyond the website launch.",
  },
];

export function WhyUs() {
  return (
    <section id="why" className="relative border-t border-white/5 py-28 lg:py-32">
      <div className="container-page relative">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
          Why Us
        </p>
        <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
          Why Businesses Choose{" "}
          <span className="italic text-primary">ShubVer Labs.</span>
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <Reveal as="article"
              key={title}
              className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/25 hover:shadow-[0_28px_60px_-30px_var(--color-primary)]"
            >
              <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-primary transition-colors duration-500 group-hover:border-primary/40 group-hover:bg-primary/10">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <h3 className="text-lg tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                {body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
