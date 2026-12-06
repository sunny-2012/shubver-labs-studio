import { useEffect, useRef, useState } from "react";
import { ArrowDown, BookOpen } from "lucide-react";
import { covers, sheetHeight, sheetImages, sheetWidth } from "./folio-covers";
import type { mountFolioScene } from "./folio-scene";
import "./folio.css";

export function FolioShowcase() {
  const stage = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const scene = useRef<ReturnType<typeof mountFolioScene>>(undefined);

  useEffect(() => {
    if (!stage.current || !canvas.current) return;
    const element = stage.current;
    const surface = canvas.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cancelled = false;

    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || reducedMotion.matches) return;
      observer.disconnect();
      try {
        const { mountFolioScene } = await import("./folio-scene");
        if (cancelled || reducedMotion.matches) return;
        scene.current = mountFolioScene(
          element,
          surface,
          () => setReady(true),
          () => {
            if (!cancelled) setReady(false);
          },
        );
      } catch (error) {
        if (!cancelled) setReady(false);
        console.warn("Folio could not initialize WebGL.", error);
      }
    });

    function updateMotion() {
      if (reducedMotion.matches) {
        scene.current?.dispose();
        scene.current = undefined;
        setReady(false);
        setPlaying(true);
      } else {
        observer.observe(element);
      }
    }

    observer.observe(element);
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      cancelled = true;
      observer.disconnect();
      reducedMotion.removeEventListener("change", updateMotion);
      scene.current?.dispose();
      scene.current = undefined;
    };
  }, []);

  return (
    <article ref={stage} className="folio-stage" aria-labelledby="folio-title" data-playing={ready}>
      <header className="folio-header">
        <div className="folio-imprint">
          <span className="folio-mark" aria-hidden="true">
            <BookOpen size={17} strokeWidth={1.5} />
          </span>
          <span>Independent press &amp; bookshop</span>
        </div>
        <a className="folio-link" href="#work-projects">
          More projects <ArrowDown size={14} aria-hidden="true" />
        </a>
      </header>

      <h3 id="folio-title" className="folio-title">
        Folio
      </h3>
      <p className="folio-caption">An interactive bookshop concept</p>

      <div className="folio-books" aria-hidden="true" hidden={ready}>
        {covers.slice(0, 14).map((cover, index) => (
          <span
            key={index}
            style={{
              backgroundImage: `url("${sheetImages[cover.sheetIndex]}")`,
              backgroundSize: `${(100 * sheetWidth) / cover.width}% ${(100 * sheetHeight) / cover.height}%`,
              backgroundPosition: `${(100 * cover.x) / (sheetWidth - cover.width)}% ${(100 * cover.y) / (sheetHeight - cover.height)}%`,
              right: `calc(var(--book-step) * ${index} - var(--book-peek))`,
              bottom: `calc(var(--book-rise) * ${index} - var(--book-base))`,
              zIndex: 14 - index,
              borderLeftColor: cover.color,
            }}
          />
        ))}
      </div>
      <canvas ref={canvas} className="folio-canvas" hidden={!ready} aria-hidden="true" />
      {ready && (
        <button
          type="button"
          className="folio-motion"
          onClick={() => {
            scene.current?.setPlaying(!playing);
            setPlaying(!playing);
          }}
        >
          {playing ? "Pause animation" : "Play animation"}
        </button>
      )}
    </article>
  );
}
