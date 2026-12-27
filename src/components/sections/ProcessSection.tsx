"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import {
  RevealSection,
  SplitWordHeadline,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 55%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <RevealSection>
              <span className="eyebrow-label text-gold-text">
                {siteConfig.processSection.eyebrow}
              </span>
            </RevealSection>
            <SplitWordHeadline
              as="h2"
              id="process-heading"
              text={siteConfig.processSection.title}
              className="mt-5 font-serif text-[clamp(2.4rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-[-0.02em] text-charcoal"
            />
          </div>
          <RevealSection delay={0.12} className="max-w-md">
            <p className="text-base leading-relaxed text-muted">
              {siteConfig.processSection.subtitle}
            </p>
          </RevealSection>
        </div>

        {/* Scroll-linked Progress Line (Desktop) */}
        <div ref={trackRef} className="mt-16">
          <div className="relative mb-10 hidden h-px w-full bg-border lg:block">
            <motion.div
              style={
                prefersReduced
                  ? { scaleX: 1 }
                  : { scaleX: lineScaleX, transformOrigin: "left center" }
              }
              className="h-full w-full bg-gold"
            />
          </div>

          <StaggerGroup
            stagger={0.1}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5"
          >
            {siteConfig.process.map((step) => (
              <StaggerItem key={step.number} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_18px_44px_rgba(28,27,25,0.07)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-4xl font-light text-gold-text">
                        {step.number}
                      </span>
                      <span className="rounded-full border border-border bg-surface px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-normal text-charcoal">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {step.description}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-border/80 pt-4">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-gold-text">
                      Deliverable
                    </span>
                    <p className="mt-1 text-xs font-medium text-charcoal">
                      {step.deliverable}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
