"use client";

import { motion } from "framer-motion";

/**
 * anime.js-style animation timeline / scrubber bar.
 * A row of tick marks with a playhead that sweeps across on a loop —
 * mimicking the seekbar on the anime.js homepage.
 */
export default function AnimeTimeline({
  ticks = 48,
  className = "",
}: {
  ticks?: number;
  className?: string;
}) {
  return (
    <div
      className={`relative flex h-7 items-center gap-[3px] rounded-md border border-line bg-background/50 px-2 backdrop-blur-sm ${className}`}
      aria-hidden="true"
    >
      {/* tick marks */}
      {Array.from({ length: ticks }).map((_, i) => {
        const major = i % 4 === 0;
        return (
          <span
            key={i}
            className="w-px shrink-0"
            style={{
              height: major ? 14 : 7,
              background: "#2dd4bf",
              opacity: major ? 0.5 : 0.22,
            }}
          />
        );
      })}

      {/* sweeping playhead */}
      <motion.span
        initial={{ left: "4%" }}
        animate={{ left: ["4%", "96%", "4%"] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full"
        style={{
          background: "#2dd4bf",
          boxShadow: "0 0 10px #2dd4bf, 0 0 20px #2dd4bf88",
        }}
      />

      {/* time label */}
      <span className="absolute -top-5 left-0 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
        timeline
      </span>
    </div>
  );
}
