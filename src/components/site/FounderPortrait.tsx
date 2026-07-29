/**
 * Founder portrait frame.
 *
 * To use a real photo: drop the image into `src/assets/founder.jpg`, then
 *   import founderPhoto from "@/assets/founder.jpg";
 * and pass `src={founderPhoto}` from About.tsx. The frame, ratio and layout
 * stay exactly the same — the photo simply fills it.
 */
export function FounderPortrait({
  src,
  alt = "Shubham Vernela, founder of ShubVer Labs",
}: {
  src?: string;
  alt?: string;
}) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-primary/10 blur-3xl"
      />

      {/* gold accent ring */}
      <div className="portrait-ring relative rounded-[24px] p-[1.5px] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-1.5">
        <figure className="about-frame relative m-0 overflow-hidden rounded-[24px] p-2">
          <div className="about-frame-inner relative aspect-[4/5] w-full overflow-hidden rounded-[18px]">
            {src ? (
              <img
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                width={800}
                height={1000}
                className="portrait-fade h-full w-full object-cover object-[center_25%]"
              />
            ) : (
              <div
                role="img"
                aria-label={`${alt} — portrait placeholder`}
                className="portrait-fade grid h-full w-full place-items-center"
              >
                <div className="flex flex-col items-center gap-4">
                  <span className="about-avatar grid h-24 w-24 place-items-center rounded-full font-[family-name:var(--font-display)] text-4xl text-primary">
                    SV
                  </span>
                  <span className="about-muted text-[11px] uppercase tracking-[0.24em]">
                    Shubham Vernela
                  </span>
                </div>
              </div>
            )}
          </div>
        </figure>
      </div>

      <figcaption className="about-muted mt-4 text-center text-xs uppercase tracking-[0.2em]">
        Founder — ShubVer Labs
      </figcaption>
    </div>
  );
}
