"use client";

import { useEffect, useRef, type MutableRefObject } from "react";

/**
 * Canvas circular spectrum visualizer.
 * Draws a smooth ring of bars from the live frequency data (or a graceful
 * level-based fallback). Runs on its own rAF loop on canvas — no React
 * re-renders, so it stays buttery smooth alongside the 3D scene.
 */
export default function AudioRing({
  levelRef,
  freqRef,
  active,
}: {
  levelRef: MutableRefObject<number>;
  freqRef: MutableRefObject<Uint8Array | null>;
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const CYAN = "#2dd4bf";
    const BARS = 96;
    // smoothed per-bar heights for fluid motion
    const heights = new Float32Array(BARS);
    let raf = 0;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.22;
      const level = activeRef.current ? levelRef.current : 0;
      const freq = freqRef.current;
      t += 0.012;

      ctx.lineCap = "round";
      ctx.shadowColor = CYAN;

      for (let i = 0; i < BARS; i++) {
        // sample frequency data (use lower 70% of spectrum = voice range)
        let v: number;
        if (freq && freq.length) {
          const idx = Math.floor((i / BARS) * freq.length * 0.7);
          v = freq[idx] / 255;
        } else {
          // fallback: animated from the scalar level
          v = level * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.5 + t * 3)));
        }
        // smooth each bar toward its target
        const targetH = 3 + v * Math.min(w, h) * 0.16;
        heights[i] += (targetH - heights[i]) * 0.25;

        const angle = (i / BARS) * Math.PI * 2 - Math.PI / 2 + t * 0.15;
        const inner = radius;
        const outer = radius + heights[i];
        const x1 = cx + Math.cos(angle) * inner;
        const y1 = cy + Math.sin(angle) * inner;
        const x2 = cx + Math.cos(angle) * outer;
        const y2 = cy + Math.sin(angle) * outer;

        const op = 0.25 + Math.min(0.75, heights[i] / 30);
        ctx.strokeStyle = `rgba(45,212,191,${op})`;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 6 + level * 14;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [levelRef, freqRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}
