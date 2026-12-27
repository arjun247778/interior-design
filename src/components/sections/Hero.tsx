"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  EDITORIAL_EASE,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";

export function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <section
      ref={containerRef}
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-dark text-on-dark"
    >
      {/* Full-bleed Parallax Media Layer */}
      <motion.div
        style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        {siteConfig.hero.videoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={siteConfig.hero.backgroundImage}
            className="h-full w-full object-cover"
          >
            <source src={siteConfig.hero.videoUrl} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={siteConfig.hero.backgroundImage}
            alt={siteConfig.hero.backgroundAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
      </motion.div>

      {/* Editorial Dark Gradient Overlay for high text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#12110F]/90 via-[#12110F]/45 to-[#12110F]/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#12110F]/70 via-transparent to-[#12110F]/25"
      />

      {/* Hero Foreground Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-36 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24"
      >
        <div className="max-w-4xl">
          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease: EDITORIAL_EASE }}
            className="eyebrow-label text-gold-soft"
          >
            {siteConfig.hero.eyebrow}
          </motion.p>

          <SplitWordHeadline
            text={siteConfig.hero.headline}
            immediate
            delay={0.2}
            className="mt-6 font-serif text-[clamp(3rem,7.2vw,6.25rem)] font-light leading-[0.98] tracking-[-0.02em] text-on-dark"
          />

          <motion.p
            initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.65, ease: EDITORIAL_EASE }}
            className="mt-7 max-w-xl text-base leading-relaxed text-on-dark/85 sm:text-lg"
          >
            {siteConfig.hero.subtitle}
          </motion.p>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.82, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <MagneticButton
              href={siteConfig.hero.primaryCta.href}
              variant="gold"
            >
              {siteConfig.hero.primaryCta.label}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </MagneticButton>

            <Link
              href={siteConfig.hero.secondaryCta.href}
              className="group inline-flex items-center gap-2 border-b border-on-dark/40 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-on-dark/90 transition-colors hover:border-gold-soft hover:text-gold-soft"
            >
              {siteConfig.hero.secondaryCta.label}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </motion.div>
        </div>

        {/* Bottom Architectural Strip */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.05, ease: EDITORIAL_EASE }}
          className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-6 sm:mt-20"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-on-dark/70">
            {siteConfig.hero.highlights.map((item) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          <a
            href="#stats"
            className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-on-dark/75 transition-colors hover:text-gold-soft"
          >
            <span>{siteConfig.hero.scrollLabel}</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
