"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Testimonial } from "@/lib/testimonials";

type Props = {
  items: Testimonial[];
};

export function TestimonialsCarousel({ items }: Props) {
  const [i, setI] = useState(0);
  const next = useCallback(() => setI((v) => (v + 1) % items.length), [items.length]);
  const prev = useCallback(
    () => setI((v) => (v - 1 + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, [next]);

  const item = items[i];

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-brand-light/80 p-8 shadow-sm sm:p-12">
        <span
          className="text-6xl font-bold leading-none text-brand-accent/35"
          aria-hidden
        >
          “
        </span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mt-2 text-lg leading-relaxed text-brand-dark-gray sm:text-xl">
              {item.quote}
            </p>
            <div className="mt-8 flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-brand-accent/50 to-transparent" />
              <div className="text-right">
                <p className="font-semibold text-brand-navy">{item.name}</p>
                <p className="text-sm text-brand-dark-gray/70">
                  {item.role}, {item.company}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex items-center justify-center gap-3">
        <motion.button
          type="button"
          onClick={prev}
          className="rounded-full border border-brand-navy/15 bg-white px-4 py-2 text-sm font-medium text-brand-navy transition-colors hover:border-brand-accent hover:text-brand-accent"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Previous testimonial"
        >
          Prev
        </motion.button>
        <div className="flex gap-1.5">
          {items.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setI(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === i ? "w-8 bg-brand-accent" : "w-2 bg-brand-dark-gray/20"
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
        <motion.button
          type="button"
          onClick={next}
          className="rounded-full border border-brand-navy/15 bg-white px-4 py-2 text-sm font-medium text-brand-navy transition-colors hover:border-brand-accent hover:text-brand-accent"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Next testimonial"
        >
          Next
        </motion.button>
      </div>
    </div>
  );
}
