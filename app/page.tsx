import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { projects } from "@/lib/projects";
import { SectionHeader } from "@/components/SectionHeader";
import { Watermark } from "@/components/Watermark";
import { SectionDivider } from "@/components/SectionDivider";
import { GrowthSection } from "@/components/GrowthSection";
import { CredibilitySection } from "@/components/CredibilitySection";
import { Reveal } from "@/components/Reveal";
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  const featuredSlug = "hrce-tiruchendur-infrastructure";
  const featuredProject = projects.find((p) => p.slug === featuredSlug);
  const ongoingSlug = "voc-port-authority-stadium";
  const ongoingProject = projects.find((p) => p.slug === ongoingSlug);
  const gridProjects = projects.filter(
    (p) => p.slug !== featuredSlug && p.slug !== ongoingSlug,
  );

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />

        <section
          id="about"
          className="relative scroll-mt-20 bg-brand-navy py-20 sm:py-28"
        >
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
          >
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[22vw] font-bold tracking-tight text-white/[0.03]">
              SNEC
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="About"
              title="About SNEC"
              subtitle="A Class-I A civil engineering contractor delivering government and commercial work with disciplined site execution across Tamil Nadu."
              dark
            />
            <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
              <div>
                <Reveal>
                  <p className="mt-6 text-lg leading-relaxed text-white/80">
                    Established in 1990, SNEC brings engineering rigor, schedule
                    discipline, and dependable delivery—built to perform in public
                    infrastructure and high-visibility projects.
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <div className="mt-10 h-px w-16 bg-brand-accent" />
                </Reveal>
              </div>
              <div className="grid gap-5">
                <Reveal delay={0.0}>
                  <div className="snec-edge-flow flex flex-col justify-center rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] p-6 backdrop-blur-[8px] transition-transform duration-200 hover:-translate-y-[5px]">
                    <span className="snec-line top" aria-hidden />
                    <span className="snec-line right" aria-hidden />
                    <span className="snec-line bottom" aria-hidden />
                    <span className="snec-line left" aria-hidden />
                    <p className="text-[28px] font-semibold text-brand-accent">
                      30+
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                      Years experience
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <div className="snec-edge-flow flex flex-col justify-center rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] p-6 backdrop-blur-[8px] transition-transform duration-200 hover:-translate-y-[5px]">
                    <span className="snec-line top" aria-hidden />
                    <span className="snec-line right" aria-hidden />
                    <span className="snec-line bottom" aria-hidden />
                    <span className="snec-line left" aria-hidden />
                    <p className="text-[28px] font-semibold text-brand-accent">
                      Class-I A
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                      Contractor
                    </p>
                  </div>
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="snec-edge-flow flex flex-col justify-center rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.04)] p-6 backdrop-blur-[8px] transition-transform duration-200 hover:-translate-y-[5px]">
                    <span className="snec-line top" aria-hidden />
                    <span className="snec-line right" aria-hidden />
                    <span className="snec-line bottom" aria-hidden />
                    <span className="snec-line left" aria-hidden />
                    <p className="text-[28px] font-semibold text-brand-accent">
                      50+
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
                      Government projects
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        <CredibilitySection />

        <SectionDivider />

        <section
          id="projects"
          className="relative scroll-mt-20 bg-brand-light py-20 sm:py-28"
        >
          <Watermark className="opacity-90" />
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Projects"
              title="Highlighted Projects"
              subtitle="A selection of high-visibility projects delivered with disciplined execution and coordinated services."
              dark={false}
            />
            {ongoingProject ? (
              <div className="mt-10 sm:mt-12">
                <div className="group overflow-hidden rounded-3xl bg-brand-navy shadow-[0_22px_70px_rgba(0,0,0,0.16)] ring-1 ring-[rgba(247,162,35,0.25)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_28px_90px_rgba(0,0,0,0.18)]">
                  <div className="grid lg:grid-cols-5">
                    <Reveal from="left" className="relative lg:col-span-3">
                      <Link
                        href={`/projects/${ongoingProject.slug}`}
                        className="relative block aspect-[16/9] lg:aspect-auto lg:h-full"
                        aria-label={`View project: ${ongoingProject.title}`}
                      >
                        <Image
                          src={ongoingProject.images[0]}
                          alt={ongoingProject.title}
                          fill
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                      </Link>
                    </Reveal>

                    <Reveal
                      from="right"
                      delay={0.08}
                      className="lg:col-span-2"
                    >
                      <div className="flex h-full flex-col justify-center p-7 sm:p-10">
                        <span className="inline-flex w-fit items-center rounded-full bg-brand-accent px-[10px] py-1 text-xs font-semibold tracking-wide text-brand-navy">
                          Ongoing Project
                        </span>
                        <h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                          {ongoingProject.title}
                        </h3>
                        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-brand-accent">
                          Development of Outdoor Stadium
                        </p>
                        <p className="mt-4 text-sm text-white/80">
                          {ongoingProject.location}
                        </p>
                        <p className="mt-5 text-base leading-relaxed text-white/80">
                          {ongoingProject.excerpt}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-3">
                          <span className="inline-flex items-center rounded-full border border-brand-accent/35 bg-white/0 px-4 py-2 text-xs font-semibold text-white/85">
                            ₹60 Cr Project
                          </span>
                          <Link
                            href={`/projects/${ongoingProject.slug}`}
                            className="inline-flex items-center justify-center rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-navy shadow-[0_18px_40px_rgba(247,162,35,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(247,162,35,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/70"
                          >
                            View Project
                          </Link>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            ) : null}
            {featuredProject ? (
              <div className="mt-12 sm:mt-14">
                <div className="group overflow-hidden rounded-3xl bg-brand-navy shadow-[0_28px_90px_rgba(0,0,0,0.18)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_34px_110px_rgba(0,0,0,0.22)]">
                  <div className="grid lg:grid-cols-5">
                    <Reveal from="left" className="relative lg:col-span-3">
                      <Link
                        href={`/projects/${featuredProject.slug}`}
                        className="relative block aspect-[16/11] lg:aspect-auto lg:h-full"
                        aria-label={`View project: ${featuredProject.title}`}
                      >
                        <Image
                          src={featuredProject.images[0]}
                          alt={featuredProject.title}
                          fill
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />
                      </Link>
                    </Reveal>

                    <Reveal
                      from="right"
                      delay={0.08}
                      className="lg:col-span-2"
                    >
                      <div className="flex h-full flex-col justify-center p-7 sm:p-10">
                        <span className="inline-flex w-fit items-center rounded-full bg-brand-accent px-[10px] py-1 text-xs font-semibold tracking-wide text-brand-navy">
                          Featured Project
                        </span>
                        <h3 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                          {featuredProject.title}
                        </h3>
                        <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-brand-accent">
                          Government Heritage Project
                        </p>
                        <p className="mt-4 text-sm text-white/80">
                          {featuredProject.location}
                        </p>
                        <p className="mt-5 text-base leading-relaxed text-white/80">
                          Significant government heritage infrastructure project.
                        </p>

                        <div className="mt-8">
                          <Link
                            href={`/projects/${featuredProject.slug}`}
                            className="inline-flex items-center justify-center rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-navy shadow-[0_18px_40px_rgba(247,162,35,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(247,162,35,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/70"
                          >
                            View Project
                          </Link>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="mt-12 sm:mt-14">
              <ProjectsGrid projects={gridProjects} />
            </div>
          </div>
        </section>

        <SectionDivider />

        <section
          id="growth"
          className="relative scroll-mt-20 bg-white py-20 sm:py-28"
        >
          <Watermark opacity={0.03} />
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow="Growth"
              title="Company Growth"
              subtitle="Turnover progression across key years."
              dark={false}
            />
            <GrowthSection />
          </div>
        </section>

        <section
          id="contact"
          className="relative scroll-mt-20 overflow-x-hidden bg-brand-navy py-20 sm:py-28"
        >
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden
          >
            <div className="absolute -right-10 top-1/2 -translate-y-1/2 text-[18vw] font-bold tracking-tight text-white/5">
              SNEC
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              eyebrow="Contact"
              title="Build with SNEC"
              subtitle="Start a project with SNEC — we will respond with next steps."
              dark
            />
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <Reveal>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-accent">
                    Managing Partner
                  </p>
                  <p className="mt-3 text-2xl font-bold tracking-tight text-white">
                    Er. P. V. Subhiramaniyan
                  </p>

                  <div className="mt-8 grid gap-5 text-sm text-white/80">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">
                        Phone
                      </p>
                      <p className="mt-2 text-white">94433 57324, 72008 87324</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">
                        Email
                      </p>
                      <a
                        href="mailto:naachimaar@gmail.com"
                        className="mt-2 inline-flex text-white transition-colors hover:text-brand-accent"
                      >
                        naachimaar@gmail.com
                      </a>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">
                        Address
                      </p>
                      <p className="mt-2 leading-relaxed text-white">
                        7/3, Pudumarappanur, Ariyur Post,
                        <br />
                        Mohanur Tk, Namakkal Dt - 637015
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:pl-10">
                  <div
                    className="pointer-events-none absolute inset-y-6 left-0 hidden w-px bg-white/10 lg:block"
                    aria-hidden
                  />
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Start Your Project with SNEC
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                    Partner with a trusted civil engineering firm delivering
                    high-quality government and commercial projects across Tamil
                    Nadu.
                  </p>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href="tel:9443357324"
                      className="inline-flex items-center justify-center rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-brand-navy shadow-[0_18px_40px_rgba(247,162,35,0.28)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(247,162,35,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/70"
                    >
                      Call Now
                    </a>
                    <a
                      href="mailto:naachimaar@gmail.com"
                      className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/0 px-6 py-3 text-sm font-semibold text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/70"
                    >
                      Send Email
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
