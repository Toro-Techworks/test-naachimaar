"use client";

import { motion } from "framer-motion";

const institutions = [
  {
    name: "Tirunelveli Smart City Limited",
    meta: "Government Partner",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M12 2l7 4v6c0 5-3 9-7 10-4-1-7-5-7-10V6l7-4z" />
        <path d="M9.5 12.2l1.8 1.8 3.7-3.7" />
      </svg>
    ),
  },
  {
    name: "HR & CE,\nThiruchendur",
    meta: "Government Partner",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 20h18" />
        <path d="M7 20V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v11" />
        <path d="M10 7V5a2 2 0 0 1 4 0v2" />
      </svg>
    ),
  },
  {
    name: "Tamil Nadu Urban Habitat Development Board",
    meta: "Government Partner",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-5 w-5"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M4 21V8l8-5 8 5v13" />
        <path d="M9 21v-9h6v9" />
      </svg>
    ),
  },
];

const header = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const grid = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

const block = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function CredibilitySection() {
  return (
    <section
      id="partners"
      className="relative scroll-mt-20 bg-[#061830] py-20 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(247,162,35,0.10)_0%,rgba(6,24,48,0)_58%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.55) 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-bold tracking-tight text-white/[0.025]">
          SNEC
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.header
          variants={header}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand-accent">
            CREDIBILITY
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl md:text-6xl">
            Trusted By Leading Institutions
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            We work with major government institutions—delivering disciplined
            execution, documentation clarity, and dependable site control.
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-brand-accent/80" />
        </motion.header>

        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {institutions.map((i) => (
            <motion.article
              key={i.name}
              variants={block}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] as const }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-300 hover:border-brand-accent hover:shadow-[0_24px_74px_rgba(247,162,35,0.16),0_18px_60px_rgba(0,0,0,0.25)] md:p-8"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#0d2238] text-brand-accent transition-colors group-hover:bg-brand-accent/10">
                      {i.icon}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-brand-accent/55 to-transparent" />
                  </div>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.28em] text-brand-accent">
                    {i.meta}
                  </p>
                  <h3 className="mt-3 whitespace-pre-line text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                    {i.name}
                  </h3>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-inset ring-brand-accent/40 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

