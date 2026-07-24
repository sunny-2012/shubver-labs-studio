export function SectionPlaceholder({
  id,
  eyebrow,
  title,
}: {
  id: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <section id={id} className="border-t border-white/5 py-32">
      <div className="container-page">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">
          {eyebrow}
        </p>
        <h2 className="mt-4 max-w-2xl text-4xl leading-tight tracking-tight text-foreground/90 md:text-5xl">
          {title}
        </h2>
        <div className="mt-10 grid place-items-center rounded-3xl border border-dashed border-white/10 bg-white/[0.02] py-24 text-sm text-foreground/40">
          Coming soon
        </div>
      </div>
    </section>
  );
}
