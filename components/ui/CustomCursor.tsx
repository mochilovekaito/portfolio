"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const dotX = useSpring(x, { stiffness: 1200, damping: 50, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1200, damping: 50, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 200, damping: 22, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 200, damping: 22, mass: 0.5 });

  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      const el = t?.closest(
        "a, button, [data-cursor='hover'], [data-cursor-label]"
      ) as HTMLElement | null;
      setHovering(!!el);
      setLabel(el?.getAttribute("data-cursor-label") || null);
    };
    const leave = () => setVisible(false);
    const downH = () => setDown(true);
    const upH = () => setDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    window.addEventListener("mousedown", downH);
    window.addEventListener("mouseup", upH);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mousedown", downH);
      window.removeEventListener("mouseup", upH);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  const ringSize = hovering ? 50 : 26;
  const tickSize = hovering ? 70 : 42;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block">
      {/* ring layer */}
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        {/* slowly rotating ticked precision ring (always on, subtle) */}
        <motion.svg
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          viewBox="0 0 100 100"
          style={{ width: tickSize, height: tickSize }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          initial={false}
        >
          <circle
            cx="50"
            cy="50"
            r="47"
            fill="none"
            stroke="#2dd4bf"
            strokeOpacity={visible ? (hovering ? 0.5 : 0.28) : 0}
            strokeWidth="1"
            strokeDasharray="1.5 7"
          />
        </motion.svg>

        {/* thin trailing ring */}
        <motion.span
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? (hovering ? 1 : 0.8) : 0,
            scale: down ? 0.86 : 1,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/80"
        />

        {/* faint fill on hover */}
        <motion.span
          animate={{
            width: hovering ? 50 : 26,
            height: hovering ? 50 : 26,
            opacity: hovering ? 1 : 0,
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08]"
        />

        {/* label inside hover ring */}
        <motion.span
          animate={{ opacity: label ? 1 : 0 }}
          transition={{ duration: 0.18 }}
          className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-label text-accent"
        >
          {label}
        </motion.span>
      </motion.div>

      {/* precise dot */}
      <motion.div style={{ x: dotX, y: dotY }} className="absolute left-0 top-0">
        <motion.span
          animate={{
            opacity: visible && !hovering ? 1 : 0,
            scale: down ? 1.6 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        />
      </motion.div>
    </div>
  );
}
