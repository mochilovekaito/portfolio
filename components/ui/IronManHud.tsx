"use client";

import { type MutableRefObject } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useAnimationFrame,
  useTransform,
} from "framer-motion";
import type { Topic } from "@/components/ui/AiChat";
import { topicIconUrl } from "@/components/ui/AiChat";
import AudioRing from "@/components/ui/AudioRing";

type Status = "idle" | "thinking" | "speaking";
const CYAN = "#2dd4bf";

/**
 * Iron Man / JARVIS style HUD overlay.
 * Reads the live voice level from a ref via motion values + an animation frame
 * loop, so it animates smoothly without re-rendering the heavy 3D scene.
 */
export default function IronManHud({
  status,
  levelRef,
  freqRef,
  topic,
}: {
  status: Status;
  levelRef: MutableRefObject<number>;
  freqRef: MutableRefObject<Uint8Array | null>;
  topic: Topic | null;
}) {
  const active = status !== "idle";
  const speaking = status === "speaking";

  // smoothed level as a motion value (no React re-renders), frame-rate aware
  const level = useMotionValue(0);
  useAnimationFrame((_, delta) => {
    const target = speaking ? levelRef.current : 0;
    const k = 1 - Math.pow(0.001, delta / 1000); // smooth, fps-independent
    level.set(level.get() + (target - level.get()) * k);
  });

  // derived motion values for the reactor + glow
  const coreScale = useTransform(level, (l) => 1 + l * 0.7);
  const coreShadow = useTransform(
    level,
    (l) => `0 0 ${28 + l * 70}px ${CYAN}, 0 0 ${55 + l * 110}px ${CYAN}88`
  );
  const haloScale = useTransform(level, (l) => 1 + l * 0.9);
  const haloOpacity = useTransform(level, (l) => 0.12 + l * 0.45);
  const washOpacity = useTransform(level, (l) => 0.35 + l * 0.5);
  const ringGlow = useTransform(level, (l) => `0 0 ${10 + l * 34}px ${CYAN}44 inset`);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-0 z-20"
        >
          {/* tinted glow wash, brightens with the voice */}
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: washOpacity,
              background:
                "radial-gradient(circle at 50% 50%, rgba(45,212,191,0.14), transparent 65%)",
            }}
          />

          {/* scan-line sweep */}
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: "100%" }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-x-0 h-24"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(45,212,191,0.16), transparent)",
            }}
          />

          {/* live circular spectrum (canvas, buttery smooth) */}
          <AudioRing levelRef={levelRef} freqRef={freqRef} active={speaking} />

          {/* centered reactor + scanner rings */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-60 w-60">
              {/* outer rotating ring with ticks */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: speaking ? 7 : 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 rounded-full"
                style={{
                  border: `1px solid ${CYAN}55`,
                  boxShadow: ringGlow,
                }}
              >
                {Array.from({ length: 36 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute left-1/2 top-0 w-px"
                    style={{
                      height: i % 3 === 0 ? 9 : 4,
                      background: CYAN,
                      opacity: i % 3 === 0 ? 0.85 : 0.3,
                      transform: `translateX(-50%) rotate(${i * 10}deg)`,
                      transformOrigin: "50% 120px",
                    }}
                  />
                ))}
              </motion.div>

              {/* middle counter-rotating dashed ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full"
                style={{ border: `1px dashed ${CYAN}77` }}
              />

              {/* reactive halo */}
              <motion.div
                className="absolute inset-0 m-auto h-24 w-24 rounded-full"
                style={{
                  scale: haloScale,
                  opacity: haloOpacity,
                  background: `radial-gradient(circle, ${CYAN}, transparent 70%)`,
                }}
              />

              {/* arc-reactor core */}
              <motion.div
                className="absolute inset-0 m-auto h-16 w-16 rounded-full"
                style={{
                  scale: speaking ? coreScale : 1,
                  boxShadow: coreShadow,
                  background: `radial-gradient(circle, #eafffb, ${CYAN} 55%, transparent 75%)`,
                }}
                animate={
                  speaking
                    ? undefined
                    : { opacity: [0.7, 1, 0.7], scale: [1, 1.12, 1] }
                }
                transition={
                  speaking
                    ? undefined
                    : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                }
              />
            </div>
          </div>

          {/* corner HUD brackets */}
          {[
            "left-3 top-3 border-l border-t",
            "right-3 top-3 border-r border-t",
            "left-3 bottom-3 border-l border-b",
            "right-3 bottom-3 border-r border-b",
          ].map((pos, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className={`absolute h-8 w-8 ${pos}`}
              style={{ borderColor: `${CYAN}aa` }}
            />
          ))}

          {/* tech/brand logo that pops in when mentioned */}
          <AnimatePresence mode="popLayout">
            {topic && (
              <motion.div
                key={topic.slug}
                initial={{ opacity: 0, scale: 0.4, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.4, y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="absolute left-1/2 top-6 -translate-x-1/2"
              >
                <div
                  className="flex flex-col items-center gap-1 rounded-xl border px-4 py-3 backdrop-blur-sm"
                  style={{
                    borderColor: `${CYAN}66`,
                    background: "rgba(8,8,10,0.55)",
                    boxShadow: `0 0 24px ${CYAN}44`,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={topicIconUrl(topic.slug)}
                    alt={topic.label}
                    width={34}
                    height={34}
                    style={{ filter: `drop-shadow(0 0 6px ${CYAN})` }}
                  />
                  <span
                    className="font-mono text-[9px] uppercase tracking-[0.2em]"
                    style={{ color: CYAN }}
                  >
                    {topic.label}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* status label */}
          <div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em]"
            style={{ color: CYAN }}
          >
            <motion.span
              animate={{ opacity: [1, 0.45, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            >
              {status === "thinking"
                ? "◌ J.A.R.V.I.S · processing"
                : "◉ J.A.R.V.I.S · online"}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
