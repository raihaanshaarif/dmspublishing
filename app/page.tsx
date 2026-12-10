export default function UnderConstruction() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
      {/* soft brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[42rem] w-[42rem] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #e2302f 0%, #8a2a8c 45%, transparent 70%)" }}
      />

      <div className="relative flex flex-col items-center">
        <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">DMS Publishing</p>

        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em]">
          <span className="pulse-dot h-2 w-2 rounded-full bg-brand-red" />
          Under construction
        </p>

        <h1 className="mt-6 max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-5xl">
          Our new website is on its way.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
          DMS Publishing manages music publishing for lyricists, composers and musicians, including sync.
          Please check back soon.
        </p>

        <div
          role="presentation"
          className="mt-10 h-1.5 w-64 max-w-full overflow-hidden rounded-full bg-white/10"
        >
          <div
            className="progress-slide h-full w-2/5 rounded-full"
            style={{ background: "linear-gradient(90deg, #ff5a4e, #c46bcb)" }}
          />
        </div>
      </div>

      <footer className="absolute bottom-6 text-xs text-ivory/60">
        © DMS Publishing. All rights reserved.
      </footer>
    </main>
  );
}
