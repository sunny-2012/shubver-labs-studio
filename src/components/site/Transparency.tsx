import { Info } from "lucide-react";
import { Reveal } from "./Reveal";

export function Transparency() {
  return (
    <section
      aria-labelledby="transparency-title"
      className="relative border-t border-white/5 py-16 lg:py-20"
    >
      <div className="container-page">
        <Reveal>
          <div className="glass-card mx-auto flex max-w-4xl flex-col gap-5 rounded-3xl p-7 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1 hover:border-primary/25 md:flex-row md:items-start md:gap-7 md:p-9">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
              <Info size={18} strokeWidth={1.6} aria-hidden />
            </span>
            <div>
              <h2
                id="transparency-title"
                className="text-xl tracking-tight text-foreground md:text-2xl"
              >
                Project Transparency
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground/65 md:text-base">
                Some projects showcased in this portfolio are concept projects
                created to demonstrate design thinking, business strategy, and
                technical capability. As ShubVer Labs completes real client work,
                these projects will gradually be replaced with live client case
                studies.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
