import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#partners", label: "Partners" },
  { href: "/#projects", label: "Projects" },
  { href: "/#growth", label: "Growth" },
  { href: "/#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <span className="relative h-9 w-9 shrink-0">
                <Image
                  src="/logo.svg"
                  alt="SNEC logo"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </span>
              <p className="text-4xl font-bold tracking-tight">
                SNEC
              </p>
            </div>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.28em] text-white/70">
              Sri Naachimaar Engineering Constructions
            </p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.32em] text-brand-accent">
              BEYOND IMAGINATION
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Premium engineering and construction delivery with disciplined
              execution, meticulous detailing, and transparent coordination.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
              Navigate
            </p>
            <ul className="flex flex-col gap-2 text-sm text-white/80">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-brand-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} SNEC</span>
          <span>Licensed · Insured · Bonded</span>
        </div>
      </div>
    </footer>
  );
}
