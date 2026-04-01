"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Excellence in Execution",
    detail:
      "Delivering high-quality, timely, and profitable projects through skilled professionals.",
    icon: "✦",
  },
  {
    title: "End-to-End Commitment",
    detail:
      "From estimation to execution, we ensure superior results with fair pricing and transparent communication.",
    icon: "⌁",
  },
  {
    title: "Integrity & Reliability",
    detail:
      "Our ethical values and consistency have built a reputation of trust and long-term client relationships.",
    icon: "⟡",
  },
];

export function ApproachSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="grid gap-6 lg:grid-cols-3"
    >
      {items.map((it, idx) => (
        <div
          key={it.title}
          className="group relative overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-8 shadow-sm"
        >
          <div className="absolute right-6 top-6 text-4xl font-semibold text-brand-accent/35">
            {it.icon}
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-accent">
            0{idx + 1}
          </p>
          <h3 className="mt-3 text-xl font-bold tracking-tight text-brand-navy transition-colors group-hover:text-brand-accent">
            {it.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-brand-dark-gray/80">
            {it.detail}
          </p>
          <div className="mt-6 h-px w-12 bg-brand-accent/70 transition-all group-hover:w-20" />
        </div>
      ))}
    </motion.div>
  );
}

