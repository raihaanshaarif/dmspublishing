"use client";

import { useRef, useState } from "react";

// Two bars of quarter notes. y is the position on the staff (lines at 20, 32, 44, 56, 68); hz is that pitch in treble clef.
const NOTES = [
  { x: 130, y: 62, hz: 349.23 }, { x: 200, y: 56, hz: 392.0 }, { x: 270, y: 50, hz: 440.0 }, { x: 340, y: 38, hz: 523.25 },
  { x: 470, y: 44, hz: 493.88 }, { x: 540, y: 32, hz: 587.33 }, { x: 610, y: 50, hz: 440.0 }, { x: 680, y: 62, hz: 349.23 },
];
const STAFF_LINES = [20, 32, 44, 56, 68];
const LOOP_SECONDS = 8;
// Seconds into the loop at which the playhead reaches x (must match the playhead keyframes in globals.css).
const timeAt = (x: number) => ((x - 90) / 630) * LOOP_SECONDS;

export default function Staff() {
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  const play = () => {
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const start = ctx.currentTime + 0.05;
    for (const { x, hz } of NOTES) {
      const t = start + timeAt(x);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = hz;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.22, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1);
    }
    setRun((r) => r + 1); // restarts the staff animation so the playhead lines up with the sound
    setPlaying(true);
    setTimeout(() => setPlaying(false), LOOP_SECONDS * 1000);
  };

  return (
    <div className="flex flex-col gap-4">
      <svg key={run} viewBox="0 0 800 96" className="w-full" role="img" aria-label="Notes being written on a music staff">
        {STAFF_LINES.map((y, i) => (
          <line key={y} x1="0" x2="800" y1={y} y2={y} className="staff-line" stroke="currentColor" strokeWidth="1.2" style={{ animationDelay: `${i * 0.12}s` }} />
        ))}
        <g fontFamily="var(--font-display), system-ui, sans-serif" fontWeight="700" fontSize="30" fill="currentColor" textAnchor="middle">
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
            <g key={x} className="note" fill="currentColor" stroke="currentColor" style={{ animationDelay: `${timeAt(x)}s` }}>
              <ellipse cx={x} cy={y} rx="7.4" ry="5.2" transform={`rotate(-20 ${x} ${y})`} stroke="none" />
              <line x1={up ? x + 6.6 : x - 6.6} x2={up ? x + 6.6 : x - 6.6} y1={y} y2={up ? y - 33 : y + 33} strokeWidth="1.5" />
            </g>
          );
        })}
        <line className="playhead" x1="0" x2="0" y1="8" y2="80" stroke="var(--accent)" strokeWidth="1.5" />
      </svg>

      <button
        type="button"
        onClick={play}
        disabled={playing}
        className="inline-flex min-h-11 w-fit items-center gap-2.5 border border-ink px-4 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:bg-ink hover:text-paper disabled:cursor-default disabled:opacity-60 disabled:hover:bg-transparent disabled:hover:text-ink"
      >
        <svg viewBox="0 0 12 12" className="h-3 w-3" aria-hidden="true" fill="currentColor">
          <path d="M2 1 L11 6 L2 11 Z" />
        </svg>
        {playing ? "Playing…" : "Play the tune"}
      </button>
    </div>
  );
}
