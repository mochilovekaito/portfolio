"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { profile, skills } from "@/lib/data";

type Tok = { t: string; c: string };

const KW = "text-accent-soft"; // keywords / booleans
const ID = "text-bone"; // identifiers / keys
const STR = "text-accent"; // strings
const PN = "text-faint"; // punctuation

const stack = skills[0].items.slice(0, 3);

const code: Tok[][] = [
  [
    { t: "const ", c: KW },
    { t: "developer", c: ID },
    { t: " = ", c: PN },
    { t: "{", c: PN },
  ],
  [
    { t: "  name", c: ID },
    { t: ": ", c: PN },
    { t: `"${profile.name}"`, c: STR },
    { t: ",", c: PN },
  ],
  [
    { t: "  role", c: ID },
    { t: ": ", c: PN },
    { t: `"${profile.role}"`, c: STR },
    { t: ",", c: PN },
  ],
  [
    { t: "  location", c: ID },
    { t: ": ", c: PN },
    { t: `"${profile.location}"`, c: STR },
    { t: ",", c: PN },
  ],
  [
    { t: "  stack", c: ID },
    { t: ": [", c: PN },
    { t: stack.map((s) => `"${s}"`).join(", "), c: STR },
    { t: "],", c: PN },
  ],
  [
    { t: "  available", c: ID },
    { t: ": ", c: PN },
    { t: "true", c: KW },
    { t: ",", c: PN },
  ],
  [
    { t: "}", c: PN },
    { t: ";", c: PN },
  ],
];

// precompute per-line character ranges over the full document
const lineLengths = code.map((line) =>
  line.reduce((n, tok) => n + tok.t.length, 0)
);
const lineStarts: number[] = [];
let running = 0;
for (const len of lineLengths) {
  lineStarts.push(running);
  running += len;
}
const TOTAL = running;

const TYPE_MS = 26; // per character
const HOLD_MS = 2800; // pause when complete before looping

export default function CodeCard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, margin: "-80px" });
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    let count = 0;
    let phase: "typing" | "holding" = "typing";
    let holdUntil = 0;
    let last = performance.now();
    let acc = 0;

    const loop = (now: number) => {
      if (phase === "typing") {
        acc += now - last;
        last = now;
        const add = Math.floor(acc / TYPE_MS);
        if (add > 0) {
          acc -= add * TYPE_MS;
          count = Math.min(count + add, TOTAL);
          setRevealed(count);
          if (count >= TOTAL) {
            phase = "holding";
            holdUntil = now + HOLD_MS;
          }
        }
      } else {
        if (now >= holdUntil) {
          phase = "typing";
          count = 0;
          setRevealed(0);
          last = now;
          acc = 0;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    last = performance.now();
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  // which line is the caret currently on
  let caretLine = code.length - 1;
  for (let i = 0; i < code.length; i++) {
    if (revealed <= lineStarts[i] + lineLengths[i]) {
      caretLine = i;
      break;
    }
  }

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-xl border border-line bg-[#0d0d0f] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]"
    >
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-line" />
            <span className="h-2.5 w-2.5 rounded-full border border-line" />
            <span className="h-2.5 w-2.5 rounded-full border border-line" />
          </span>
          <span className="font-mono text-[11px] text-muted">developer.ts</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-label text-faint">
          TS
        </span>
      </div>

      {/* code body */}
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-7">
        <code>
          {code.map((line, li) => {
            const start = lineStarts[li];
            let acc = start;
            return (
              <div key={li} className="flex whitespace-pre">
                <span className="mr-5 inline-block w-4 select-none text-right text-faint/50">
                  {li + 1}
                </span>
                <span className="min-h-[1.75em]">
                  {line.map((tok, ti) => {
                    const tokStart = acc;
                    const visible = Math.max(
                      0,
                      Math.min(revealed - tokStart, tok.t.length)
                    );
                    acc += tok.t.length;
                    return (
                      <span key={ti} className={tok.c}>
                        {tok.t.slice(0, visible)}
                      </span>
                    );
                  })}
                  {li === caretLine && (
                    <span className="ml-px inline-block h-[1.05em] w-[7px] translate-y-[2px] animate-pulse bg-accent align-middle" />
                  )}
                </span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
