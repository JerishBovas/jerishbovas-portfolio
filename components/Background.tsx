export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base wash */}
      <div className="absolute inset-0 bg-[var(--color-ink)]" />

      {/* Aurora blobs */}
      <div className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-brand-600/25 blur-[120px] animate-aurora" />
      <div
        className="absolute top-1/3 -right-40 h-[38rem] w-[38rem] rounded-full bg-cyan-500/15 blur-[130px] animate-aurora"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute bottom-[-12rem] left-1/4 h-[34rem] w-[34rem] rounded-full bg-indigo-600/14 blur-[130px] animate-aurora"
        style={{ animationDelay: "-11s" }}
      />

      {/* Dotted grid */}
      <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      {/* Top + bottom vignettes */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent" />
    </div>
  );
}
