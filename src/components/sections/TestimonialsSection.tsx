"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import {
  EDITORIAL_EASE,
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  const items = siteConfig.testimonials;
  const active = items[index];

  const goNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % items.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % items.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, prefersReduced, items.length]);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-dark py-24 text-on-dark sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-dark-border pb-12 sm:flex-row sm:items-end">
          <div>
            <RevealSection>
              <span className="eyebrow-label text-gold-soft">
                {siteConfig.testimonialsSection.eyebrow}
              </span>
            </RevealSection>
            <SplitWordHeadline
              as="h2"
              id="testimonials-heading"
              text={siteConfig.testimonialsSection.title}
              className="mt-5 font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-light leading-[1.08] tracking-[-0.02em] text-on-dark"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Resume testimonial rotation" : "Pause testimonial rotation"}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-dark-border text-dark-muted transition-colors hover:border-gold hover:text-gold-soft"
            >
              {paused ? (
                <Play className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-dark-border text-on-dark transition-colors hover:border-gold hover:bg-gold hover:text-dark"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-dark-border text-on-dark transition-colors hover:border-gold hover:bg-gold hover:text-dark"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Active Testimonial */}
        <div className="mt-14 min-h-[300px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 36 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -36 }
              }
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="grid gap-10 lg:grid-cols-12 lg:items-center"
            >
              {/* Quote */}
              <div className="lg:col-span-8">
                <div
                  className="flex items-center gap-1 text-gold"
                  aria-label={`${active.rating} out of 5 stars`}
                >
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-6 font-serif text-[clamp(1.65rem,3vw,2.6rem)] font-light leading-[1.32] text-on-dark">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-dark-border pt-6">
                  <div>
                    <p className="font-serif text-2xl font-normal text-on-dark">
                      {active.author}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold-soft">
                      {active.role} &middot; {active.location}
                    </p>
                  </div>
                  <span className="rounded-full border border-dark-border bg-dark-surface px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-dark-muted">
                    {active.projectType}
                  </span>
                </div>
              </div>

              {/* Associated Project Thumbnail */}
              <div className="lg:col-span-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-dark-border bg-dark-surface">
                  <Image
                    src={active.image}
                    alt={`${active.projectType} designed for ${active.author}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div
          className="mt-12 flex items-center justify-between"
          role="tablist"
          aria-label="Choose testimonial"
        >
          <div className="flex items-center gap-3">
            {items.map((item, i) => {
              const isSelected = i === index;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-label={`View testimonial ${i + 1} from ${item.author}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-10 bg-gold"
                      : "w-3 bg-dark-border hover:bg-gold/50"
                  }`}
                />
              );
            })}
          </div>
          <span className="font-sans text-xs tabular-nums tracking-[0.22em] text-dark-muted">
            0{index + 1} / 0{items.length}
          </span>
        </div>
      </div>
    </section>
  );
}
