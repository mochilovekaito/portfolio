"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="container-edge py-24 md:py-32">
      <SectionHeading index="05" label="Education" title="Where I'm studying" />

      <div className="relative border-t border-line pl-8 md:pl-10">
        {/* timeline rail that draws in */}
        <motion.span
          aria-hidden="true"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-[3px] top-0 w-px origin-top bg-gradient-to-b from-faint via-line to-transparent"
        />

        {experience.map((item, i) => {
          const current = item.period.toLowerCase().includes("present");
          return (
            <motion.div
              key={item.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative border-b border-line py-8 last:border-b-0 md:py-10"
            >
              {/* hover wash */}
              <span className="pointer-events-none absolute inset-y-0 left-[-2rem] right-[-1.5rem] -z-0 bg-surface opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:left-[-2.5rem] md:right-[-3rem]" />

              {/* node */}
              <span className="absolute left-[-1.85rem] top-9 flex h-[11px] w-[11px] items-center justify-center md:left-[-2.35rem]">
                {current ? (
                  <>
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative h-[9px] w-[9px] rounded-full bg-accent" />
                  </>
                ) : (
                  <span className="h-[9px] w-[9px] rounded-full border border-faint bg-background transition-colors duration-300 group-hover:border-accent group-hover:bg-accent" />
                )}
              </span>

              <div className="relative z-10 grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-3">
                  <span className="font-mono text-xs text-faint">
                    {item.period}
                  </span>
                  {current && (
                    <span className="ml-2 inline-block rounded-full border border-accent/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-label text-accent">
                      Now
                    </span>
                  )}
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-serif text-2xl font-light leading-tight text-bone">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.company}</p>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-muted md:col-span-5">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
