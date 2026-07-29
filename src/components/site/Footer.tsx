import { Github, Instagram, Linkedin, MapPin, MessageCircle } from "lucide-react";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  "Business Websites",
  "Landing Pages",
  "Website Redesigns",
  "Portfolio Websites",
  "Maintenance & Support",
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com", Icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "WhatsApp", href: "https://wa.me/", Icon: MessageCircle },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16 lg:py-20">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary font-[family-name:var(--font-display)] text-lg leading-none text-primary-foreground">
                S
              </span>
              <span className="text-[15px] font-medium tracking-tight text-foreground">
                ShubVer <span className="text-muted-foreground">Labs</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm font-[family-name:var(--font-display)] text-xl italic leading-snug text-foreground/80">
              “We understand businesses before we build websites.”
            </p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-foreground/50">
              <MapPin size={14} strokeWidth={1.6} aria-hidden /> India
            </p>

            <ul className="mt-6 flex flex-wrap gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-foreground/65 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    <Icon size={17} strokeWidth={1.6} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="nav-link text-sm text-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s} className="text-sm text-foreground/60">
                  {s}
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-5 py-2.5 text-sm font-medium text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              Contact <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-8 text-xs text-foreground/40 md:flex-row">
          <span>© 2026 ShubVer Labs. All Rights Reserved.</span>
          <span>Built with strategy, craftsmanship and attention to detail.</span>
        </div>
      </div>
    </footer>
  );
}
