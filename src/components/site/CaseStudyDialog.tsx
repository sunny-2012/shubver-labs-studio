import {
  Calendar,
  Filter,
  Image as ImageIcon,
  Link2,
  LayoutList,
  Mail,
  MapPin,
  Images,
  Tag,
  Users,
  Monitor,
  Tablet,
  Smartphone,
  Check,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { Project } from "./portfolio-data";

const ICONS: Record<string, typeof Users> = {
  gallery: Images,
  menu: LayoutList,
  map: MapPin,
  link: Link2,
  pricing: Tag,
  users: Users,
  calendar: Calendar,
  mail: Mail,
  image: ImageIcon,
  filter: Filter,
};

function Block({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-white/5 pt-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary/80">
        {step} — {title}
      </p>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const DEVICES = [
  { icon: Monitor, label: "Desktop", ratio: "aspect-[16/10]", width: "w-full" },
  { icon: Tablet, label: "Tablet", ratio: "aspect-[3/4]", width: "w-2/3" },
  { icon: Smartphone, label: "Mobile", ratio: "aspect-[9/16]", width: "w-1/3" },
];

export function CaseStudyDialog({
  project,
  onOpenChange,
}: {
  project: Project | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={!!project} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto border-white/10 bg-[var(--surface)]/95 p-0 backdrop-blur-2xl">
        {project && (
          <>
            <div className="relative">
              <img
                src={project.image}
                alt={`${project.name} — ${project.category} concept preview`}
                loading="lazy"
                width={1200}
                height={800}
                className="h-52 w-full object-cover md:h-72"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-[var(--surface)]/40 to-transparent"
              />
            </div>

            <div className="px-6 pb-10 md:px-10">
              <DialogHeader className="-mt-12 space-y-3 text-left">
                <span className="w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-primary">
                  {project.tag}
                </span>
                <DialogTitle className="font-[family-name:var(--font-display)] text-3xl font-normal tracking-tight text-foreground md:text-4xl">
                  {project.name}
                </DialogTitle>
                <DialogDescription className="text-sm leading-relaxed text-foreground/65 md:text-base">
                  {project.category} — {project.description}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-10 space-y-8">
                <Block step="01" title="Business Challenge">
                  <p className="text-sm leading-relaxed text-foreground/70 md:text-base">
                    {project.caseStudy.challenge}
                  </p>
                </Block>

                <Block step="02" title="Research & Strategy">
                  <p className="text-sm leading-relaxed text-foreground/70 md:text-base">
                    {project.caseStudy.research}
                  </p>
                </Block>

                <Block step="03" title="Design Approach">
                  <p className="text-sm leading-relaxed text-foreground/70 md:text-base">
                    {project.caseStudy.approach}
                  </p>
                </Block>

                <Block step="04" title="Key Features">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.caseStudy.featureCards.map((f) => {
                      const Icon = ICONS[f.icon] ?? Check;
                      return (
                        <div
                          key={f.title}
                          className="glass-card group rounded-2xl p-5 transition-all duration-500 hover:-translate-y-1 hover:border-primary/25"
                        >
                          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-foreground/80 transition-all duration-500 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                            <Icon size={18} strokeWidth={1.6} />
                          </div>
                          <h4 className="text-lg tracking-tight text-foreground">
                            {f.title}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                            {f.body}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </Block>

                <Block step="05" title="Responsive Preview">
                  <div className="flex items-end justify-center gap-4 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5 md:gap-6 md:p-8">
                    {DEVICES.map(({ icon: Icon, label, ratio, width }) => (
                      <div key={label} className={`${width} text-center`}>
                        <div
                          className={`${ratio} overflow-hidden rounded-xl border border-white/10 shadow-[var(--shadow-soft)]`}
                        >
                          <img
                            src={project.image}
                            alt={`${project.name} ${label.toLowerCase()} layout preview`}
                            loading="lazy"
                            width={1200}
                            height={800}
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground/45">
                          <Icon size={13} strokeWidth={1.6} />
                          {label}
                        </p>
                      </div>
                    ))}
                  </div>
                </Block>

                <Block step="06" title="Technology Used">
                  <div className="flex flex-wrap gap-2.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs text-foreground/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </Block>

                <Block step="07" title="Business Outcome">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {project.caseStudy.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm text-foreground/75"
                      >
                        <Check size={15} strokeWidth={2} className="shrink-0 text-primary" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </Block>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
