"use client";

import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import AiChat from "@/components/ui/AiChat";
import type { Topic } from "@/components/ui/AiChat";
import IronManHud from "@/components/ui/IronManHud";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Interactive() {
  const [status, setStatus] = useState<"idle" | "thinking" | "speaking">("idle");
  const [topic, setTopic] = useState<Topic | null>(null);
  const levelRef = useRef(0);
  const freqRef = useRef<Uint8Array | null>(null);

  // memoized so the heavy 3D scene never reloads on HUD state changes
  const robot = useMemo(
    () => (
      <SplineScene
        scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
        className="h-full w-full"
      />
    ),
    []
  );

  return (
    <section id="assistant" className="container-edge py-24 md:py-32">
      <SectionHeading index="03" label="Ask Me" title="Chat with me" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* robot — Iron Man HUD fires up while the AI is speaking */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-[360px] overflow-hidden rounded-2xl border border-line bg-[#08080a] lg:h-[520px]"
        >
          <Spotlight className="-top-40 left-0 md:-top-20 md:left-40" fill="#2dd4bf" />
          {robot}
          <IronManHud
            status={status}
            levelRef={levelRef}
            freqRef={freqRef}
            topic={topic}
          />
        </motion.div>

        {/* AI chat */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="h-[520px] rounded-2xl border border-line bg-surface/40 p-4 backdrop-blur-sm"
        >
          <AiChat
            onStatusChange={setStatus}
            levelRef={levelRef}
            freqRef={freqRef}
            onTopic={setTopic}
          />
        </motion.div>
      </div>
    </section>
  );
}
