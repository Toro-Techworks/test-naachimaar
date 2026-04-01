"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const cover = project.images[0];
  const isOngoing = project.status === "ongoing";

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        <motion.div
          className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-navy shadow-[0_24px_80px_rgba(0,0,0,0.16)] ring-1 ring-black/5"
          whileHover={isOngoing ? { y: -6, scale: 1.03 } : { y: -6, rotate: -1.4 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <Image
            src={cover}
            alt={project.title}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {isOngoing ? (
            <div className="absolute left-5 top-5 z-10">
              <span className="inline-flex items-center rounded-full bg-brand-accent px-[10px] py-1 text-xs font-semibold tracking-wide text-brand-navy">
                Ongoing Project
              </span>
            </div>
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/35 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
          {isOngoing ? (
            <div className="absolute inset-0 bg-[rgba(6,24,48,0.75)] opacity-55 transition-opacity duration-500 group-hover:opacity-65" />
          ) : null}
          <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_20%,rgba(247,162,35,0.22)_0%,rgba(6,24,48,0)_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <span className="block h-0.5 w-8 bg-brand-accent transition-all duration-300 group-hover:w-16" />
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-white/80">{project.location}</p>
            {isOngoing && project.highlightLine ? (
              <p className="mt-2 text-xs text-white/80">{project.highlightLine}</p>
            ) : null}
            <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-white/75 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
              {project.excerpt}
            </p>
            <p className="mt-4 translate-y-2 text-sm font-semibold text-brand-accent opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              View Project →
            </p>
          </div>
          <div
            className={[
              "pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset transition-[box-shadow] duration-300",
              isOngoing
                ? "ring-[rgba(247,162,35,0.4)] group-hover:shadow-[0_0_0_2px_rgba(247,162,35,0.55)]"
                : "ring-white/10 group-hover:shadow-[0_0_0_2px_#F7A223]",
            ].join(" ")}
          />
        </motion.div>
      </Link>
    </motion.article>
  );
}
