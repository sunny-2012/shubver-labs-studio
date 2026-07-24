import { useEffect, useRef } from "react";
import mockupRestaurant from "@/assets/mockup-restaurant.png";
import mockupGym from "@/assets/mockup-gym.png";
import mockupClinic from "@/assets/mockup-clinic.png";

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      tx = px;
      ty = py;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      const cards = stage.querySelectorAll<HTMLElement>("[data-depth]");
      cards.forEach((el) => {
        const d = parseFloat(el.dataset.depth || "0");
        el.style.setProperty("--px", `${cx * d}px`);
        el.style.setProperty("--py", `${cy * d}px`);
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-24 lg:pt-36 lg:pb-32"
    >
      {/* ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute right-[-10%] top-1/3 h-[420px] w-[420px] rounded-full bg-[var(--neutral-soft)]/10 blur-[120px]" />
      </div>

      <div className="container-page grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
        {/* LEFT */}
        <div className="animate-rise max-w-xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/70">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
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
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-12px_var(--color-primary)]"
            >
              <span className="relative z-10">Let's Talk</span>
              <span
                aria-hidden
                className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
              >
                →
              </span>
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />
            </a>
            <a
              href="#work"
              className="nav-link inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-foreground/90 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.04]"
            >
              View Our Work
            </a>
          </div>

          <p className="mt-10 max-w-md text-sm leading-relaxed text-foreground/50">
            We understand businesses before we build websites — for
            restaurants, cafés, gyms, clinics, real estate & construction.
          </p>
        </div>

        {/* RIGHT — floating mockup composition */}
        <div
          ref={stageRef}
          className="relative mx-auto h-[520px] w-full max-w-[620px] lg:h-[600px] [perspective:1200px]"
        >
          {/* ambient glow behind the stage */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-8 rounded-[2.5rem] bg-primary/5 blur-3xl"
          />
          {/* soft grid backdrop */}
          <div
            aria-hidden
            className="absolute inset-6 rounded-[2rem] border border-white/[0.06] bg-gradient-to-br from-white/[0.03] to-transparent"
          />

          <FloatingMockup
            src={mockupRestaurant}
            label="Restaurant"
            depth={18}
            className="absolute left-0 top-4 w-[64%] rotate-[-6deg] animate-float"
            style={{ animationDelay: "0s" }}
            priority
          />
          <FloatingMockup
            src={mockupClinic}
            label="Clinic"
            depth={28}
            className="absolute right-0 top-24 w-[62%] rotate-[5deg] animate-float"
            style={{ animationDelay: "1.2s" }}
          />
          <FloatingMockup
            src={mockupGym}
            label="Gym"
            depth={10}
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
  depth = 0,
}: {
  src: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  depth?: number;
}) {
  return (
    <figure
      data-depth={depth}
      className={`mockup-card glass-card overflow-hidden rounded-2xl ${className ?? ""}`}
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
