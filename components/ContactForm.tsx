"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <motion.form
      onSubmit={onSubmit}
      className="grid gap-5 sm:grid-cols-2"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <div className="sm:col-span-1">
        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-white/70">
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none ring-brand-accent/0 transition-[box-shadow,border-color] focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/35"
          placeholder="Alex Morgan"
        />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-white/70">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition-[box-shadow,border-color] focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/35"
          placeholder="you@company.com"
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-white/70">
          Project brief
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition-[box-shadow,border-color] focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/35"
          placeholder="Tell us about scope, timeline, and ideal start date."
        />
      </div>
      <div className="sm:col-span-2">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full rounded-full bg-brand-accent py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#e09215] sm:w-auto sm:px-12"
        >
          {sent ? "Received — we will reply shortly" : "Request consultation"}
        </motion.button>
      </div>
    </motion.form>
  );
}
