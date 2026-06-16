"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  QrCode,
  GraduationCap,
  Gamepad2,
  Bot,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";

const iconMap: Record<string, LucideIcon> = {
  qr: QrCode,
  school: GraduationCap,
  game: Gamepad2,
  bot: Bot,
};

export default function Projects() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = active !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const current = active !== null ? projects[active] : null;
  const hasLive = current && current.link && current.link !== "#";

  return (
    <section id="work" className="container-edge py-24 md:py-32">
      <SectionHeading index="04" label="Selected Work" title="Things I've built" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, i) => {
          const Icon = iconMap[project.icon] ?? QrCode;
          return (
            <motion.button
              key={project.title}
              onClick={() => {
                if (project.external && project.link !== "#") {
                  window.open(project.link, "_blank", "noopener,noreferrer");
                } else {
                  setActive(i);
                }
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.7,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              data-cursor-label="View"
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors duration-500 hover:border-white/20"
            >
              {/* Cover */}
              <div className="relative h-40 overflow-hidden sm:h-auto sm:aspect-[16/10]">
                <div className="absolute inset-0 bg-[#101013]" />
                <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:20px_20px]" />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.accent} opacity-40 transition-opacity duration-500 group-hover:opacity-70`}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon
                    size={48}
                    strokeWidth={1}
                    className="text-bone/25 transition-all duration-500 group-hover:scale-110 group-hover:text-bone/60"
                  />
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background/60 to-transparent" />
                <span className="absolute left-5 top-4 z-10 font-mono text-[10px] uppercase tracking-label text-bone/70">
                  {project.category}
                </span>
                <span className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-background/40 backdrop-blur-sm transition-all duration-500 group-hover:border-accent group-hover:bg-accent">
                  <ArrowUpRight
                    size={16}
                    className="text-bone transition-all duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-background"
                  />
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-2xl font-light tracking-tight text-bone transition-colors duration-300 group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-label text-faint"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm text-bone">
                  <span className="link-underline">View project</span>
                  <ArrowUpRight
                    size={15}
                    className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Preview modal */}
      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-background/80 p-2 backdrop-blur-sm md:p-4"
          >
            {/* close button — bottom center on the overlay, always visible */}
            <button
              onClick={() => setActive(null)}
              aria-label="Close preview and return to portfolio"
              className="absolute bottom-5 left-1/2 z-[96] flex -translate-x-1/2 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-background shadow-xl shadow-black/50 ring-2 ring-background transition-transform hover:scale-105"
            >
              <X size={18} strokeWidth={2.5} />
              Back to portfolio
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[84vh] w-full max-w-[1500px] flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-2xl"
            >
              {/* browser chrome */}
              <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                  </span>
                  <span className="hidden truncate font-mono text-[11px] text-muted sm:block">
                    {hasLive ? current.link : `${current.title} — preview`}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {hasLive && (
                    <a
                      href={current.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-label text-muted transition-colors hover:text-accent"
                    >
                      Open <ArrowUpRight size={13} />
                    </a>
                  )}
                  <button
                    onClick={() => setActive(null)}
                    aria-label="Close"
                    className="text-muted transition-colors hover:text-bone"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* content: live site iframe, or screenshot fallback */}
              <div className="relative flex-1 bg-[#0d0d0f]">
                {hasLive ? (
                  <iframe
                    src={current.link}
                    title={current.title}
                    className="h-full w-full border-0 bg-white"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={current.image}
                      alt={current.title}
                      className="max-h-[70%] rounded-lg border border-line object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <p className="font-mono text-xs uppercase tracking-label text-faint">
                      Live site coming soon
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
