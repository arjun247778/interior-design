"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import {
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";

export function BeforeAfterSection() {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(100, Math.max(0, raw));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const data = siteConfig.beforeAfter;

  return (
    <section
      id="transformation"
      aria-labelledby="transformation-heading"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <RevealSection>
              <span className="eyebrow-label text-gold-text">
                {data.eyebrow}
              </span>
            </RevealSection>
            <SplitWordHeadline
              as="h2"
              id="transformation-heading"
              text={data.title}
              className="mt-5 font-serif text-[clamp(2.4rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-[-0.02em] text-charcoal"
            />
          </div>
          <RevealSection delay={0.12} className="max-w-md">
            <p className="text-base leading-relaxed text-muted">
              {data.subtitle}
            </p>
          </RevealSection>
        </div>

        {/* Comparison Frame */}
        <RevealSection delay={0.18} className="mt-14">
          <div className="overflow-hidden rounded-3xl border border-border bg-surface p-2 shadow-[0_24px_60px_rgba(28,27,25,0.08)] sm:p-3">
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl bg-beige sm:aspect-[16/9]"
            >
              {/* AFTER Layer (Base) */}
              <Image
                src={data.afterImage}
                alt={data.afterAlt}
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="pointer-events-none object-cover"
              />

              {/* BEFORE Layer (Clipped Overlay) */}
              <div
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                className="pointer-events-none absolute inset-0"
              >
                <Image
                  src={data.beforeImage}
                  alt={data.beforeAlt}
                  fill
                  sizes="(max-width: 1280px) 100vw, 1200px"
                  className="object-cover grayscale-[55%] contrast-[0.95] brightness-[0.92]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#2C2822]/20"
                />
              </div>

              {/* Corner Labels */}
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/25 bg-[#161513]/70 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-on-dark backdrop-blur-md sm:left-6 sm:top-6">
                {data.beforeLabel}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-gold/40 bg-gold/90 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-dark backdrop-blur-md sm:right-6 sm:top-6">
                {data.afterLabel}
              </span>

              {/* Vertical Divider & Drag Handle */}
              <div
                style={{ left: `${position}%` }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-on-dark shadow-[0_0_16px_rgba(0,0,0,0.45)]"
              >
                <div
                  className={`absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-background text-charcoal shadow-xl transition-transform duration-150 sm:h-14 sm:w-14 ${
                    isDragging ? "scale-110 ring-4 ring-gold/30" : ""
                  }`}
                >
                  <MoveHorizontal className="h-5 w-5" strokeWidth={1.5} />
                </div>
              </div>

              {/* Accessible invisible keyboard slider */}
              <label htmlFor="before-after-slider" className="sr-only">
                Compare before and after interior transformation
              </label>
              <input
                id="before-after-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                value={Math.round(position)}
                onChange={(e) => setPosition(Number(e.target.value))}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            {/* Metadata & Quick Toggle Strip */}
            <div className="flex flex-col justify-between gap-6 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h3 className="font-serif text-2xl font-normal text-charcoal">
                  {data.projectTitle}
                </h3>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold-text">
                  {data.location} &middot; {data.timeline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPosition(92)}
                  className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-gold hover:text-gold-text"
                >
                  View Before
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(50)}
                  className="cursor-pointer rounded-full border border-border bg-background px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-gold hover:text-gold-text"
                >
                  Split 50/50
                </button>
                <button
                  type="button"
                  onClick={() => setPosition(8)}
                  className="cursor-pointer rounded-full border border-charcoal bg-charcoal px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] text-on-dark transition-colors hover:border-gold hover:bg-gold hover:text-dark"
                >
                  View After
                </button>
              </div>
            </div>
          </div>

          {/* Architectural Intervention Notes */}
          <div className="mt-8 grid gap-6 border-t border-border pt-8 sm:grid-cols-3">
            {data.notes.map((note) => (
              <div key={note.label}>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
                  {note.label}
                </span>
                <p className="mt-1.5 text-sm font-medium text-charcoal">
                  {note.value}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
