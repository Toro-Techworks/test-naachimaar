"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#partners", label: "Partners" },
  { href: "/#projects", label: "Projects" },
  { href: "/#growth", label: "Growth" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
      className={`fixed top-0 z-50 w-full transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open
          ? "left-0 border-b border-white/10 bg-[#061830]/92 shadow-lg shadow-black/20 backdrop-blur-md"
          : "left-0 border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 text-lg font-semibold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="relative h-8 w-8 shrink-0 overflow-visible">
            <Image
              src="/logo.svg"
              alt="SNEC logo"
              fill
              priority
              className="object-contain p-[2px]"
            />
          </span>
          {/* Mobile: compact brand to avoid pushing hamburger off-screen */}
          <span className="leading-none md:hidden" aria-label="SNEC">
            <span className="text-white">S</span>
            <span className="text-brand-accent">N</span>
            <span className="text-white">EC</span>
          </span>
          {/* Desktop: keep width stable; crossfade labels to avoid misalignment */}
          <span
            className="relative hidden leading-none whitespace-nowrap md:block"
            aria-label="SNEC"
          >
            <span className="invisible select-none">SNAACHIMAAREC</span>
            <span className="absolute inset-0 flex items-center transition-opacity duration-200 ease-out group-hover:opacity-0">
              <span className="text-white">S</span>
              <span className="text-brand-accent">N</span>
              <span className="text-white">EC</span>
            </span>
            <span className="absolute inset-0 flex items-center opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100">
              <span className="text-white">S</span>
              <span className="text-brand-accent">NAACHIMAAR</span>
              <span className="text-white">EC</span>
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group relative text-sm font-medium text-white/80 transition-colors hover:text-white"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-accent transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <motion.button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.95 }}
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-5 w-5">
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-2 rounded bg-brand-accent transition-transform duration-200 ${
                  open ? "translate-y-0 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 rounded bg-white transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-0.5 w-5 translate-y-2 rounded bg-brand-accent transition-transform duration-200 ${
                  open ? "translate-y-0 -rotate-45" : ""
                }`}
              />
            </span>
          </motion.button>
        </div>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] as const }}
            className="border-t border-white/10 bg-brand-navy/98 backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4 sm:px-6">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-lg px-3 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/5 hover:text-brand-accent"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
