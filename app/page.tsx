import LyricLine from "./LyricLine";

// Two bars of quarter notes: x along the staff, y on a line or space (staff lines sit at 20, 32, 44, 56, 68).
const NOTES = [
  { x: 130, y: 62 }, { x: 200, y: 56 }, { x: 270, y: 50 }, { x: 340, y: 38 },
  { x: 470, y: 44 }, { x: 540, y: 32 }, { x: 610, y: 50 }, { x: 680, y: 62 },
];
const STAFF_LINES = [20, 32, 44, 56, 68];

function Staff() {
  return (
    <svg viewBox="0 0 800 110" className="w-full" role="img" aria-label="Notes being written on a music staff">
      {STAFF_LINES.map((y, i) => (
        <line key={y} x1="0" x2="800" y1={y} y2={y} className="staff-line" stroke="currentColor" strokeWidth="1.2" style={{ animationDelay: `${i * 0.12}s` }} />
      ))}
      {/* time signature and bar lines */}
      <g fontFamily="var(--font-serif), Georgia, serif" fontSize="33" fill="currentColor" textAnchor="middle">
        <text x="40" y="43">4</text>
        <text x="40" y="67">4</text>
      </g>
      <g stroke="currentColor">
        <line x1="1" x2="1" y1="20" y2="68" strokeWidth="1.5" />
        <line x1="405" x2="405" y1="20" y2="68" strokeWidth="1.2" />
        <line x1="788" x2="788" y1="20" y2="68" strokeWidth="1.2" />
        <line x1="797" x2="797" y1="20" y2="68" strokeWidth="5" />
      </g>
      {NOTES.map(({ x, y }) => {
        const up = y >= 44; // stem direction follows engraving convention
        return (
          <g key={x} className="note" fill="currentColor" stroke="currentColor" style={{ animationDelay: `${((x - 90) / 630) * 8}s` }}>
            <ellipse cx={x} cy={y} rx="7.4" ry="5.2" transform={`rotate(-20 ${x} ${y})`} stroke="none" />
            <line x1={up ? x + 6.6 : x - 6.6} x2={up ? x + 6.6 : x - 6.6} y1={y} y2={up ? y - 33 : y + 33} strokeWidth="1.5" />
          </g>
        );
      })}
      <line className="playhead" x1="0" x2="0" y1="8" y2="80" stroke="var(--color-accent)" strokeWidth="1.5" />
    </svg>
  );
}

function Metronome() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M9 3 H15 L19 22 H5 Z" />
      <path d="M6.2 17 H17.8" />
      <g className="metronome-arm">
        <path d="M12 21 V5" stroke="var(--color-accent)" />
        <rect x="10.4" y="8" width="3.2" height="2.6" fill="var(--color-accent)" stroke="none" />
      </g>
    </svg>
  );
}

export default function UnderConstruction() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 py-8 sm:px-10 sm:py-10">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink pb-4 font-mono text-xs uppercase tracking-[0.14em] sm:text-sm">
        <span className="font-medium">DMS Publishing</span>
        <span>Lyrics · Composition · Sync</span>
      </header>

      <div className="flex flex-1 flex-col justify-center gap-8 py-12">
        <p className="flex items-center gap-3 text-xl italic sm:text-2xl">
          <Metronome />
          <span>Under construction</span>
        </p>

        <h1 className="text-6xl leading-[0.95] sm:text-8xl">We’re tuning up.</h1>

        <Staff />

        <LyricLine />

        <p className="max-w-xl text-xl leading-snug sm:text-2xl">
          Our new website is on its way. DMS Publishing manages music publishing for lyricists, composers and
          musicians, including sync.
        </p>
      </div>

      <footer className="border-t border-ink pt-4 font-mono text-xs">© DMS Publishing. All rights reserved.</footer>
    </main>
  );
}
