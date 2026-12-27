"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Logo } from "./Logo";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);
  const [overWalkthrough, setOverWalkthrough] = useState(isHome);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
      if (isHome) {
        const walkthroughEl = document.getElementById("walkthrough");
        if (walkthroughEl) {
          const rect = walkthroughEl.getBoundingClientRect();
          setOverWalkthrough(rect.bottom > 80);
        } else {
          setOverWalkthrough(window.scrollY < window.innerHeight * 0.9);
        }
      } else {
        setOverWalkthrough(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Over dark cinema walkthrough -> light ivory text; over light content sections -> dark charcoal text
  const useLightText = isHome && overWalkthrough && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? useLightText
              ? "border-b border-white/10 bg-[#12110F]/65 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md"
              : "border-b border-border/80 bg-background/88 py-3.5 shadow-[0_8px_32px_rgba(28,27,25,0.06)] backdrop-blur-md"
            : isHome
              ? "border-b border-white/10 bg-transparent py-5"
              : "border-b border-border/60 bg-background/88 py-4 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label={`${siteConfig.brand.name} — Home`}
            className="relative z-50 transition-opacity hover:opacity-85"
          >
            <Logo tone={useLightText ? "light" : "dark"} />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {siteConfig.navigation.items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`group relative py-1 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                  useLightText
                    ? "text-on-dark/90 hover:text-gold-soft"
                    : "text-charcoal/85 hover:text-gold-text"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 ${
                    useLightText ? "bg-gold-soft" : "bg-gold"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <MagneticButton
              href={siteConfig.navigation.ctaHref}
              variant={useLightText ? "outline-light" : "primary"}
              className="px-6 py-3 text-[11px]"
            >
              {siteConfig.navigation.ctaLabel}
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className={`relative z-50 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors lg:hidden ${
              mobileOpen
                ? "border-dark-border bg-dark-surface text-on-dark"
                : useLightText
                  ? "border-white/30 bg-black/20 text-on-dark backdrop-blur-sm"
                  : "border-border bg-surface/80 text-charcoal"
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </header>

      {/* Animated Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-dark px-6 pb-10 pt-28 text-on-dark sm:px-10 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {siteConfig.navigation.items.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReduced ? 0 : 0.12 + idx * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="border-b border-dark-border/80"
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-5 font-serif text-4xl font-light tracking-tight text-on-dark transition-colors hover:text-gold-soft"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans text-xs tracking-[0.2em] text-gold-soft">
                      0{idx + 1}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: EDITORIAL_EASE }}
              className="space-y-6"
            >
              <MagneticButton
                href={siteConfig.navigation.ctaHref}
                variant="gold"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                {siteConfig.navigation.ctaLabel}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
              </MagneticButton>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-dark-border pt-6 text-xs text-dark-muted">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-gold-soft"
                >
                  {siteConfig.contact.email}
                </a>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-gold-soft"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
