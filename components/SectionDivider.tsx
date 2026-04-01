"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function SectionDivider() {
  return (
    <div className="bg-brand-navy">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 py-6"
        >
          <span className="relative h-[18px] w-[18px] shrink-0">
            <Image
              src="/logo.svg"
              alt=""
              fill
              sizes="18px"
              className="object-contain"
              aria-hidden
            />
          </span>
          <motion.span
            className="h-px flex-1 bg-brand-accent/75"
            initial={{ scaleX: 0, opacity: 0.4 }}
            whileInView={{ scaleX: 1, opacity: 0.75 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
            style={{ transformOrigin: "left" }}
            aria-hidden
          />
        </motion.div>
      </div>
    </div>
  );
}

