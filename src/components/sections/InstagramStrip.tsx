"use client";

import Image from "next/image";
import { ArrowUpRight, Heart, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import {
  RevealSection,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function InstagramStrip() {
  const { instagram } = siteConfig;

  return (
    <section
      aria-labelledby="instagram-heading"
      className="bg-surface py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <RevealSection className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow-label text-gold-text">
              {instagram.eyebrow}
            </span>
            <h2
              id="instagram-heading"
              className="mt-4 font-serif text-4xl font-light tracking-tight text-charcoal sm:text-5xl"
            >
              {instagram.title}
            </h2>
            <p className="mt-2 max-w-md text-sm text-muted">
              {instagram.subtitle}
            </p>
          </div>

          <a
            href={instagram.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-gold hover:text-gold-text"
          >
            <Instagram className="h-4 w-4" strokeWidth={1.5} />
            <span>{instagram.handle}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </RevealSection>

        <StaggerGroup
          stagger={0.07}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {instagram.posts.map((post) => (
            <StaggerItem key={post.id}>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${post.caption} — View on Instagram`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-beige"
              >
                <Image
                  src={post.image}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/30 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-3.5 text-on-dark opacity-0 transition-all duration-400 translate-y-2 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="line-clamp-2 text-[11px] leading-snug text-on-dark/90">
                    {post.caption}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium tracking-wider text-gold-soft">
                    <Heart className="h-3 w-3 fill-gold-soft" strokeWidth={1.5} />
                    {post.likes}
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
