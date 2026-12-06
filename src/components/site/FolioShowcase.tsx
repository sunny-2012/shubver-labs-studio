import { useState, type CSSProperties } from "react";
import type { Project } from "./portfolio-data";
import "./folio.css";

export function FolioShowcase({
  projects,
  onSelect,
}: {
  projects: Project[];
  onSelect: (project: Project) => void;
}) {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="folio-stage">
      <p className="folio-eyebrow">Selected Work</p>
      <h2 className="folio-title">Projects</h2>
      <p className="folio-caption">Open a book. Explore a project.</p>
      <div className="folio-books" onPointerLeave={() => setActive(null)}>
        {projects.map((project, index) => {
          const distance = active === null ? Infinity : Math.abs(active - index);
          const lift = distance === 0 ? 1 : distance === 1 ? 0.22 : 0;
          return (
            <button
              key={project.id}
              type="button"
              className="folio-book"
              aria-label={`Open ${project.name} case study`}
              aria-haspopup="dialog"
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              onClick={() => onSelect(project)}
              style={
                {
                  "--lift": lift,
                  "--index": index,
                  "--book-color": ["#344b39", "#382e28", "#244957", "#51483e"][index % 4],
                } as CSSProperties
              }
            >
              <span className="folio-book-pages" aria-hidden="true" />
              <span className="folio-book-spine" aria-hidden="true">
                {project.name}
              </span>
              <span className="folio-book-cover">
                <img src={project.image} alt="" loading="lazy" width={1200} height={800} />
                <span className="folio-book-label">
                  <span className="folio-book-category">{project.category}</span>
                  <span className="folio-book-name">{project.name}</span>
                  <span className="folio-book-action">View project ↗</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
