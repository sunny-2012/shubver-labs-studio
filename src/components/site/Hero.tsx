import mockupRestaurant from "@/assets/mockup-restaurant.png";
import mockupGym from "@/assets/mockup-gym.png";
import mockupClinic from "@/assets/mockup-clinic.png";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-40 pb-32 lg:pt-48 lg:pb-40"
    >
      {/* ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute right-[-10%] top-1/3 h-[420px] w-[420px] rounded-full bg-[var(--neutral-soft)]/10 blur-[120px]" />
      </div>

      <div className="container-page grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
        {/* LEFT */}
        <div className="animate-rise max-w-xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            A studio by Shubham Vernela
          </div>

          <h1 className="text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-foreground">
            Your business deserves{" "}
            <span className="italic text-primary">more</span> than just a
            website.
          </h1>

          <p className="mt-7 max-w-lg text-lg leading-relaxed text-foreground/70">
            At ShubVer Labs, we take time to understand your business,
            customers, and goals before crafting a personalized website that
            helps you grow online.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-500 hover:shadow-[0_10px_40px_-10px_var(--color-primary)] hover:-translate-y-0.5"
            >
              Let's Talk
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-foreground/90 transition-all duration-500 hover:border-white/30 hover:bg-white/[0.04]"
            >
              View Our Work
            </a>
          </div>

          <p className="mt-12 max-w-md text-sm leading-relaxed text-foreground/50">
            We understand businesses before we build websites — for
            restaurants, cafés, gyms, clinics, real estate & construction.
          </p>
        </div>

        {/* RIGHT — floating mockup composition */}
        <div className="relative mx-auto h-[560px] w-full max-w-[620px] lg:h-[640px]">
          {/* soft grid backdrop */}
          <div
            aria-hidden
            className="absolute inset-6 rounded-[2rem] border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-transparent"
          />

          <FloatingMockup
            src={mockupRestaurant}
            label="Restaurant"
            className="absolute left-0 top-4 w-[64%] rotate-[-6deg] animate-float"
            style={{ animationDelay: "0s" }}
            priority
          />
          <FloatingMockup
            src={mockupClinic}
            label="Clinic"
            className="absolute right-0 top-24 w-[62%] rotate-[5deg] animate-float"
            style={{ animationDelay: "1.2s" }}
          />
          <FloatingMockup
            src={mockupGym}
            label="Gym"
            className="absolute bottom-0 left-8 w-[66%] rotate-[-2deg] animate-float"
            style={{ animationDelay: "2.4s" }}
          />
        </div>
      </div>
    </section>
  );
}

function FloatingMockup({
  src,
  label,
  className,
  style,
  priority,
}: {
  src: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
}) {
  return (
    <figure
      className={`glass-card overflow-hidden rounded-2xl transition-transform duration-700 hover:-translate-y-1 ${className ?? ""}`}
      style={style}
    >
      <div className="flex items-center gap-1.5 border-b border-white/5 bg-white/[0.03] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="ml-3 text-[10px] font-medium tracking-wide text-foreground/50">
          {label.toLowerCase()}.shubverlabs.com
        </span>
      </div>
      <img
        src={src}
        alt={`${label} website mockup`}
        width={1024}
        height={768}
        loading={priority ? "eager" : "lazy"}
        className="block h-auto w-full"
      />
    </figure>
  );
}
