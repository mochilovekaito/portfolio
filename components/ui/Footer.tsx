"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-background">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="container-edge flex flex-col items-start justify-between gap-3 py-8 sm:flex-row sm:items-center"
      >
        <p className="label">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="label">Design &amp; build — {profile.name}</p>
        <a href="#hero" className="label link-underline">
          Back to top ↑
        </a>
      </motion.div>
    </footer>
  );
}
