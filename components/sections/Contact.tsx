"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/lib/data";
import Magnetic from "@/components/ui/Magnetic";

const socials = [
  { label: "Telegram", href: profile.socials.telegram },
];

const word = "Let's talk";

const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  profile.email
)}&su=${encodeURIComponent("Let's talk")}`;

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } },
};

const letter: Variants = {
  hidden: { y: "70%", opacity: 0, rotate: 6 },
  visible: {
    y: "0%",
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Contact() {
  return (
    <section id="contact" className="container-edge py-24 md:py-40">
      <div className="border-t border-line pt-8">
        <span className="label">06 — Contact</span>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <p className="font-serif text-2xl font-light text-muted">
            Have something in mind?
          </p>

          <motion.h2
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-4 flex font-serif text-display font-light leading-[1.1] tracking-tight text-bone"
            aria-label={word}
          >
            {word.split("").map((char, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.12em]">
                <motion.span
                  variants={letter}
                  className="inline-block"
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 400, damping: 12 }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <Magnetic className="mt-12 inline-block" strength={0.5}>
            <motion.a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileTap={{ scale: 0.98 }}
              data-cursor-label="Email"
              className="group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-line px-8 py-4 text-sm font-medium text-bone transition-colors duration-300 hover:border-accent"
            >
              {/* fill sweep on hover */}
              <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-x-100" />
              <span className="relative z-10 flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 group-hover/btn:opacity-0" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent transition-colors duration-300 group-hover/btn:bg-background" />
              </span>
              <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-background">
                Message me on Gmail
              </span>
              <ArrowUpRight
                size={17}
                className="relative z-10 transition-all duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 group-hover/btn:text-background"
              />
            </motion.a>
          </Magnetic>

          <motion.a
            href="/cv"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            data-cursor-label="CV"
            className="group/cv ml-0 mt-6 inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-medium text-muted transition-colors duration-300 hover:text-bone sm:ml-4 sm:mt-12"
          >
            <Download
              size={16}
              className="transition-transform duration-300 group-hover/cv:translate-y-0.5"
            />
            <span className="link-underline">View CV</span>
          </motion.a>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-8 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="md:col-span-4"
          >
            <span className="label block">Email</span>
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-2 inline-block text-bone"
            >
              {profile.email}
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4"
          >
            <span className="label block">Based in</span>
            <p className="mt-2 text-bone">{profile.location}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="md:col-span-4"
          >
            <span className="label block">Elsewhere</span>
            <ul className="mt-2 space-y-1.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-block text-bone"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
