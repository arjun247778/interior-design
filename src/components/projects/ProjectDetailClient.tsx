"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/config/site.config";
import {
  EDITORIAL_EASE,
  ParallaxImage,
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";
import { MagneticButton } from "@/components/motion/MagneticButton";

interface ProjectDetailClientProps {
  project: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailClient({
  project,
  nextProject,
}: ProjectDetailClientProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const closeLightbox = () => setLightboxIndex(null);
  const showPrev = () =>
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + project.gallery.length) % project.gallery.length
    );
  const showNext = () =>
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % project.gallery.length
    );

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  const activePhoto =
    lightboxIndex !== null ? project.gallery[lightboxIndex] : null;

  return (
    <article className="bg-background pt-24">
      {/* Top Breadcrumb Bar */}
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-6 sm:px-8 lg:px-12">
        <Link
          href="/#projects"
          className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-charcoal"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
            strokeWidth={1.5}
          />
          Back to Selected Works
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="eyebrow-label text-gold-text">
              {project.category} &middot; {project.year}
            </span>
            <SplitWordHeadline
              as="h1"
              immediate
              delay={0.1}
              text={project.title}
              className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[1.02] tracking-[-0.02em] text-charcoal"
            />
          </div>
          <RevealSection delay={0.2} className="lg:col-span-4">
            <p className="text-base leading-relaxed text-muted">
              {project.summary}
            </p>
          </RevealSection>
        </div>
      </div>

      {/* Hero Parallax Photograph */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <ParallaxImage
          src={project.coverImage}
          alt={project.coverAlt}
          priority
          strength={32}
          sizes="100vw"
          className="aspect-[16/10] w-full rounded-3xl shadow-[0_24px_60px_rgba(28,27,25,0.08)] sm:aspect-[16/9]"
        />
      </div>

      {/* Specifications Strip */}
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <RevealSection className="mt-12 grid grid-cols-2 gap-8 border-y border-border py-9 md:grid-cols-4">
          {project.highlights.map((item) => (
            <div key={item.label}>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
                {item.label}
              </span>
              <p className="mt-2 font-serif text-2xl font-normal text-charcoal">
                {item.value}
              </p>
            </div>
          ))}
        </RevealSection>
      </div>

      {/* Project Narrative & Materials */}
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12">
          <RevealSection className="space-y-6 lg:col-span-7">
            <h2 className="font-serif text-3xl font-light text-charcoal sm:text-4xl">
              The Brief & Architectural Direction
            </h2>
            {project.story.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </RevealSection>

          <RevealSection
            delay={0.14}
            className="rounded-3xl border border-border bg-surface p-8 lg:col-span-5"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
              Material Palette
            </span>
            <ul className="mt-5 divide-y divide-border/80">
              {project.materials.map((material) => (
                <li
                  key={material}
                  className="py-3.5 font-serif text-xl text-charcoal"
                >
                  {material}
                </li>
              ))}
            </ul>
            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-border pt-6 text-xs">
              <div>
                <span className="uppercase tracking-[0.16em] text-muted">
                  Duration
                </span>
                <p className="mt-1 font-medium text-charcoal">
                  {project.duration}
                </p>
              </div>
              <div>
                <span className="uppercase tracking-[0.16em] text-muted">
                  Commission
                </span>
                <p className="mt-1 font-medium text-charcoal">
                  {project.clientType}
                </p>
              </div>
            </div>
          </RevealSection>
        </div>

        {/* Interactive Gallery with Lightbox Trigger */}
        <div className="mt-20 sm:mt-24">
          <RevealSection className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-label text-gold-text">Gallery</span>
              <h2 className="mt-4 font-serif text-4xl font-light text-charcoal">
                Selected Frames
              </h2>
            </div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Click any image to open fullscreen lightbox
            </p>
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {project.gallery.map((photo, idx) => (
              <RevealSection
                key={photo.url}
                delay={idx * 0.08}
                className={photo.aspect === "landscape" ? "md:col-span-2" : ""}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open image ${idx + 1} in lightbox: ${photo.caption}`}
                  className="group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-beige text-left focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      photo.aspect === "landscape"
                        ? "aspect-[16/9]"
                        : photo.aspect === "portrait"
                          ? "aspect-[4/5]"
                          : "aspect-square"
                    }`}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes={
                        photo.aspect === "landscape"
                          ? "100vw"
                          : "(max-width: 768px) 100vw, 50vw"
                      }
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-dark/0 transition-colors duration-300 group-hover:bg-dark/25"
                    />
                    <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-dark/45 text-on-dark opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="bg-surface px-5 py-3.5 text-sm text-muted">
                    <span className="mr-2 font-sans text-xs tabular-nums text-gold-text">
                      0{idx + 1}
                    </span>
                    {photo.caption}
                  </div>
                </button>
              </RevealSection>
            ))}
          </div>
        </div>
      </div>

      {/* Next Project Banner */}
      <section className="bg-dark py-20 text-on-dark sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="eyebrow-label text-gold-soft">Next Project</span>
              <h2 className="mt-5 font-serif text-4xl font-light text-on-dark sm:text-5xl">
                {nextProject.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-dark-muted">
                {nextProject.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton
                  href={`/projects/${nextProject.slug}`}
                  variant="gold"
                >
                  View Project
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </MagneticButton>
                <MagneticButton href="/#contact" variant="outline-light">
                  Book a Consultation
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </MagneticButton>
              </div>
            </div>

            <Link
              href={`/projects/${nextProject.slug}`}
              data-cursor="view"
              className="group relative block aspect-[16/10] overflow-hidden rounded-2xl lg:col-span-6"
            >
              <Image
                src={nextProject.coverImage}
                alt={nextProject.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Fullscreen Keyboard-Navigable Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#100F0D]/95 p-4 text-on-dark backdrop-blur-md sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between"
            >
              <span className="text-xs tabular-nums uppercase tracking-[0.22em] text-gold-soft">
                0{lightboxIndex + 1} / 0{project.gallery.length} &middot;{" "}
                {project.title}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-on-dark transition-colors hover:border-gold hover:bg-gold hover:text-dark"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            {/* Active Image */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto flex h-[70vh] w-full max-w-6xl items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.url}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activePhoto.url}
                    alt={activePhoto.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {project.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous gallery image"
                    className="absolute left-2 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-dark/60 text-on-dark backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-dark sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next gallery image"
                    className="absolute right-2 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-dark/60 text-on-dark backdrop-blur-sm transition-colors hover:border-gold hover:bg-gold hover:text-dark sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <p
              onClick={(e) => e.stopPropagation()}
              className="mx-auto max-w-2xl text-center text-sm text-on-dark/85"
            >
              {activePhoto.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
