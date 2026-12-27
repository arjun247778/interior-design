"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Logo } from "./Logo";
import { RevealSection } from "@/components/motion/MotionPrimitives";

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("Please enter your email address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-on-dark">
      <div className="mx-auto max-w-7xl px-6 pb-12 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <RevealSection className="grid gap-14 border-b border-dark-border pb-16 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Logo tone="light" />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-dark-muted">
              {siteConfig.footer.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
              {siteConfig.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] text-dark-muted transition-colors hover:text-gold-soft"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Studio Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
              Studio
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-dark-muted">
              {siteConfig.footer.studioLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-on-dark"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
              Visit
            </h3>
            <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed text-dark-muted">
              <p>
                {siteConfig.contact.addressLine1}
                <br />
                {siteConfig.contact.addressLine2}
              </p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-on-dark"
                >
                  {siteConfig.contact.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-on-dark"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </address>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-gold-soft">
              {siteConfig.footer.newsletterEyebrow}
            </span>
            <p className="mt-4 font-serif text-2xl font-light leading-snug text-on-dark">
              {siteConfig.footer.newsletterTitle}
            </p>

            {subscribed ? (
              <div
                role="status"
                className="mt-6 flex items-center gap-3 rounded-xl border border-gold/40 bg-dark-surface px-4 py-3.5 text-sm text-gold-soft"
              >
                <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>{siteConfig.footer.newsletterSuccess}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center border-b border-dark-border pb-2 transition-colors focus-within:border-gold">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder={siteConfig.footer.newsletterPlaceholder}
                    className="w-full bg-transparent text-sm text-on-dark placeholder:text-dark-muted/70 focus:outline-none"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "newsletter-error" : undefined}
                  />
                  <button
                    type="submit"
                    className="ml-3 inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold-soft transition-colors hover:text-on-dark"
                  >
                    {siteConfig.footer.newsletterButton}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>
                {error && (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="mt-2 text-xs text-[#E8A090]"
                  >
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </RevealSection>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-dark-muted sm:flex-row sm:items-center">
          <p>
            &copy; {year} {siteConfig.brand.copyright}
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.footer.legalLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-on-dark"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
