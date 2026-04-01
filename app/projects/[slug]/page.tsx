import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getProjectBySlug, projects } from "@/lib/projects";
import { SectionHeader } from "@/components/SectionHeader";
import { GalleryGrid } from "@/components/GalleryGrid";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project" };
  return {
    title: project.title,
    description: project.excerpt,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const hero = project.images[0];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white">
        <section className="relative h-[min(78vh,720px)]">
          <Image
            src={hero}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-brand-navy/55" />
          <div className="relative z-10 flex h-full flex-col justify-end pb-16 pt-28">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
              <Link
                href="/#projects"
                className="inline-flex text-sm font-medium text-white/80 transition-colors hover:text-brand-accent"
              >
                ← Back to projects
              </Link>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">
                A Project by SNEC
              </p>
              <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-[-0.02em] text-white sm:text-5xl md:text-6xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg text-white/85">{project.location}</p>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Overview"
              title="Project narrative"
              subtitle={project.excerpt}
              dark={false}
            />
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <p className="max-w-3xl text-lg leading-relaxed text-brand-dark-gray/90">
                {project.description}
              </p>
              {project.facts ? (
                <div className="rounded-2xl border border-black/[0.06] bg-white p-7 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-navy/60">
                    Project facts
                  </p>
                  <div className="mt-5 grid gap-4">
                    {project.facts.estimateAmount ? (
                      <div className="flex items-baseline justify-between gap-4 border-b border-black/[0.06] pb-3">
                        <span className="text-sm font-medium text-brand-dark-gray/70">
                          Estimate Amount
                        </span>
                        <span className="text-sm font-semibold text-brand-navy">
                          {project.facts.estimateAmount}
                        </span>
                      </div>
                    ) : null}
                    {project.facts.agreementValue ? (
                      <div className="flex items-baseline justify-between gap-4 border-b border-black/[0.06] pb-3">
                        <span className="text-sm font-medium text-brand-dark-gray/70">
                          Agreement Value
                        </span>
                        <span className="text-sm font-semibold text-brand-navy">
                          {project.facts.agreementValue}
                        </span>
                      </div>
                    ) : null}
                    {project.facts.valueOfWorkDone ? (
                      <div className="flex items-baseline justify-between gap-4 border-b border-black/[0.06] pb-3">
                        <span className="text-sm font-medium text-brand-dark-gray/70">
                          Value of Work Done
                        </span>
                        <span className="text-sm font-semibold text-brand-navy">
                          {project.facts.valueOfWorkDone}
                        </span>
                      </div>
                    ) : null}
                    {project.facts.completionDate ? (
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-sm font-medium text-brand-dark-gray/70">
                          {project.status === "ongoing" ? "Status" : "Completion Date"}
                        </span>
                        <span className="text-sm font-semibold text-brand-accent">
                          {project.facts.completionDate}
                        </span>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 max-w-3xl sm:mb-12">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-navy sm:text-3xl">
                Gallery
              </h2>
              <div className="mt-5 h-px w-16 bg-brand-accent" />
            </div>
            <GalleryGrid images={project.images} title={project.title} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
