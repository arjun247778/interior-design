"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site.config";
import {
  EditorialRule,
  ParallaxImage,
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  const { about } = siteConfig;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-beige/45 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Asymmetric Portrait Composition */}
          <div className="relative lg:col-span-5">
            <RevealSection>
              <ParallaxImage
                src={about.portraitImage}
                alt={about.portraitAlt}
                strength={26}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="aspect-[4/5] w-full rounded-2xl shadow-[0_24px_60px_rgba(28,27,25,0.1)]"
              />
            </RevealSection>

            {/* Overlapping Secondary Detail Card */}
            <RevealSection
              delay={0.2}
              className="mt-6 hidden sm:block lg:absolute lg:-bottom-10 lg:-right-12 lg:mt-0 lg:w-52"
            >
              <div className="overflow-hidden rounded-2xl border-4 border-background bg-surface shadow-xl">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={about.secondaryImage}
                    alt={about.secondaryAlt}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-3">
                  <p className="font-serif text-lg leading-none text-charcoal">
                    Est. {siteConfig.brand.established}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-gold-text">
                    {siteConfig.brand.city} Studio
                  </p>
                </div>
              </div>
            </RevealSection>
          </div>

          {/* Editorial Founder Story */}
          <div className="lg:col-span-7 lg:pl-10">
            <RevealSection>
              <span className="eyebrow-label text-gold-text">
                {about.eyebrow}
              </span>
            </RevealSection>

            <SplitWordHeadline
              as="h2"
              id="about-heading"
              text={about.headline}
              className="mt-5 font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-light leading-[1.08] tracking-[-0.02em] text-charcoal"
            />

            <RevealSection delay={0.14} className="mt-8 space-y-5">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="max-w-xl text-base leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </RevealSection>

            <RevealSection delay={0.22}>
              <blockquote className="mt-9 border-l-2 border-gold pl-6 font-serif text-2xl font-light italic leading-snug text-charcoal sm:text-[26px]">
                &ldquo;{about.quote}&rdquo;
              </blockquote>
            </RevealSection>

            <RevealSection
              delay={0.28}
              className="mt-9 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-7"
            >
              <div>
                <p className="font-serif text-2xl font-normal text-charcoal">
                  {about.founderName}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-gold-text">
                  {about.founderRole}
                </p>
              </div>

              <MagneticButton href="/#contact" variant="outline-dark">
                Arrange a Studio Visit
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </MagneticButton>
            </RevealSection>
          </div>
        </div>

        {/* Press & Recognition Hairline Strip */}
        <div className="mt-24 pt-4">
          <EditorialRule />
          <div className="mt-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <span className="shrink-0 text-[11px] font-medium uppercase tracking-[0.22em] text-gold-text">
              {about.pressLabel}
            </span>
            <ul className="flex flex-wrap items-center gap-x-9 gap-y-3">
              {about.press.map((publication) => (
                <li
                  key={publication}
                  className="font-serif text-xl font-normal tracking-wide text-charcoal/75 sm:text-2xl"
                >
                  {publication}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
