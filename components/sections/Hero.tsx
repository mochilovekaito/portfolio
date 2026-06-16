"use client";

import { motion, useMotionValue, useMotionTemplate, type Variants } from "framer-motion";
import { ArrowDownRight, ArrowDown } from "lucide-react";
import { profile } from "@/lib/data";
import HangingCard from "@/components/ui/HangingCard";
import AnimeTimeline from "@/components/ui/AnimeTimeline";
import { SplineScene } from "@/components/ui/splite";

const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}px ${my}px, rgba(45,212,191,0.10), transparent 70%)`;

  const handleMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };

  return (
    <section
      id="hero"
      onMouseMove={handleMove}
      className="relative flex min-h-screen flex-col justify-between pt-32 pb-10"
    >
      {/* subtle vignette / warmth, no glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(45,212,191,0.06),transparent_60%)]" />

      {/* cursor-following spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 hidden lg:block"
      />

      {/* 3D scene — right side, behind content (desktop only) */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[52%] opacity-80 lg:block">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="h-full w-full"
        />
      </div>

      {/* draggable profile card on a cord */}
      <HangingCard />

      <div className="container-edge relative z-10 flex flex-1 flex-col justify-center">
        {/* mobile-only profile card (the lanyard card is desktop-only) */}
        <div className="mb-10 flex items-center gap-4 lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/profile.jpg"
            alt={profile.name}
            className="h-28 w-24 shrink-0 rounded-xl border border-line object-cover"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div>
            <p className="font-serif text-xl font-light text-bone">
              {profile.name}
            </p>
            <p className="label mt-1">{profile.role}</p>
            <span className="mt-2 flex items-center gap-2 text-xs text-muted">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Available for work
            </span>
          </div>
        </div>

        <motion.div
          custom={0}
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="mb-10 flex items-center justify-between"
        >
          <span className="label">{profile.role}</span>
          <span className="label hidden sm:inline">
            {profile.location}
          </span>
        </motion.div>

        <h1 className="font-serif font-light leading-[1.04] text-bone">
          <motion.span
            custom={1}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="block text-display-lg"
          >
            Software engineer
          </motion.span>
          <motion.span
            custom={2}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="block text-display-lg"
          >
            crafting <span className="italic text-muted">elegant,</span>
          </motion.span>
          <motion.span
            custom={3}
            variants={reveal}
            initial="hidden"
            animate="visible"
            className="block text-display-lg"
          >
            performant experiences<span className="text-accent">.</span>
          </motion.span>
        </h1>

        <motion.div
          custom={5}
          variants={reveal}
          initial="hidden"
          animate="visible"
          className="mt-12 max-w-2xl border-t border-line pt-8"
        >
          <p className="max-w-md text-base leading-relaxed text-muted">
            {profile.tagline}
          </p>
          <div className="mt-6 flex items-center gap-8">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 text-sm text-bone"
            >
              <span className="link-underline">Selected work</span>
              <ArrowDownRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                profile.email
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-bone"
            >
              <span className="link-underline">Get in touch</span>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        custom={7}
        variants={reveal}
        initial="hidden"
        animate="visible"
        className="container-edge relative z-10 flex items-center justify-between"
      >
        <span className="label">Portfolio — 2026</span>
        <AnimeTimeline className="hidden md:flex" ticks={44} />
        <a
          href="#about"
          aria-label="Scroll to content"
          className="group relative grid h-[88px] w-[88px] place-items-center"
        >
          <motion.svg
            viewBox="0 0 100 100"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <path
                id="scrollTextPath"
                d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"
              />
            </defs>
            <text className="fill-muted font-mono text-[8.5px] uppercase tracking-[0.25em]">
              <textPath href="#scrollTextPath">
                Scroll down • Scroll down •
              </textPath>
            </text>
          </motion.svg>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="text-accent transition-transform duration-300 group-hover:scale-110"
          >
            <ArrowDown size={16} strokeWidth={1.5} />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
