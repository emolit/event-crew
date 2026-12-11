"use client";

import { useState, type CSSProperties } from "react";

const flakes = [
  [3, 3, 16, -12, 14], [6, 2, 20, -8, -8], [11, 4, 17, -4, 17],
  [15, 2, 21, -17, -12], [20, 3, 18, -9, 14], [27, 2, 17, -13, -11],
  [65, 2, 19, -5, 15], [72, 3, 18, -12, -15], [77, 2, 21, -15, 9],
  [81, 4, 15, -3, -13], [86, 2, 19, -12, 15], [89, 3, 17, -6, -12],
  [93, 2, 21, -16, 11], [97, 4, 18, -9, -15],
] as const;

export default function HomeSnow() {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div aria-hidden="true" className="home-snow pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden" data-paused={paused}>
        {flakes.map(([left, size, duration, delay, drift]) => (
          <span
            className="home-snow-flake absolute top-0 h-full"
            key={left}
            style={{
              left: `${left}%`,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
              "--snow-drift": `${drift}px`,
              "--snow-size": `${size}px`,
            } as CSSProperties}
          />
        ))}
      </div>
      <button
        aria-pressed={paused}
        className="home-snow-toggle fixed right-3 z-40 min-h-9 rounded-md border border-white/30 bg-[color:var(--foreground)] px-3 text-xs font-medium text-white hover:border-[color:var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--accent)] motion-reduce:hidden"
        onClick={() => setPaused((current) => !current)}
        type="button"
      >
        Пауза снега
      </button>
    </>
  );
}
