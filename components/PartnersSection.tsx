"use client";

import { motion } from "framer-motion";

const partners = [
  "Tamil Nadu Urban Habitat Development Board",
  "Public Works Department",
  "Tirunelveli Smart City Limited",
];

export function PartnersSection() {
  return (
    <div className="grid gap-6">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-4 sm:grid-cols-3"
      >
        {partners.map((p) => (
          <div
            key={p}
            className="rounded-2xl border border-white/10 bg-white/5 px-6 py-8 backdrop-blur-sm"
          >
            <div className="h-px w-10 bg-brand-accent" />
            <p className="mt-4 text-sm font-semibold leading-relaxed text-white/85">
              {p}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

