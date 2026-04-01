"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0.35]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=85"
          alt="Premium construction site"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      {/* Left-to-right clarity gradient + cinematic vignette */}
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,24,48,0.85)_0%,rgba(6,24,48,0.58)_38%,rgba(6,24,48,0.20)_100%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_110px_rgba(0,0,0,0.50)]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(70%_60%_at_30%_35%,rgba(247,162,35,0.16)_0%,rgba(6,24,48,0)_60%)]"
        aria-hidden
      />
      <div
        className="absolute inset-0"
        aria-hidden
      >
        {/* Unique brand depth: center-right watermark */}
        <div className="absolute right-[-4vw] top-1/2 max-w-[100vw] -translate-y-1/2 text-[min(22vw,200px)] font-bold tracking-tight text-white/[0.03] sm:text-[280px] md:text-[320px] lg:text-[380px] xl:text-[440px]">
          SNEC
        </div>
      </div>
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-screen w-full items-center"
      >
        <div className="mx-auto w-full max-w-6xl px-4 pt-10 sm:px-6 md:pt-0 lg:px-8">
          <div className="max-w-[600px] text-left">
            {/* Subtle rail (not a UI card) */}
            <div className="bg-white/[0.05] px-0 py-0 sm:bg-transparent">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[rgba(247,162,35,0.6)] opacity-70 sm:text-[12px] sm:tracking-[0.25em]"
              >
                <span className="font-semibold text-[rgba(247,162,35,0.8)]">SNEC</span>
                
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-5xl font-bold leading-[1.02] tracking-[-0.02em] text-white sm:text-6xl md:text-7xl"
              >
                <span className="block">Sri Naachimaar </span>
                <span className="mt-2 block text-white/85">Engineering Constructions</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 text-base font-semibold uppercase tracking-[0.46em] text-brand-accent"
              >
                BEYOND IMAGINATION
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 max-w-[520px] text-base font-light leading-relaxed text-white/80 sm:text-lg"
              >
                A trusted civil engineering partner delivering high-quality
                residential and commercial projects across Tamil Nadu since 1990.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
                className="mt-12 flex flex-wrap items-center gap-4"
              >
                <motion.div whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/#projects"
                    className="inline-flex items-center justify-center rounded-full bg-brand-accent px-8 py-3.5 text-base font-semibold tracking-tight text-white shadow-[0_15px_40px_rgba(247,162,35,0.35)] transition-[background-color,box-shadow,transform] hover:bg-[#e09215] hover:shadow-[0_20px_52px_rgba(247,162,35,0.45)]"
                  >
                    View Projects
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/#about"
                    className="inline-flex items-center justify-center rounded-full border-2 border-white/30 bg-transparent px-8 py-3.5 text-base font-semibold tracking-tight text-white transition-colors hover:bg-white/10"
                  >
                    About SNEC
                  </Link>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator (subtle) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-10 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/55 sm:flex"
            aria-hidden
          >
            <span className="h-px w-10 bg-white/20" />
            <span>Scroll</span>
            <motion.span
              className="h-2 w-2 rounded-full bg-brand-accent"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
