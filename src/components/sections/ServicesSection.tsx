"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import {
  EDITORIAL_EASE,
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeService = siteConfig.services[activeIndex];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-dark py-24 text-on-dark sm:py-32"
    >
      {/* Subtle architectural ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-gold/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-dark-border pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <RevealSection>
              <span className="eyebrow-label text-gold-soft">
                {siteConfig.servicesSection.eyebrow}
              </span>
            </RevealSection>
            <SplitWordHeadline
              as="h2"
              id="services-heading"
              text={siteConfig.servicesSection.title}
              className="mt-5 font-serif text-[clamp(2.4rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-[-0.02em] text-on-dark"
            />
          </div>

          <RevealSection delay={0.12} className="max-w-md">
            <p className="text-base leading-relaxed text-dark-muted">
              {siteConfig.servicesSection.subtitle}
            </p>
          </RevealSection>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Interactive Editorial Service List */}
          <div className="lg:col-span-7">
            {siteConfig.services.map((service, idx) => {
              const isOpen = idx === activeIndex;

              return (
                <div
                  key={service.number}
                  className="border-b border-dark-border transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    aria-expanded={isOpen}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left"
                  >
                    <div className="flex items-baseline gap-6 sm:gap-9">
                      <span
                        className={`font-sans text-xs tracking-[0.22em] transition-colors ${
                          isOpen ? "text-gold-soft" : "text-dark-muted"
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-3xl font-light transition-colors sm:text-4xl ${
                            isOpen
                              ? "text-on-dark"
                              : "text-on-dark/65 group-hover:text-on-dark"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-dark-muted">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "border-gold bg-gold text-dark"
                          : "border-dark-border text-dark-muted group-hover:border-gold/60 group-hover:text-gold-soft"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" strokeWidth={1.5} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key={`content-${service.number}`}
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: 0, opacity: 0 }
                        }
                        animate={
                          prefersReduced
                            ? { opacity: 1 }
                            : { height: "auto", opacity: 1 }
                        }
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-11 pr-4 sm:pl-[4.25rem]">
                          <p className="max-w-xl text-sm leading-relaxed text-on-dark/80">
                            {service.description}
                          </p>
                          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-gold-soft"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 rounded-full bg-gold"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>

                          {/* Mobile inline preview image */}
                          <div className="relative mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl lg:hidden">
                            <Image
                              src={service.image}
                              alt={service.imageAlt}
                              fill
                              sizes="100vw"
                              className="object-cover"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Preview Photography Panel (Desktop) */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-dark-border bg-dark-surface shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.number}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 1.06 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeService.image}
                    alt={activeService.imageAlt}
                    fill
                    sizes="(max-width: 1280px) 42vw, 480px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-dark/85 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-gold-soft">
                      Discipline {activeService.number}
                    </span>
                    <p className="mt-2 font-serif text-3xl font-light text-on-dark">
                      {activeService.title}
                    </p>
                    <Link
                      href="/#contact"
                      className="mt-4 inline-flex items-center gap-1.5 border-b border-gold/60 pb-1 text-xs uppercase tracking-[0.18em] text-on-dark transition-colors hover:text-gold-soft"
                    >
                      Enquire About {activeService.title}
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
