import { DiscoveryForm } from "./DiscoveryForm";
import { SkyTear } from "./SkyTear";
import "./sky-sections.css";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="sky-section sky-contact">
      <SkyTear mode="night" />
      <div className="container-page relative">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
            Business Discovery
          </p>
          <h2 className="mt-4 max-w-3xl text-4xl leading-[1.05] tracking-tight md:text-5xl">
            Let's understand your business <span className="italic text-primary">first.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/65 md:text-lg">
            A short, thoughtful conversation instead of a quotation form. Answer a few questions and
            we'll come back with a considered point of view on what your website should do for you.
          </p>
        </Reveal>

        <Reveal delay={1} className="mt-12">
          <DiscoveryForm />
        </Reveal>
      </div>
    </section>
  );
}
