import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import "./navigation-panel.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = document.getElementById("home");
    if (!hero) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height - 80)));
      const viewportWidth = document.documentElement.clientWidth;
      const mobile = viewportWidth <= 900;
      const initialWidth = viewportWidth / 2 - (mobile ? 18 : 24);
      const fullWidth = viewportWidth - (mobile ? 24 : 36);
      header.current?.style.setProperty(
        "--nav-width",
        `${initialWidth + (fullWidth - initialWidth) * progress}px`,
      );
      header.current?.style.setProperty("--nav-radius", `${22 - progress * 4}px`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(hero);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <header ref={header} className="panel-header">
      <nav className="panel-desktop" aria-label="Main navigation">
        <div
          className="panel-links"
          onPointerLeave={() => setHovered(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null);
          }}
        >
          {[...NAV_LINKS, { label: "Let's Talk", href: "#contact" }].map(
            ({ label, href }, index) => (
              <a
                key={label}
                href={href}
                className={index === NAV_LINKS.length ? "panel-talk" : undefined}
                data-active={hovered === index}
                style={
                  {
                    "--neighbor-shift":
                      hovered === null || hovered === index
                        ? "0px"
                        : index < hovered
                          ? "-4px"
                          : "4px",
                  } as CSSProperties
                }
                onPointerEnter={() => setHovered(index)}
                onFocus={() => setHovered(index)}
              >
                <span>{label}</span>
                {index === NAV_LINKS.length && <span aria-hidden="true">↗</span>}
              </a>
            ),
          )}
        </div>
      </nav>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button className="panel-menu" type="button">
            Menu
          </button>
        </DialogTrigger>
        <DialogContent className="panel-mobile-dialog">
          <div className="panel-mobile-top">
            <DialogTitle>Shubver Labs</DialogTitle>
            <DialogClose asChild>
              <button type="button">Close</button>
            </DialogClose>
          </div>
          <DialogDescription className="sr-only">Main navigation</DialogDescription>
          <nav aria-label="Mobile navigation">
            {NAV_LINKS.map(({ label, href }) => (
              <a key={label} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)}>
              Let's Talk ↗
            </a>
          </nav>
        </DialogContent>
      </Dialog>
    </header>
  );
}
