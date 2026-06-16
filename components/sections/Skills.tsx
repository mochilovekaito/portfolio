"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import CodeCard from "@/components/ui/CodeCard";
import { skills } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="container-edge py-24 md:py-32">
      <SectionHeading
        index="02"
        label="Capabilities"
        title="Technologies I work with"
      />

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* code panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <CodeCard />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
            I work across the stack — turning ideas into production-grade
            software with a focus on performance, accessibility, and clean
            architecture.
          </p>
        </motion.div>

        {/* skill categories */}
        <div className="lg:col-span-7">
          <div className="border-t border-line">
            {skills.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: gi * 0.1 }}
                className="grid grid-cols-1 gap-4 border-b border-line py-7 sm:grid-cols-4"
              >
                <div className="flex items-baseline gap-3 sm:col-span-1">
                  <span className="font-mono text-xs text-faint">
                    0{gi + 1}
                  </span>
                  <h3 className="font-serif text-lg font-light text-bone">
                    {group.category}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-x-6 gap-y-2.5 sm:col-span-3">
                  {group.items.map((item, ii) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.45,
                        delay: gi * 0.1 + ii * 0.06,
                      }}
                      className="group inline-flex items-center gap-2"
                    >
                      <span className="h-1 w-1 rounded-full bg-faint transition-colors duration-300 group-hover:bg-accent" />
                      <span className="text-[15px] text-muted transition-colors duration-300 group-hover:text-bone">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
