"use client";

import { skills } from "@/lib/data";

export default function Marquee() {
  const items = skills.flatMap((g) => g.items);
  // duplicate the list so the loop is seamless
  const loop = [...items, ...items];

  return (
    <div className="group relative overflow-hidden border-y border-line py-5">
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

      <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center whitespace-nowrap"
          >
            <span className="font-serif text-xl font-light italic text-muted">
              {item}
            </span>
            <span className="mx-8 inline-block h-1 w-1 rounded-full bg-accent/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
