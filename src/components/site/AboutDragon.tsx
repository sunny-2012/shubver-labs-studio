import { useEffect, useRef } from "react";
import dragonHead from "@/assets/about/dragon-head.png";

export function AboutDragon() {
  const frame = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const element = frame.current!;
    const portrait = image.current!;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    function reset() {
      portrait.style.transition = "transform 0.6s ease-in-out";
      portrait.style.transform = "translate3d(0, 0, 0)";
    }
    function move(event: PointerEvent) {
      if (reducedMotion.matches || !finePointer.matches || event.pointerType === "touch") {
        reset();
        return;
      }
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - (bounds.left + bounds.width / 2);
      const y = event.clientY - (bounds.top + bounds.height / 2);
      if (Math.abs(x) > bounds.width / 2 + 150 || Math.abs(y) > bounds.height / 2 + 150) {
        reset();
        return;
      }
      portrait.style.transition = "transform 0.3s ease-out";
      portrait.style.transform = `translate3d(${x / 3}px, ${y / 3}px, 0)`;
    }
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    reducedMotion.addEventListener("change", reset);
    finePointer.addEventListener("change", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);
      document.documentElement.removeEventListener("pointerleave", reset);
      reducedMotion.removeEventListener("change", reset);
      finePointer.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={frame} className="studio-dragon" aria-hidden="true">
      <img ref={image} src={dragonHead} alt="" width={1920} height={2160} loading="lazy" />
    </div>
  );
}
