import { useEffect, useRef, useState, type CSSProperties } from "react";
import mockupRestaurant from "@/assets/mockup-restaurant.png";
import mockupGym from "@/assets/mockup-gym.png";
import mockupClinic from "@/assets/mockup-clinic.png";
import { PROJECTS, type Project } from "./portfolio-data";
import { CaseStudyDialog } from "./CaseStudyDialog";
import { mountOrbit } from "./hero-orbit";
import "./hero-orbit.css";

const niches = ["Restaurants", "Cafés", "Gyms", "Clinics", "Real Estate", "Construction"];
const projectIndexes = [0, 0, 1, 2, 3, 3];
const mockups = [
  mockupRestaurant,
  mockupRestaurant,
  mockupGym,
  mockupClinic,
  PROJECTS[3].image,
  PROJECTS[3].image,
];
const books = Array.from({ length: 12 }, (_, index) => ({
  niche: niches[index % 6],
  project: PROJECTS[projectIndexes[index % 6]],
  image: index < 6 ? mockups[index % 6] : PROJECTS[projectIndexes[index % 6]].image,
  color: ["#e5d5b4", "#d9b69e", "#c8cb8c", "#b7d1d1", "#b3bba6", "#d1b49b"][index % 6],
}));

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const [grid, setGrid] = useState(false);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<Project | null>(null);
  const options = useRef({ grid, paused, active: null as number | null });
  useEffect(() => {
    options.current = { grid, paused, active: selected ? 1 : null };
  }, [grid, paused, selected]);
  useEffect(() => mountOrbit(stage.current!, () => options.current), []);

  return (
    <section id="home" className="orbit-hero" data-layout={grid ? "grid" : "orbit"}>
      <a className="hero-original-logo" href="#home" aria-label="Shubver Labs home">
        <img
          src="/shubver%20labs%20logo.png"
          alt="Shubver Labs"
          width={1774}
          height={887}
          fetchPriority="high"
        />
      </a>
      <div ref={stage} className="hero-orbit-stage" aria-label="Explore websites by business niche">
        {books.map((book, index) => (
          <button
            key={index}
            type="button"
            className="hero-book"
            aria-label={`Explore ${book.niche} — ${book.project.name}`}
            aria-haspopup="dialog"
            onClick={() => setSelected(book.project)}
            style={{ "--cover": book.color } as CSSProperties}
          >
            <span className="hero-book-back" />
            <span className="hero-book-edge" />
            <span className="hero-book-spine" aria-hidden="true">
              {book.niche}
            </span>
            <span className="hero-book-front">
              <img src={book.image} alt="" width={1024} height={768} draggable={false} />
              <span className="hero-book-title">{book.niche}</span>
              <span className="hero-book-brand">ShubVer Labs</span>
            </span>
          </button>
        ))}
      </div>
      <div className="orbit-copy">
        <p className="orbit-studio">A studio by Shubham Vernela</p>
        <h1>
          Your business deserves <em>more</em> than just a website.
        </h1>
        <p className="orbit-description">
          At ShubVer Labs, we take time to understand your business, customers, and goals before
          crafting a personalized website that helps you grow online.
        </p>
        <div className="orbit-actions">
          <a href="#contact">
            Let's Talk <span aria-hidden="true">→</span>
          </a>
          <a href="#work">View Our Work</a>
        </div>
        <p className="orbit-niches">
          We understand businesses before we build websites — for restaurants, cafés, gyms, clinics,
          real estate &amp; construction.
        </p>
      </div>
      <div className="orbit-controls">
        <button type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>
          {paused ? "Play animation" : "Pause animation"}
        </button>
        <div aria-label="Image layout" role="group">
          <button type="button" aria-pressed={!grid} onClick={() => setGrid(false)}>
            Orbit
          </button>
          <button type="button" aria-pressed={grid} onClick={() => setGrid(true)}>
            Grid
          </button>
        </div>
      </div>
      <CaseStudyDialog project={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </section>
  );
}
