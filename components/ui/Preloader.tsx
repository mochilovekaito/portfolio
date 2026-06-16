"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "@/lib/data";

const log = [
  { p: "$", t: "npm run portfolio", accent: true },
  { p: "→", t: "loading assets", done: true },
  { p: "→", t: "compiling components", done: true },
  { p: "→", t: "optimizing animations", done: true },
  { p: "✓", t: "build complete", ok: true },
];

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let raf = 0;
    const start = performance.now();
    const duration = 1800;
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 400);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  const visibleLines = Math.min(
    log.length,
    Math.floor((count / 100) * (log.length + 0.5))
  );

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-background px-6 py-7 md:px-10 md:py-9"
        >
          {/* top meta */}
          <div className="flex items-center justify-between">
            <span className="label">{profile.name}</span>
            <span className="label">Portfolio — &rsquo;26</span>
          </div>

          {/* terminal window */}
          <div className="mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-xl border border-line bg-[#0d0d0f] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border border-line" />
                    <span className="h-2.5 w-2.5 rounded-full border border-line" />
                    <span className="h-2.5 w-2.5 rounded-full border border-line" />
                  </span>
                  <span className="font-mono text-[11px] text-muted">
                    portfolio — build
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-label text-faint">
                  zsh
                </span>
              </div>

              <div className="space-y-2 p-5 font-mono text-[13px] leading-6">
                {log.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -6 }}
                    animate={
                      i < visibleLines
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -6 }
                    }
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2"
                  >
                    <span
                      className={
                        line.ok || line.accent ? "text-accent" : "text-faint"
                      }
                    >
                      {line.p}
                    </span>
                    <span className={line.ok ? "text-bone" : "text-muted"}>
                      {line.t}
                    </span>
                    {line.done && (
                      <span className="ml-auto text-[11px] text-faint">done</span>
                    )}
                  </motion.div>
                ))}
                {/* prompt caret line */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-accent">$</span>
                  <motion.span
                    animate={{ opacity: [1, 1, 0, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="inline-block h-[1.05em] w-[7px] translate-y-[1px] bg-accent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* bottom progress */}
          <div>
            <div className="mb-3 flex items-end justify-between">
              <span className="font-mono text-sm text-muted">
                building<span className="text-accent">…</span>
              </span>
              <span className="font-mono text-sm tabular-nums text-bone">
                {String(count).padStart(3, "0")}
                <span className="text-accent">%</span>
              </span>
            </div>
            <div className="relative h-px w-full bg-line">
              <span
                className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-150 ease-out"
                style={{ width: `${count}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
