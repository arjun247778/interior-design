"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

interface ChapterData {
  id: string;
  number: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  materials: string[];
  image: string;
  alt: string;
  origin: string;
  depthLabel: string;
  ctaLabel: string;
  ctaHref: string;
}

const CHAPTERS: ChapterData[] = siteConfig.walkthrough.chapters;
const TOTAL = CHAPTERS.length;
const STEP = 1 / (TOTAL - 1); // ~0.1667 for 7 continuous frames

function RoomLayer({
  chapter,
  index,
  progress,
}: {
  chapter: ChapterData;
  index: number;
  progress: MotionValue<number>;
}) {
  const center = index * STEP;
  const isFirst = index === 0;
  const isLast = index === TOTAL - 1;

  // Wide seamless cross-dissolves so consecutive linked frames blend like a continuous dolly take
  const opacityInput = isFirst
    ? [0, STEP * 0.35, STEP * 1.05]
    : isLast
      ? [center - STEP * 0.92, center - STEP * 0.18, 1]
      : [
          center - STEP * 0.92,
          center - STEP * 0.18,
          center + STEP * 0.35,
          center + STEP * 1.05,
        ];

  const opacityOutput = isFirst
    ? [1, 1, 0]
    : isLast
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  // Continuous forward camera zoom directed toward each frame's real doorway/next zone (`chapter.origin`)
  const scaleInput = isFirst
    ? [0, STEP * 1.1]
    : isLast
      ? [center - STEP * 0.95, 1]
      : [center - STEP * 0.95, center, center + STEP * 1.1];

  const scaleOutput = isFirst
    ? [1, 1.52]
    : isLast
      ? [0.94, 1.08]
      : [0.94, 1.05, 1.58];

  // Subtle ambient light breathing matching stepping into warm interior light
  const brightnessInput = isFirst
    ? [0, STEP * 0.5, STEP * 1.05]
    : isLast
      ? [center - STEP * 0.92, center, 1]
      : [center - STEP * 0.92, center, center + STEP * 1.05];

  const brightnessOutput = isFirst
    ? [1, 1.03, 1.08]
    : isLast
      ? [0.92, 1, 1.02]
      : [0.92, 1, 1.06];

  const opacity = useTransform(progress, opacityInput, opacityOutput);
  const scale = useTransform(progress, scaleInput, scaleOutput);
  const brightness = useTransform(progress, brightnessInput, brightnessOutput);
  const filter = useTransform(brightness, (v) => `brightness(${v})`);

  // Synchronized editorial text layer for each room
  const textOpacityInput = isFirst
    ? [0, STEP * 0.35, STEP * 0.72]
    : isLast
      ? [center - STEP * 0.45, center - STEP * 0.05, 1]
      : [
          center - STEP * 0.48,
          center - STEP * 0.12,
          center + STEP * 0.25,
          center + STEP * 0.62,
        ];

  const textOpacityOutput = isFirst
    ? [1, 1, 0]
    : isLast
      ? [0, 1, 1]
      : [0, 1, 1, 0];

  const textYInput = isFirst
    ? [0, STEP * 0.72]
    : isLast
      ? [center - STEP * 0.45, center]
      : [center - STEP * 0.48, center, center + STEP * 0.62];

  const textYOutput = isFirst ? [0, -40] : isLast ? [36, 0] : [36, 0, -32];

  const textOpacity = useTransform(progress, textOpacityInput, textOpacityOutput);
  const textY = useTransform(progress, textYInput, textYOutput);
  const textPointerEvents = useTransform(textOpacity, (v) =>
    v > 0.45 ? "auto" : "none"
  );

  // Place plaque opposite the camera zoom target so the doorway you're walking into stays 100% open
  const alignRight = chapter.origin.startsWith("2") || chapter.origin.startsWith("3");

  return (
    <>
      {/* Full-bleed Continuous Camera Layer */}
      <motion.div
        style={{
          opacity,
          scale,
          filter,
          transformOrigin: chapter.origin,
          zIndex: TOTAL - index,
        }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src={chapter.image}
          alt={chapter.alt}
          fill
          priority={index <= 2}
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Synchronized Chapter Text Overlay */}
      <motion.div
        style={{
          opacity: textOpacity,
          y: textY,
          pointerEvents: textPointerEvents,
          zIndex: 30,
        }}
        className={`absolute inset-x-0 bottom-0 mx-auto flex w-full max-w-7xl px-6 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24 ${
          alignRight && !isFirst ? "justify-end" : "justify-start"
        }`}
      >
        {isFirst ? (
          /* Opening Hero Title Over Exterior Villa Approach */
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="eyebrow-label text-gold-soft"
            >
              {chapter.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.12, ease: EDITORIAL_EASE }}
              className="mt-5 font-serif text-[clamp(2.9rem,6.8vw,5.8rem)] font-light leading-[0.98] tracking-[-0.02em] text-on-dark drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            >
              {chapter.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-xl text-base leading-relaxed text-on-dark/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] sm:text-lg"
            >
              {chapter.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <MagneticButton href={chapter.ctaHref} variant="gold">
                {chapter.ctaLabel}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </MagneticButton>

              <span className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.2em] text-on-dark/90">
                <span>{siteConfig.walkthrough.scrollCue}</span>
                <motion.span
                  animate={{ y: [0, 6, 0] }}
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold-soft/50 bg-dark/40 backdrop-blur-sm"
                >
                  <ArrowDown className="h-3.5 w-3.5 text-gold-soft" strokeWidth={1.5} />
                </motion.span>
              </span>
            </motion.div>
          </div>
        ) : (
          /* Floating Translucent Editorial Plaque — positioned clear of travel doorway */
          <div className="max-w-md rounded-2xl border border-gold/30 bg-[#141311]/72 p-6 text-on-dark shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-md sm:max-w-lg sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow-label text-gold-soft">
                {chapter.eyebrow}
              </span>
              <span className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-on-dark/65">
                {chapter.number} / 0{TOTAL}
              </span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-light leading-[1.08] tracking-[-0.015em] text-on-dark sm:text-4xl">
              {chapter.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-on-dark/85 sm:text-[15px]">
              {chapter.description}
            </p>

            {/* Material Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {chapter.materials.map((mat) => (
                <span
                  key={mat}
                  className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-gold-soft"
                >
                  {mat}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/12 pt-5">
              {isLast ? (
                <>
                  <MagneticButton
                    href={chapter.ctaHref}
                    variant="gold"
                    className="px-6 py-3 text-[11px]"
                  >
                    {chapter.ctaLabel}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </MagneticButton>
                  <a
                    href="#stats"
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-on-dark/85 transition-colors hover:text-gold-soft"
                  >
                    Continue Below
                    <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </>
              ) : (
                <Link
                  href={chapter.ctaHref}
                  className="group inline-flex items-center gap-2 border-b border-gold/60 pb-1 text-xs font-medium uppercase tracking-[0.18em] text-on-dark transition-colors hover:text-gold-soft"
                >
                  {chapter.ctaLabel}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
}

/**
 * Full-screen continuous single-house scroll walkthrough.
 * All 7 frames are chain-generated from one another so scrolling glides smoothly
 * from outside the villa, through the pivot door, across the living room and
 * kitchen, and right out the sliding glass doors to the twilight pool terrace.
 */
export function HouseWalkthrough() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [depthMeters, setDepthMeters] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Silky cinema steadicam damping across mouse wheel & trackpad scrolls
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 68,
    damping: 22,
    mass: 0.45,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    const clamped = Math.min(1, Math.max(0, latest));
    const meters = Math.round(clamped * siteConfig.walkthrough.totalDepthMeters);
    setDepthMeters(meters);
    const idx = Math.min(TOTAL - 1, Math.max(0, Math.round(clamped * (TOTAL - 1))));
    setActiveIndex(idx);
  });

  // Preload all 7 frames immediately for stutter-free playback
  useEffect(() => {
    CHAPTERS.forEach((chapter) => {
      const img = new window.Image();
      img.src = chapter.image;
    });
  }, []);

  const jumpToRoom = (idx: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = sectionTop + scrollable * (idx * STEP);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  // Cinema frame opens seamlessly into full-bleed immersion on scroll start
  const frameInset = useTransform(smoothProgress, [0, 0.06], [14, 0]);
  const frameRadius = useTransform(smoothProgress, [0, 0.06], [22, 0]);
  const progressScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  if (prefersReduced) {
    return (
      <section aria-label="Architectural House Tour" className="bg-dark text-on-dark">
        {CHAPTERS.map((chapter, idx) => (
          <div
            key={chapter.id}
            className="relative flex min-h-[85svh] items-end overflow-hidden"
          >
            <Image
              src={chapter.image}
              alt={chapter.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-dark/40" />
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 sm:px-8 lg:px-12">
              <span className="eyebrow-label text-gold-soft">{chapter.eyebrow}</span>
              <h2 className="mt-4 font-serif text-4xl font-light sm:text-6xl">
                {chapter.title}
              </h2>
              <p className="mt-4 max-w-xl text-base text-on-dark/85">
                {chapter.description}
              </p>
            </div>
          </div>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="walkthrough"
      aria-label="Continuous scroll walkthrough inside the residence"
      className="relative h-[720vh] w-full bg-dark"
    >
      {/* Sticky Full-Screen Cinema Viewport */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-dark">
        <motion.div
          style={{
            top: frameInset,
            bottom: frameInset,
            left: frameInset,
            right: frameInset,
            borderRadius: frameRadius,
          }}
          className="absolute overflow-hidden bg-dark shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
        >
          {/* All 7 Chained One-Take Camera Frames */}
          {CHAPTERS.map((chapter, idx) => (
            <RoomLayer
              key={chapter.id}
              chapter={chapter}
              index={idx}
              progress={smoothProgress}
            />
          ))}

          {/* Editorial Vignette Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0E0D0B]/85 via-transparent to-[#0E0D0B]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(14,13,11,0.48)_100%)]"
          />

          {/* Top Gold Hairline Scroll Progress Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[2px] bg-white/10"
          >
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: "left center" }}
              className="h-full w-full bg-gold"
            />
          </div>

          {/* Subtle Cinema Viewfinder Corner Hairlines */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-24 z-30 hidden h-6 w-6 border-l border-t border-gold-soft/45 sm:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-24 z-30 hidden h-6 w-6 border-r border-t border-gold-soft/45 sm:block"
          />

          {/* Right-Side Interactive Room Rail */}
          <nav
            aria-label="Walkthrough rooms"
            className="absolute right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:flex lg:right-10"
          >
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpToRoom(idx)}
                  aria-label={`Jump to ${chapter.number} ${chapter.navLabel}`}
                  className="group flex cursor-pointer items-center gap-3 text-right"
                >
                  <span
                    className={`text-[10px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
                      isActive
                        ? "translate-x-0 text-gold-soft opacity-100"
                        : "translate-x-1 text-on-dark/65 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    {chapter.number} {chapter.navLabel}
                  </span>
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isActive
                        ? "h-2.5 w-2.5 bg-gold shadow-[0_0_12px_rgba(184,149,88,0.85)]"
                        : "h-1.5 w-1.5 bg-white/40 group-hover:bg-gold-soft"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Live Depth Readout (Desktop) */}
          <div
            aria-live="polite"
            className="pointer-events-none absolute bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full border border-white/15 bg-[#141311]/72 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-on-dark/90 backdrop-blur-md sm:flex lg:bottom-8 lg:right-10"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            <span className="tabular-nums text-gold-soft">
              {String(depthMeters).padStart(2, "0")}m
            </span>
            <span className="text-white/30">|</span>
            <span>{CHAPTERS[activeIndex].navLabel}</span>
          </div>

          {/* Mobile Compact Room Indicator */}
          <div className="pointer-events-none absolute bottom-4 left-5 z-40 flex items-center gap-2 rounded-full border border-white/15 bg-[#141311]/75 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-gold-soft backdrop-blur-md sm:hidden">
            <span className="tabular-nums">
              {String(depthMeters).padStart(2, "0")}m
            </span>
            <span>&middot;</span>
            <span className="text-on-dark">{CHAPTERS[activeIndex].navLabel}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
