import { Monitor, Smartphone, Tablet } from "lucide-react";

type Variant = "desktop" | "tablet" | "mobile";

/**
 * A synthetic "live website" rendered at the device's own viewport rules.
 * The hero image fills the screen edge-to-edge and the content below it
 * reflows per device, so nothing is letterboxed, stretched or cropped.
 */
function MockSite({
  variant,
  image,
  name,
  accentWords,
}: {
  variant: Variant;
  image: string;
  name: string;
  accentWords: string[];
}) {
  const isMobile = variant === "mobile";
  const isDesktop = variant === "desktop";

  const pad = isDesktop ? "px-4 py-3" : isMobile ? "px-2 py-2" : "px-3 py-2.5";
  const gap = isDesktop ? "gap-3" : "gap-2";
  const heroRatio = isDesktop
    ? "aspect-[16/7]"
    : variant === "tablet"
      ? "aspect-[4/3]"
      : "aspect-[4/5]";

  const Bar = ({ w, h = "h-1.5" }: { w: string; h?: string }) => (
    <span className={`block ${h} ${w} rounded-full bg-[#2c3242]/60`} />
  );

  return (
    <div className="w-full bg-[#f7f6f3] text-[#1a1f2b]">
      {/* nav */}
      <div
        className={`flex items-center justify-between border-b border-[#1a1f2b]/10 bg-white/80 ${pad}`}
      >
        <span className="text-[7px] font-semibold uppercase tracking-[0.18em] md:text-[9px]">
          {name}
        </span>
        {isMobile ? (
          <span className="flex flex-col gap-[2px]">
            <span className="block h-[1.5px] w-3 rounded bg-[#1a1f2b]/70" />
            <span className="block h-[1.5px] w-3 rounded bg-[#1a1f2b]/70" />
          </span>
        ) : (
          <span className="flex items-center gap-2">
            {accentWords.map((w) => (
              <span
                key={w}
                className="text-[6px] uppercase tracking-[0.14em] text-[#1a1f2b]/55 md:text-[8px]"
              >
                {w}
              </span>
            ))}
            <span className="rounded-full bg-[#FFE08C] px-2 py-[3px] text-[6px] font-semibold md:text-[8px]">
              Book
            </span>
          </span>
        )}
      </div>

      {/* hero */}
      <div className={`relative ${heroRatio} w-full overflow-hidden`}>
        <img
          src={image}
          alt=""
          aria-hidden
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f2b]/70 via-[#1a1f2b]/10 to-transparent" />
        <div className={`absolute inset-x-0 bottom-0 ${pad}`}>
          <span className="block text-[8px] font-semibold leading-tight text-white md:text-[12px]">
            {name}
          </span>
          <span className="mt-1 block h-1 w-1/2 rounded-full bg-white/45" />
        </div>
      </div>

      {/* content */}
      <div className={`${pad} flex flex-col ${gap}`}>
        <div className="space-y-1.5">
          <Bar w="w-2/3" h="h-2" />
          <Bar w="w-full" />
          <Bar w="w-5/6" />
        </div>

        <div
          className={`grid ${gap} ${isMobile ? "grid-cols-1" : isDesktop ? "grid-cols-3" : "grid-cols-2"}`}
        >
          {[0, 1, 2].slice(0, isMobile ? 2 : 3).map((i) => (
            <div
              key={i}
              className="space-y-1.5 rounded-lg bg-white p-2 shadow-[0_6px_18px_-12px_rgba(26,31,43,0.5)]"
            >
              <span className="block h-1.5 w-1.5 rounded-full bg-[#FFE08C]" />
              <Bar w="w-3/4" />
              <Bar w="w-full" />
              <Bar w="w-2/3" />
            </div>
          ))}
        </div>

        <div
          className={`grid ${gap} ${isMobile ? "grid-cols-2" : "grid-cols-4"}`}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="aspect-square overflow-hidden rounded-md bg-[#e7e4dd]"
            >
              <img
                src={image}
                alt=""
                aria-hidden
                loading="lazy"
                className="h-full w-full object-cover opacity-90"
                style={{ objectPosition: `${20 + i * 18}% center` }}
              />
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-[#1a1f2b] p-2.5">
          <Bar w="w-1/2" h="h-1.5" />
          <span className="mt-2 block h-3 w-12 rounded-full bg-[#FFE08C]" />
        </div>
      </div>
    </div>
  );
}

function Screen({
  variant,
  image,
  name,
  accentWords,
  duration,
}: {
  variant: Variant;
  image: string;
  name: string;
  accentWords: string[];
  duration: number;
}) {
  return (
    <div className="device-screen h-full w-full overflow-hidden bg-[#f7f6f3]">
      <div
        className="device-scroll"
        style={{ animationDuration: `${duration}s` }}
      >
        <MockSite
          variant={variant}
          image={image}
          name={name}
          accentWords={accentWords}
        />
      </div>
    </div>
  );
}

export function DevicePreview({
  image,
  name,
}: {
  image: string;
  name: string;
}) {
  const words = ["Home", "About", "Work"];

  return (
    <div className="flex flex-col items-center gap-8 rounded-3xl border border-white/[0.07] bg-white/[0.02] p-5 md:p-8 lg:flex-row lg:items-end lg:justify-center lg:gap-7">
      {/* Desktop */}
      <figure className="w-full min-w-0 lg:flex-1">
        <div className="rounded-t-xl border border-white/12 border-b-0 bg-[#20252f] px-3 py-2">
          <div className="flex items-center gap-3">
            <span className="flex shrink-0 gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#ff5f57]/80" />
              <span className="h-2 w-2 rounded-full bg-[#febc2e]/80" />
              <span className="h-2 w-2 rounded-full bg-[#28c840]/80" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-white/[0.07] px-2.5 py-1 text-[10px] text-foreground/45">
              {name.toLowerCase().replace(/\s+/g, "")}.com
            </span>
          </div>
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-b-xl border border-white/12 shadow-[var(--shadow-soft)]">
          <Screen
            variant="desktop"
            image={image}
            name={name}
            accentWords={words}
            duration={30}
          />
        </div>
        <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground/45">
          <Monitor size={13} strokeWidth={1.6} /> Desktop
        </figcaption>
      </figure>

      <div className="flex w-full items-end justify-center gap-6 lg:w-auto">
        {/* Tablet */}
        <figure className="w-[42%] max-w-[190px] lg:w-[150px]">
          <div className="rounded-[1.1rem] border border-white/12 bg-[#20252f] p-1.5 shadow-[var(--shadow-soft)]">
            <div className="aspect-[3/4] overflow-hidden rounded-[0.7rem]">
              <Screen
                variant="tablet"
                image={image}
                name={name}
                accentWords={words}
                duration={26}
              />
            </div>
          </div>
          <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground/45">
            <Tablet size={13} strokeWidth={1.6} /> Tablet
          </figcaption>
        </figure>

        {/* Mobile */}
        <figure className="w-[30%] max-w-[130px] lg:w-[104px]">
          <div className="relative rounded-[1.3rem] border border-white/12 bg-[#20252f] p-[5px] shadow-[var(--shadow-soft)]">
            <span
              aria-hidden
              className="absolute left-1/2 top-[7px] z-10 h-[5px] w-8 -translate-x-1/2 rounded-full bg-[#12151c]"
            />
            <div className="aspect-[9/17] overflow-hidden rounded-[1rem]">
              <Screen
                variant="mobile"
                image={image}
                name={name}
                accentWords={words}
                duration={22}
              />
            </div>
          </div>
          <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-foreground/45">
            <Smartphone size={13} strokeWidth={1.6} /> Mobile
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
