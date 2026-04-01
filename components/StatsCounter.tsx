"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { label: "Projects delivered", value: 50, suffix: "+" },
  { label: "Years of experience", value: 10, suffix: "+" },
  { label: "Client satisfaction", value: 100, suffix: "%" },
];

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function CountCell({
  value,
  suffix,
  label,
  enabled,
}: {
  value: number;
  suffix: string;
  label: string;
  enabled: boolean;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const duration = 2200;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setN(Math.round(value * easeOutCubic(t)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [enabled, value]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-black/[0.06] bg-white p-8 shadow-sm"
    >
      <p className="text-4xl font-bold tabular-nums text-brand-accent sm:text-5xl">
        {n}
        {suffix}
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-wider text-brand-dark-gray/70">
        {label}
      </p>
    </motion.div>
  );
}

export function StatsCounter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="grid gap-6 sm:grid-cols-3"
    >
      {stats.map((s) => (
        <CountCell
          key={s.label}
          value={s.value}
          suffix={s.suffix}
          label={s.label}
          enabled={inView}
        />
      ))}
    </div>
  );
}
