"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { MagneticButton } from "@/components/motion/MagneticButton";
import {
  RevealSection,
  SplitWordHeadline,
} from "@/components/motion/MotionPrimitives";

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  budget: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const phoneDigits = values.phone.replace(/\D/g, "");
    if (!values.phone.trim() || phoneDigits.length < 7) {
      next.phone = "Please enter a valid contact number.";
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!values.projectType) {
      next.projectType = "Please select a project type.";
    }
    if (!values.budget) {
      next.budget = "Please select an estimated budget range.";
    }
    if (!values.message.trim() || values.message.trim().length < 15) {
      next.message = "Please share a short note about your space (min 15 characters).";
    }
    return next;
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const target = document.getElementById(`contact-${firstKey}`);
      target?.focus();
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappHref = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.contact.whatsappPrefill
  )}`;

  const errorCount = Object.keys(errors).length;

  const inputBase =
    "mt-2 w-full rounded-xl border bg-background px-4 py-3.5 text-sm text-charcoal placeholder:text-muted/70 transition-colors focus:border-gold focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Consultation Form */}
          <div className="lg:col-span-7">
            <RevealSection>
              <span className="eyebrow-label text-gold-text">
                {siteConfig.contactSection.eyebrow}
              </span>
            </RevealSection>
            <SplitWordHeadline
              as="h2"
              id="contact-heading"
              text={siteConfig.contactSection.title}
              className="mt-5 font-serif text-[clamp(2.4rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-[-0.02em] text-charcoal"
            />
            <RevealSection delay={0.12}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                {siteConfig.contactSection.subtitle}
              </p>
            </RevealSection>

            <RevealSection delay={0.18} className="mt-10">
              {submitted ? (
                <div
                  role="status"
                  className="rounded-3xl border border-gold/40 bg-surface p-8 sm:p-12"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-dark">
                    <Check className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-serif text-3xl font-light text-charcoal">
                    {siteConfig.contactSection.successTitle}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                    {siteConfig.contactSection.successMessage}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <MagneticButton
                      type="button"
                      variant="outline-dark"
                      onClick={() => {
                        setForm(initialForm);
                        setSubmitted(false);
                      }}
                    >
                      Send Another Enquiry
                    </MagneticButton>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-gold hover:text-gold-text"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      {siteConfig.contactSection.whatsappLabel}
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-3xl border border-border bg-surface/65 p-6 shadow-[0_20px_50px_rgba(28,27,25,0.05)] sm:p-10"
                >
                  {errorCount > 0 && (
                    <div
                      role="alert"
                      className="mb-6 rounded-xl border border-[#A63A2E]/30 bg-[#A63A2E]/5 px-4 py-3 text-sm text-[#8F2F24]"
                    >
                      Please review the {errorCount} highlighted field
                      {errorCount > 1 ? "s" : ""} below before submitting.
                    </div>
                  )}

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Clara Lindholm"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "err-name" : undefined}
                        className={`${inputBase} ${
                          errors.name ? "border-[#A63A2E]" : "border-border"
                        }`}
                      />
                      {errors.name && (
                        <p id="err-name" className="mt-1.5 text-xs text-[#A63A2E]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="+44 7700 900123"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "err-phone" : undefined}
                        className={`${inputBase} ${
                          errors.phone ? "border-[#A63A2E]" : "border-border"
                        }`}
                      />
                      {errors.phone && (
                        <p id="err-phone" className="mt-1.5 text-xs text-[#A63A2E]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "err-email" : undefined}
                        className={`${inputBase} ${
                          errors.email ? "border-[#A63A2E]" : "border-border"
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1.5 text-xs text-[#A63A2E]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Project Type */}
                    <div>
                      <label
                        htmlFor="contact-projectType"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal"
                      >
                        Project Type *
                      </label>
                      <select
                        id="contact-projectType"
                        value={form.projectType}
                        onChange={(e) => handleChange("projectType", e.target.value)}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={errors.projectType ? "err-type" : undefined}
                        className={`${inputBase} ${
                          errors.projectType ? "border-[#A63A2E]" : "border-border"
                        } ${!form.projectType ? "text-muted" : ""}`}
                      >
                        <option value="">Select scope</option>
                        {siteConfig.contactSection.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p id="err-type" className="mt-1.5 text-xs text-[#A63A2E]">
                          {errors.projectType}
                        </p>
                      )}
                    </div>

                    {/* Budget */}
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal"
                      >
                        Estimated Budget *
                      </label>
                      <select
                        id="contact-budget"
                        value={form.budget}
                        onChange={(e) => handleChange("budget", e.target.value)}
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={errors.budget ? "err-budget" : undefined}
                        className={`${inputBase} ${
                          errors.budget ? "border-[#A63A2E]" : "border-border"
                        } ${!form.budget ? "text-muted" : ""}`}
                      >
                        <option value="">Select range</option>
                        {siteConfig.contactSection.budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                      {errors.budget && (
                        <p id="err-budget" className="mt-1.5 text-xs text-[#A63A2E]">
                          {errors.budget}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] font-medium uppercase tracking-[0.18em] text-charcoal"
                      >
                        Tell Us About Your Space *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        placeholder="Property location, approximate square footage, desired timeline, and aesthetic vision..."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? "err-message" : undefined}
                        className={`${inputBase} resize-y ${
                          errors.message ? "border-[#A63A2E]" : "border-border"
                        }`}
                      />
                      {errors.message && (
                        <p id="err-message" className="mt-1.5 text-xs text-[#A63A2E]">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton type="submit" variant="primary">
                      <span>{siteConfig.contactSection.submitLabel}</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </MagneticButton>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-[#2C6B4E]/30 bg-[#2C6B4E]/8 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#1E4F38] transition-colors hover:bg-[#2C6B4E] hover:text-white"
                    >
                      <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                      <span>{siteConfig.contactSection.whatsappLabel}</span>
                    </a>
                  </div>
                </form>
              )}
            </RevealSection>
          </div>

          {/* Right Column: Studio Details, Socials & Map */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <RevealSection
              delay={0.16}
              className="space-y-8 rounded-3xl border border-border bg-beige/45 p-8 sm:p-10"
            >
              <div>
                <h3 className="font-serif text-3xl font-light text-charcoal">
                  Visit the Atelier
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Private consultations and material library appointments are welcomed Monday through Saturday.
                </p>
              </div>

              <div className="space-y-5 border-t border-border pt-6 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-charcoal">
                      {siteConfig.contact.addressLine1}
                    </p>
                    <p className="text-muted">{siteConfig.contact.addressLine2}</p>
                    <a
                      href={siteConfig.contact.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-gold-text hover:underline"
                    >
                      Get Directions
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <a
                    href={siteConfig.contact.phoneHref}
                    className="font-medium text-charcoal transition-colors hover:text-gold-text"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>

                <div className="flex items-start gap-4">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-medium text-charcoal transition-colors hover:text-gold-text"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>

                <div className="flex items-start gap-4">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-text"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <p className="text-muted">{siteConfig.contact.hours}</p>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold-text">
                  Connect
                </span>
                <div className="mt-4 flex flex-wrap gap-3">
                  {siteConfig.contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-2 text-xs font-medium text-charcoal transition-colors hover:border-gold hover:text-gold-text"
                    >
                      {social.label}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>
            </RevealSection>

            {/* Interactive Embedded Map */}
            <RevealSection delay={0.24}>
              <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_14px_40px_rgba(28,27,25,0.06)]">
                <iframe
                  title={`${siteConfig.brand.name} studio location map`}
                  src={siteConfig.contact.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 grayscale-[35%] contrast-[0.98]"
                />
              </div>
            </RevealSection>
          </div>
        </div>
      </div>
    </section>
  );
}
