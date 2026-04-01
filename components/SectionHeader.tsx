"use client";

import { motion } from "framer-motion";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  dark?: boolean;
  /** Tighter spacing — heading sits closer to following content */
  dense?: boolean;
  /** Slightly larger title for emphasis (e.g. credibility) */
  titleLarge?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  dense = false,
  titleLarge = false,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={dense ? "mb-8 max-w-4xl sm:mb-10" : "mb-12 max-w-3xl sm:mb-16"}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex items-center gap-4">
        <span
          className={`text-xs font-semibold uppercase tracking-[0.28em] ${
            dark ? "text-white/70" : "text-brand-navy/60"
          }`}
        >
          SNEC
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-brand-accent to-transparent" />
      </div>
      <p
        className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-brand-accent"
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-bold tracking-[-0.02em] ${
          titleLarge
            ? "text-3xl sm:text-4xl md:text-5xl lg:text-6xl"
            : "text-3xl sm:text-4xl md:text-5xl"
        } ${
          dark ? "text-white" : "text-brand-navy"
        }`}
      >
        {title}
      </h2>
      <p
        className={`max-w-2xl font-light leading-relaxed ${
          dense ? "mt-3 text-base sm:text-lg" : "mt-4 text-lg"
        } ${
          dark ? "text-white/75" : "text-brand-dark-gray/80"
        }`}
      >
        {subtitle}
      </p>
      <div className={`h-px bg-brand-accent ${dense ? "mt-5 w-20" : "mt-6 w-16"}`} />
    </motion.div>
  );
}
