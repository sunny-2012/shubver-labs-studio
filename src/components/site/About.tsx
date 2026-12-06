import { useEffect, useRef } from "react";
import propsImage from "@/assets/about/props.webp";
import "./about-studio.css";
import { Quote } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import { AboutDragon } from "./AboutDragon";
import { FounderPortrait } from "./FounderPortrait";

const BADGES = ["Business Focused", "Personalized Solutions", "Continuous Learning"];

function ScrollParagraph({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const element = ref.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const progress =
        (window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.6 + rect.height);
      const letters = element.querySelectorAll<HTMLElement>("[data-letter]");
      letters.forEach((letter, index) => {
        const opacity = motion.matches
          ? 1
          : Math.min(1, Math.max(0.35, (progress - (index / letters.length) * 0.5) * 3));
        letter.style.opacity = String(opacity);
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <p ref={ref}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true">
        {children.split(/(\s+)/).map((word, i) => (
          <span key={i} className="studio-word">
            {Array.from(word).map((letter, j) => (
              <span data-letter key={j}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    </p>
  );
}

const PROPS = [
  [192, 108, 660, 844],
  [232, 1176, 592, 760],
  [1180, 96, 692, 860],
  [1224, 1148, 616, 800],
];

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
      className="studio-about"
    >
      <div className="studio-props" aria-hidden="true">
        {PROPS.map(([x, y, w, h], index) => (
          <div
            key={index}
            className={`studio-prop studio-prop-${index}`}
            style={{ aspectRatio: `${w} / ${h}` }}
          >
            <img
              src={propsImage}
              alt=""
              loading="lazy"
              style={{
                width: `${(2048 / w) * 100}%`,
                maxWidth: "none",
                left: `${(-x / w) * 100}%`,
                top: `${(-y / h) * 100}%`,
              }}
            />
          </div>
        ))}
      </div>
      <div className="studio-content">
        <div className={`reveal reveal-delay-1 ${visible ? "is-visible" : ""}`}>
          <h2 className="studio-heading">About ShubVer Labs</h2>
          <AboutDragon />
          <h3 className="studio-mission">
            Helping Local Businesses Build a <span>Stronger Digital Presence.</span>
          </h3>

          <div className="about-body mt-7 space-y-5 text-base leading-relaxed md:text-[17px]">
            <ScrollParagraph>
              {
                "ShubVer Labs was founded with a simple belief: businesses deserve websites that are built around their goals—not generic templates."
              }
            </ScrollParagraph>
            <ScrollParagraph>
              {
                "Instead of focusing only on design, we begin by understanding the business, its customers, and what success looks like. This allows us to create websites that are meaningful, professional, and built to support long-term growth."
              }
            </ScrollParagraph>
          </div>

          <blockquote className="about-quote mt-9 rounded-2xl border-l-2 border-primary/70 py-2 pl-6 pr-4">
            <Quote size={16} strokeWidth={1.6} className="mb-2 text-primary" aria-hidden />
            <p className="font-[family-name:var(--font-display)] text-xl leading-snug italic md:text-2xl">
              “Every successful website begins with understanding the business behind it.”
            </p>
          </blockquote>

          <div className="studio-founder about-card mt-10 rounded-2xl p-7 transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1">
            <FounderPortrait />
            <div className="studio-founder-copy">
              <p className="about-muted text-xs font-medium uppercase tracking-[0.2em]">
                Meet the Founder
              </p>
              <h3 className="mt-3 text-2xl tracking-tight">Shubham Vernela</h3>
              <ul className="about-muted mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                <li>Computer Science Student</li>
                <li aria-hidden className="opacity-40">
                  •
                </li>
                <li>Web Developer</li>
                <li aria-hidden className="opacity-40">
                  •
                </li>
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
      </div>
    </section>
  );
}
