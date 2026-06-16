"use client";

import { useEffect, useRef } from "react";
import { profile } from "@/lib/data";

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .slice(0, 2)
  .join("")
  .toUpperCase();

// physics
const CW = 280; // container width
const ANCHOR_X = CW / 2;
const ANCHOR_Y = 8;
const SEG = 16;
const ROPE_LEN = 150;
const SEG_LEN = ROPE_LEN / (SEG - 1);
const GRAVITY = 1.1;
const FRICTION = 0.98;
const ITER = 18;

type Pt = { x: number; y: number; ox: number; oy: number };

export default function HangingCard() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const bandRef = useRef<SVGPathElement>(null);
  const clipRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // init rope points hanging straight down
    const pts: Pt[] = Array.from({ length: SEG }, (_, i) => ({
      x: ANCHOR_X,
      y: ANCHOR_Y + i * SEG_LEN,
      ox: ANCHOR_X,
      oy: ANCHOR_Y + i * SEG_LEN,
    }));

    const drag = { active: false, x: 0, y: 0 };

    const toLocal = (clientX: number, clientY: number) => {
      const r = wrapRef.current!.getBoundingClientRect();
      return { x: clientX - r.left, y: clientY - r.top };
    };

    const onDown = (e: PointerEvent) => {
      drag.active = true;
      const p = toLocal(e.clientX, e.clientY);
      drag.x = p.x;
      drag.y = p.y;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.active) return;
      const p = toLocal(e.clientX, e.clientY);
      drag.x = p.x;
      drag.y = p.y;
    };
    const onUp = () => {
      drag.active = false;
    };

    const card = cardRef.current!;
    card.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let raf = 0;
    const tick = () => {
      // verlet integrate
      for (let i = 1; i < SEG; i++) {
        const p = pts[i];
        if (i === SEG - 1 && drag.active) continue;
        const vx = (p.x - p.ox) * FRICTION;
        const vy = (p.y - p.oy) * FRICTION;
        p.ox = p.x;
        p.oy = p.y;
        p.x += vx;
        p.y += vy + (reduce ? 0 : GRAVITY);
      }
      // constraints
      for (let k = 0; k < ITER; k++) {
        pts[0].x = ANCHOR_X;
        pts[0].y = ANCHOR_Y;
        if (drag.active) {
          pts[SEG - 1].x = drag.x;
          pts[SEG - 1].y = drag.y;
        }
        for (let i = 0; i < SEG - 1; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.001;
          const diff = (SEG_LEN - d) / d / 2;
          const ox = dx * diff;
          const oy = dy * diff;
          if (i !== 0) {
            a.x -= ox;
            a.y -= oy;
          }
          if (!(i + 1 === SEG - 1 && drag.active)) {
            b.x += ox;
            b.y += oy;
          }
        }
      }

      // draw rope — flat fabric band (offset edges) + center seam
      const HALF = 12;
      const left: string[] = [];
      const right: string[] = [];
      let seam = `M ${pts[0].x} ${pts[0].y}`;
      for (let i = 0; i < SEG; i++) {
        const a = pts[Math.max(i - 1, 0)];
        const b = pts[Math.min(i + 1, SEG - 1)];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 0.001;
        dx /= len;
        dy /= len;
        const nx = -dy;
        const ny = dx;
        left.push(`${pts[i].x + nx * HALF} ${pts[i].y + ny * HALF}`);
        right.push(`${pts[i].x - nx * HALF} ${pts[i].y - ny * HALF}`);
        if (i > 0) seam += ` L ${pts[i].x} ${pts[i].y}`;
      }
      const band =
        `M ${left[0]} ` +
        left
          .slice(1)
          .map((p) => `L ${p}`)
          .join(" ") +
        " " +
        right
          .reverse()
          .map((p) => `L ${p}`)
          .join(" ") +
        " Z";
      bandRef.current?.setAttribute("d", band);
      pathRef.current?.setAttribute("d", seam);

      // place clip + card at rope end, rotated along last segment
      const end = pts[SEG - 1];
      const prev = pts[SEG - 2];
      const ang = (Math.atan2(end.x - prev.x, end.y - prev.y) * 180) / Math.PI;
      clipRef.current?.setAttribute(
        "transform",
        `translate(${end.x} ${end.y}) rotate(${-ang})`
      );
      if (card) {
        card.style.left = `${end.x}px`;
        card.style.top = `${end.y}px`;
        card.style.transform = `translateX(-50%) rotate(${-ang}deg)`;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      card.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute right-[4%] top-24 z-20 hidden select-none lg:block xl:right-[7%]"
      style={{ width: CW, height: 520 }}
    >
      {/* anchor pin */}
      <span className="absolute left-1/2 top-1.5 z-10 h-2 w-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_12px_rgba(45,212,191,0.7)]" />

      {/* rope strap + clip */}
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="bandFill" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#0a4a44" />
            <stop offset="22%" stopColor="#19a596" />
            <stop offset="50%" stopColor="#2dd4bf" />
            <stop offset="78%" stopColor="#19a596" />
            <stop offset="100%" stopColor="#0a4a44" />
          </linearGradient>
          <linearGradient id="metalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cfcfd3" />
            <stop offset="50%" stopColor="#7a7a7e" />
            <stop offset="100%" stopColor="#3a3a3e" />
          </linearGradient>
        </defs>

        {/* flexible fabric band with shaded edges */}
        <path ref={bandRef} fill="url(#bandFill)" stroke="#073a35" strokeWidth="1" />
        {/* centerline that the printed text follows */}
        <path ref={pathRef} id="ropeSeam" fill="none" stroke="none" />
        {/* printed lanyard text that bends with the band */}
        <text
          fill="#eafffb"
          fillOpacity="0.92"
          fontSize="8.5"
          fontWeight="700"
          letterSpacing="1.6"
          fontFamily="monospace"
        >
          <textPath href="#ropeSeam" startOffset="14">
            HOUT SOKSITCHEY • HOUT SOKSITCHEY • HOUT SOKSITCHEY •
          </textPath>
        </text>

        {/* stitched top fold at the anchor */}
        <rect
          x={ANCHOR_X - 15}
          y={ANCHOR_Y - 1}
          width="30"
          height="8"
          rx="2"
          fill="#073a35"
        />

        {/* metal clasp */}
        <g ref={clipRef}>
          <rect x="-7.5" y="-3" width="15" height="15" rx="3" fill="url(#metalGrad)" stroke="#2a2a2e" strokeWidth="0.75" />
          <rect x="-2" y="10" width="4" height="9" rx="1.5" fill="url(#metalGrad)" />
          <circle cx="0" cy="3" r="2.5" fill="none" stroke="#2a2a2e" strokeWidth="1" />
        </g>
      </svg>

      {/* the credential card (positioned by physics) */}
      <div
        ref={cardRef}
        data-cursor-label="Drag"
        className="group pointer-events-auto absolute w-[240px] cursor-grab overflow-hidden rounded-[16px] border border-line bg-surface p-3.5 shadow-[0_40px_80px_-24px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.04] active:cursor-grabbing"
        style={{ transformOrigin: "top center", left: ANCHOR_X, top: ANCHOR_Y + ROPE_LEN }}
      >
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* header */}
        <div className="mb-3 mt-1 flex items-center justify-between">
          <div className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-line font-serif text-xs text-bone">
            {initials}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-label text-faint">
            Portfolio — &rsquo;26
          </span>
        </div>

        {/* portrait (2:3, fills) */}
        <div className="relative aspect-[2/3] overflow-hidden rounded-[10px] border border-line bg-[#0b0b0c]">
          <div className="absolute inset-0 flex items-center justify-center font-serif text-5xl font-light italic text-white/5">
            {initials}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt={profile.name}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        </div>

        {/* identity */}
        <div className="mt-3.5">
          <p className="font-serif text-lg font-light leading-tight text-bone">
            {profile.name}
          </p>
          <p className="mt-1.5 font-mono text-[10px] uppercase tracking-label text-muted">
            {profile.role}
          </p>
        </div>

        <div className="mt-3.5 flex items-center justify-between border-t border-line pt-3">
          <span className="font-mono text-[9px] uppercase tracking-label text-faint">
            {profile.location}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-label text-faint">
            No. 001
          </span>
        </div>
      </div>
    </div>
  );
}
