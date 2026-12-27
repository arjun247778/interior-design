"use client";

import { siteConfig } from "@/config/site.config";
import {
  AnimatedCounter,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function StatsStrip() {
  return (
    <section
      id="stats"
      aria-label="Studio achievements"
      className="border-b border-border bg-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <StaggerGroup
          stagger={0.1}
          className="grid grid-cols-2 gap-y-10 sm:gap-x-8 lg:grid-cols-4 lg:gap-y-0"
        >
          {siteConfig.stats.map((stat, idx) => (
            <StaggerItem
              key={stat.label}
              className={`flex flex-col ${
                idx > 0
                  ? "lg:border-l lg:border-border lg:pl-10"
                  : ""
              }`}
            >
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                className="font-serif text-5xl font-light leading-none tracking-tight text-charcoal sm:text-6xl"
              />
              <span className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-gold-text">
                {stat.label}
              </span>
              <p className="mt-2 max-w-[200px] text-sm leading-relaxed text-muted">
                {stat.detail}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
