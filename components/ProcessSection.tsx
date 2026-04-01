"use client";

import { motion } from "framer-motion";

const steps = [
  { title: "Consultation", detail: "Site walk, constraints, and success metrics." },
  { title: "Design", detail: "Partner architects and engineered systems aligned." },
  { title: "Planning", detail: "Schedule, procurement, and risk controls locked." },
  { title: "Construction", detail: "Field-led execution with owner visibility." },
  { title: "Delivery", detail: "Commissioning, training, and warranty support." },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function ProcessSection() {
  return (
    <motion.ol
      className="relative mx-auto max-w-3xl"
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
    >
      <div
        className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-brand-accent via-brand-accent/40 to-transparent sm:left-[19px]"
        aria-hidden
      />
      {steps.map((s, idx) => (
        <motion.li
          key={s.title}
          variants={item}
          className="group relative grid grid-cols-[auto_1fr] gap-6 pb-12 last:pb-0 sm:gap-10"
        >
          <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-brand-accent bg-white text-sm font-bold text-brand-navy shadow-sm transition-colors group-hover:bg-brand-accent group-hover:text-white sm:h-10 sm:w-10 sm:text-base">
            {idx + 1}
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-brand-navy transition-colors group-hover:text-brand-accent">
              {s.title}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-brand-dark-gray/80">
              {s.detail}
            </p>
          </div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
