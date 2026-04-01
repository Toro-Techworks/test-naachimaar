"use client";

import { motion } from "framer-motion";

export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right";
}) {
  const initial =
    from === "left"
      ? { opacity: 0, x: -18 }
      : from === "right"
        ? { opacity: 0, x: 18 }
        : { opacity: 0, y: 14 };

  const animate =
    from === "left" || from === "right"
      ? { opacity: 1, x: 0 }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.45,
        delay,
        ease: [0.22, 1, 0.36, 1] as const,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

