import { useState } from "react";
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
  return (
    <header className="panel-header">
      <a href="#home" className="panel-brand" aria-label="Shubham Labs home">
        Shubham Labs
      </a>
      <nav className="panel-desktop" aria-label="Main navigation">
        <div className="panel-links">
          {NAV_LINKS.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
          <a className="panel-talk" href="#contact">
            Let's Talk <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p>We understand businesses before we build websites.</p>
      </nav>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <button className="panel-menu" type="button">
            Menu
          </button>
        </DialogTrigger>
        <DialogContent className="panel-mobile-dialog">
          <div className="panel-mobile-top">
            <DialogTitle>Shubham Labs</DialogTitle>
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
