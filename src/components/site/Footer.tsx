import { useEffect, useRef, useState } from "react";
import meadowVideo from "@/assets/footer/meadow.mp4";
import meadowPoster from "@/assets/footer/meadow.webp";
import "./meadow-footer.css";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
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
  const [service, setService] = useState<string | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const element = video.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (visible && !motion.matches && !document.hidden) {
        void element.play().catch(() => {});
      } else {
        element.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      element.pause();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <footer className="meadow-footer">
      <div className="meadow-stage" aria-hidden="true">
        <video
          ref={video}
          src={meadowVideo}
          poster={meadowPoster}
          muted
          loop
          playsInline
          preload="none"
        />
      </div>
      <p className="meadow-wordmark" aria-hidden="true">
        Shubver Labs
      </p>
      <div className="meadow-fog" aria-hidden="true" />
      <div className="meadow-content">
        <div className="meadow-brand">
          <a className="meadow-logo" href="#home" aria-label="Shubver Labs home">
            <img
              className="meadow-mark"
              src="/shubver%20favicon.png"
              alt=""
              aria-hidden="true"
              width={30}
              height={30}
            />{" "}
            Shubver Labs
          </a>
          <p className="meadow-quote">“We understand businesses before we build websites.”</p>
          <p className="meadow-location">
            <MapPin size={14} strokeWidth={1.6} aria-hidden /> India
          </p>
          <a href="#contact" className="meadow-cta">
            Contact <span aria-hidden="true">→</span>
          </a>
          <p className="meadow-copy">© 2026 ShubVer Labs. All Rights Reserved.</p>
          <p className="meadow-credit">
            Built with strategy, craftsmanship and attention to detail.
          </p>
        </div>
        <nav className="meadow-column" aria-label="Footer navigation">
          <h2>Navigation</h2>
          <ul>
            {NAV.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="meadow-column">
          <h2>Services</h2>
          <ul>
            {SERVICES.map((service) => (
              <li key={service}>
                <button
                  type="button"
                  className="meadow-service"
                  onClick={() => setService(service)}
                >
                  {service}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <nav className="meadow-column meadow-socials" aria-label="Social links">
          <ul>
            {SOCIALS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon size={15} strokeWidth={1.6} aria-hidden />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <Dialog open={service !== null} onOpenChange={(open) => !open && setService(null)}>
        <DialogContent>
          <DialogTitle>Coming soon</DialogTitle>
          <DialogDescription>{service}</DialogDescription>
        </DialogContent>
      </Dialog>
    </footer>
  );
}
