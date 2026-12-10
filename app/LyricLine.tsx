"use client";

import { useEffect, useState } from "react";

const LINES = [
  "Verse 1: still being written.",
  "Chorus: coming soon.",
  "Bridge: under construction.",
  "Final mix: almost there.",
];

// Types each line out, holds it, deletes it, then moves to the next.
export default function LyricLine() {
  const [text, setText] = useState(LINES[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let line = 0;
    let length = LINES[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const full = LINES[line];
      if (deleting && length === 0) {
        deleting = false;
        line = (line + 1) % LINES.length;
        timer = setTimeout(step, 350);
        return;
      }
      if (!deleting && length === full.length) {
        deleting = true;
        timer = setTimeout(step, 1900);
        return;
      }
      length += deleting ? -1 : 1;
      setText(LINES[line].slice(0, length));
      timer = setTimeout(step, deleting ? 28 : 60);
    };

    timer = setTimeout(step, 1900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <p className="font-mono text-sm sm:text-base" aria-label={LINES[0]}>
      <span aria-hidden="true">
        {text}
        <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent" />
      </span>
    </p>
  );
}
