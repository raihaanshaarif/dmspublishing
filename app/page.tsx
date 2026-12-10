import LyricLine from "./LyricLine";
import Staff from "./Staff";

function Metronome() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M9 3 H15 L19 22 H5 Z" />
      <path d="M6.2 17 H17.8" />
      <g className="metronome-arm">
        <path d="M12 21 V5" stroke="var(--accent)" />
        <rect x="10.4" y="8" width="3.2" height="2.6" fill="var(--accent)" stroke="none" />
      </g>
    </svg>
  );
}

const TICKER = ["Lyricists", "Composers", "Lyrics", "Composition", "Performance Royalties", "Mechanical Royalties"];

export default function UnderConstruction() {
  return (
    <main className="flex flex-1 flex-col">
      <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-5 font-mono text-xs uppercase tracking-[0.14em] sm:px-10">
        <span className="font-medium">DMS Publishing</span>
        <span className="flex items-center gap-2.5">
          <Metronome />
          Under construction
        </span>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 content-center gap-x-12 gap-y-10 px-6 py-10 sm:px-10 lg:grid-cols-12">
        <h1 aria-label="We’re tuning up." className="text-[clamp(3.25rem,12vw,10rem)] font-bold leading-[0.9] tracking-[-0.045em] lg:col-span-12">
          {["We’re", "tuning", "up."].map((word, i) => (
            <span key={word} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] pr-[0.22em] align-bottom">
              <span className={`rise ${i === 1 ? "text-accent" : ""}`} style={{ animationDelay: `${i * 0.12}s` }}>
                {word}
              </span>
            </span>
          ))}
        </h1>

        <div className="lg:col-span-7">
          <Staff />
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
          <p className="text-lg leading-snug sm:text-xl">
            Our new website is on its way. DMS Publishing manages music publishing for lyricists and
            composers.
          </p>
          <LyricLine />
        </div>
      </div>

      <div aria-hidden="true" className="overflow-hidden border-y border-ink py-3">
        <div className="ticker flex w-max font-mono text-xs uppercase tracking-[0.2em] sm:text-sm">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0">
              {[...TICKER, ...TICKER].map((word, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-6">{word}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <footer className="mx-auto w-full max-w-6xl px-6 py-4 font-mono text-xs sm:px-10">
        © DMS Publishing. All rights reserved.
      </footer>
    </main>
  );
}
