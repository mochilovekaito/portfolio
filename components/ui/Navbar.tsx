"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { profile } from "@/lib/data";

const links = [
  { label: "About", href: "#about", index: "01" },
  { label: "Skills", href: "#skills", index: "02" },
  { label: "AI", href: "#assistant", index: "03" },
  { label: "Work", href: "#work", index: "04" },
  { label: "Education", href: "#experience", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", "about", "skills", "assistant", "work", "experience", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "border-b border-line bg-background/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container-edge flex items-center justify-between py-5">
        <a
          href="#"
          className="font-serif text-lg italic tracking-tight text-bone"
        >
          {profile.name}
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {links.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`group flex items-baseline gap-1.5 text-sm transition-colors hover:text-bone ${
                    isActive ? "text-bone" : "text-muted"
                  }`}
                >
                  <span
                    className={`font-mono text-[10px] transition-colors ${
                      isActive ? "text-accent" : "text-faint"
                    }`}
                  >
                    {link.index}
                  </span>
                  <span className="link-underline">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#contact"
          className="hidden text-sm text-bone md:inline-flex md:items-center md:gap-2"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          <span className="link-underline">Available</span>
        </a>

        <a
          href="/cv"
          className="ml-7 hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm text-bone transition-colors hover:border-accent hover:text-accent md:inline-flex"
        >
          <Download size={14} />
          <span>CV</span>
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-bone md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-background/95 backdrop-blur-md md:hidden"
          >
            <ul className="container-edge flex flex-col py-4">
              {links.map((link) => (
                <li key={link.href} className="border-b border-line last:border-0">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-3 py-4 text-base text-bone"
                  >
                    <span className="font-mono text-[10px] text-faint">
                      {link.index}
                    </span>
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/cv"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 py-4 text-base text-accent"
                >
                  <Download size={16} />
                  View CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
