"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "outline-light" | "outline-dark" | "gold";
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

const variantStyles: Record<
  NonNullable<MagneticButtonProps["variant"]>,
  { base: string; fill: string; textHover: string }
> = {
  primary: {
    base: "bg-charcoal text-on-dark border border-charcoal",
    fill: "bg-gold",
    textHover: "group-hover:text-on-dark",
  },
  secondary: {
    base: "bg-gold text-on-dark border border-gold",
    fill: "bg-charcoal",
    textHover: "group-hover:text-on-dark",
  },
  gold: {
    base: "bg-gold text-dark border border-gold",
    fill: "bg-on-dark",
    textHover: "group-hover:text-charcoal",
  },
  "outline-light": {
    base: "bg-transparent text-on-dark border border-on-dark/50",
    fill: "bg-on-dark",
    textHover: "group-hover:text-charcoal",
  },
  "outline-dark": {
    base: "bg-transparent text-charcoal border border-charcoal/40",
    fill: "bg-charcoal",
    textHover: "group-hover:text-on-dark",
  },
};

/**
 * Luxury CTA button with subtle magnetic cursor pull and a smooth sliding fill layer.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  target,
  rel,
  ariaLabel,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.16);
    y.set(relY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const styles = variantStyles[variant];
  const sharedClasses = `group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${styles.base} ${className}`;

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 ${styles.fill}`}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-2.5 transition-colors duration-300 ${styles.textHover}`}
      >
        {children}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className="inline-flex"
    >
      {href ? (
        <Link
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
