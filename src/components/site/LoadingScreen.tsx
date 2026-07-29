import * as React from "react";

/**
 * Minimal branded loading veil — wordmark + fade, no spinner.
 * Fades out once the page is ready, then unmounts.
 */
export function LoadingScreen() {
  const [done, setDone] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  React.useEffect(() => {
    const finish = () => setDone(true);
    const t = window.setTimeout(finish, 750);
    window.addEventListener("load", finish);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", finish);
    };
  }, []);

  React.useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setHidden(true), 700);
    return () => window.clearTimeout(t);
  }, [done]);

  if (hidden) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
        done ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="loader-mark flex flex-col items-center gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-primary font-[family-name:var(--font-display)] text-2xl leading-none text-primary-foreground">
          S
        </span>
        <span className="text-[13px] font-medium tracking-tight text-foreground/80">
          ShubVer <span className="text-muted-foreground">Labs</span>
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em] text-foreground/35">
          Understanding businesses
        </span>
      </div>
    </div>
  );
}
