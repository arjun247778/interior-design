import Image from "next/image";
import { siteConfig } from "@/config/site.config";

interface LogoProps {
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Renders an uploaded logo image if configured in site.config.ts,
 * otherwise renders a clean monoline architectural emblem paired with the studio serif wordmark.
 */
export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const customLogo =
    tone === "light" && siteConfig.brand.logoImageDark
      ? siteConfig.brand.logoImageDark
      : siteConfig.brand.logoImage;

  if (customLogo) {
    return (
      <span className={`relative inline-flex items-center ${className}`}>
        <Image
          src={customLogo}
          alt={siteConfig.brand.name}
          width={160}
          height={40}
          className="h-8 w-auto object-contain"
          priority
        />
      </span>
    );
  }

  const textClass = tone === "light" ? "text-on-dark" : "text-charcoal";
  const subClass = tone === "light" ? "text-gold-soft" : "text-gold-text";

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="29"
          height="29"
          rx="14.5"
          stroke="currentColor"
          strokeWidth="1"
          className="text-gold"
        />
        <path
          d="M11 22V14.5C11 11.4624 13.2386 9 16 9C18.7614 9 21 11.4624 21 14.5V22"
          stroke="currentColor"
          strokeWidth="1.2"
          className={textClass}
        />
        <line
          x1="8.5"
          y1="22"
          x2="23.5"
          y2="22"
          stroke="currentColor"
          strokeWidth="1"
          className="text-gold"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl font-medium tracking-[0.06em] sm:text-[22px] ${textClass}`}
        >
          {siteConfig.brand.name}
        </span>
        <span
          className={`mt-1 text-[9px] font-medium uppercase tracking-[0.28em] ${subClass}`}
        >
          Interior Architecture
        </span>
      </span>
    </span>
  );
}
