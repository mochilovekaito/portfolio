"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  return (
    <div className="mb-16 border-t border-line pt-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 md:col-span-4"
        >
          <span className="font-mono text-xs text-faint">{index}</span>
          <span className="label">{label}</span>
          <span className="h-px flex-1 bg-line md:max-w-[40%]" />
        </motion.div>
        <div className="md:col-span-8">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-bone sm:text-5xl"
          >
            {title}
          </motion.h2>
        </div>
      </div>
    </div>
  );
}
