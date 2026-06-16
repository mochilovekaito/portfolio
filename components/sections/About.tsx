"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import CountUp from "@/components/ui/CountUp";
import { profile, experience, skills } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="container-edge py-24 md:py-32">
      <SectionHeading index="01" label="About" title="A bit about me" />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        {/* supporting info column */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-4"
        >
          <div className="space-y-8 md:sticky md:top-28">
            <div>
              <span className="label flex items-center gap-2">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Currently
              </span>
              <p className="mt-3 font-serif text-lg font-light text-bone">
                {experience[0].role}
              </p>
              <p className="text-sm text-muted">{experience[0].company}</p>
            </div>

            <div className="border-t border-line pt-6">
              <span className="label">Based in</span>
              <p className="mt-2 text-bone">{profile.location}</p>
            </div>

            <div className="border-t border-line pt-6">
              <span className="label">Focus</span>
              <ul className="mt-3 space-y-1.5">
                {skills.map((s) => (
                  <li key={s.category} className="text-sm text-muted">
                    {s.category}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.aside>

        {/* narrative + stats */}
        <div className="md:col-span-7 md:col-start-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-2xl font-light leading-snug text-bone sm:text-[2rem] sm:leading-[1.35]"
          >
            {profile.about[0]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted"
          >
            {profile.about[1]}
          </motion.p>

          <div className="mt-14 grid grid-cols-3 border-t border-line">
            {profile.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`pt-6 ${i > 0 ? "border-l border-line pl-5" : ""}`}
              >
                <div className="font-serif text-4xl font-light text-bone sm:text-5xl">
                  <CountUp value={stat.value} />
                </div>
                <div className="label mt-2 block">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
