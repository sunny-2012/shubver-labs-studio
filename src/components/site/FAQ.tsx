import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SkyTear } from "./SkyTear";
import "./sky-sections.css";
import { Reveal } from "./Reveal";

export const FAQS = [
  {
    q: "How long does a website project usually take?",
    a: "Most business websites take between 1 and 4 weeks, depending on the number of pages, the content that's ready, and how quickly feedback comes back. We agree on a realistic timeline before any work begins.",
  },
  {
    q: "Will my website work on mobile devices?",
    a: "Yes. Every website we build is designed mobile-first and tested across phones, tablets and desktops, because most local business traffic arrives on a phone.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. We start by reviewing what already works, what's losing customers, and what your competitors do well — then rebuild around your business goals rather than starting from a template.",
  },
  {
    q: "Do you help with domain and hosting?",
    a: "Yes. We guide you through choosing a domain, setting up reliable hosting, connecting email, and configuring SSL, so you never have to deal with the technical side alone.",
  },
  {
    q: "Can I update my website later?",
    a: "Yes. We can build your site so that content such as text, images, menus or offers can be updated by you, and we'll walk you through exactly how it works after launch.",
  },
  {
    q: "Do you provide support after launch?",
    a: "We stay available after launch for fixes, improvements and guidance. A website is a long-term asset, and we treat it as an ongoing partnership rather than a one-time delivery.",
  },
  {
    q: "What happens after I submit the Business Discovery Form?",
    a: "We read your answers carefully, research your market, and reply personally with initial thoughts, a recommended direction and clear next steps — before any commitment.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="sky-section sky-faq">
      <SkyTear />
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">FAQ</p>
          <h2 className="mt-4 text-4xl leading-[1.05] tracking-tight md:text-5xl">
            Questions, <span className="italic text-primary">answered.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/65">
            Clear expectations from the very first conversation. If something isn't covered here,
            ask us directly.
          </p>
        </Reveal>

        <Reveal delay={1}>
          <Accordion type="single" collapsible className="w-full">
            {FAQS.map((item, i) => (
              <AccordionItem
                key={item.q}
                value={`item-${i}`}
                className="border-b border-white/[0.07]"
              >
                <AccordionTrigger className="py-6 text-left text-base font-normal tracking-tight text-foreground/90 transition-colors duration-300 hover:text-primary hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:text-lg">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-7 pr-6 text-sm leading-relaxed text-foreground/65 md:text-base">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
