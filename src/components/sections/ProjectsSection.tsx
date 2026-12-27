"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  siteConfig,
  type ProjectCategory,
  type ProjectItem,
} from "@/config/site.config";
import {
  EDITORIAL_EASE,
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";

function ProjectCard({ project }: { project: ProjectItem }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      layout={!prefersReduced}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className="group mb-8 break-inside-avoid"
    >
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="view"
        className="block cursor-pointer focus-visible:rounded-2xl"
      >
        <div
          className={`relative w-full overflow-hidden rounded-2xl bg-beige shadow-[0_14px_40px_rgba(28,27,25,0.06)] ${project.aspectClass}`}
        >
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
            className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />

          {/* Subtle permanent bottom scrim + rich hover scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#12110F]/75 via-[#12110F]/15 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90"
          />

          {/* Top category pill */}
          <div className="absolute left-5 top-5 z-10">
            <span className="inline-flex rounded-full border border-white/25 bg-[#12110F]/45 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-on-dark backdrop-blur-md">
              {project.category}
            </span>
          </div>

          {/* Slide-up Title Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7">
            <div className="translate-y-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-normal leading-tight text-on-dark sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-gold-soft/95">
                    {project.location} &middot; {project.year}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-on-dark backdrop-blur-sm transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-dark">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-on-dark/85 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                {project.subtitle}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");

  const filteredProjects =
    activeCategory === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <RevealSection>
              <span className="eyebrow-label text-gold-text">
                {siteConfig.projectsSection.eyebrow}
              </span>
            </RevealSection>
            <SplitWordHeadline
              as="h2"
              id="projects-heading"
              text={siteConfig.projectsSection.title}
              className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-light leading-[1.04] tracking-[-0.02em] text-charcoal"
            />
          </div>

          <RevealSection delay={0.12} className="max-w-md">
            <p className="text-base leading-relaxed text-muted">
              {siteConfig.projectsSection.subtitle}
            </p>
          </RevealSection>
        </div>

        {/* Category Filters */}
        <RevealSection delay={0.15} className="mt-12 border-b border-border">
          <div
            role="tablist"
            aria-label="Filter projects by room category"
            className="no-scrollbar flex items-center gap-7 overflow-x-auto pb-4 sm:gap-10"
          >
            {siteConfig.projectsSection.categories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? siteConfig.projects.length
                  : siteConfig.projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 cursor-pointer pb-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-charcoal"
                      : "text-muted hover:text-charcoal"
                  }`}
                >
                  <span>{category}</span>
                  <sup className="ml-1.5 text-[10px] text-gold-text">{count}</sup>
                  {isActive && (
                    <motion.span
                      layoutId="active-project-filter"
                      transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Masonry Grid */}
        <div className="mt-14 columns-1 gap-8 md:columns-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
