import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center bg-background px-6 py-32 text-center">
      <span className="eyebrow-label text-gold-text">Error 404</span>
      <h1 className="mt-6 font-serif text-6xl font-light text-charcoal sm:text-7xl">
        Room Not Found
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The page or project you are looking for may have moved or been archived.
      </p>
      <div className="mt-9">
        <MagneticButton href="/" variant="primary">
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Return to Studio
        </MagneticButton>
      </div>
      <Link
        href="/#projects"
        className="mt-6 text-xs uppercase tracking-[0.18em] text-gold-text hover:underline"
      >
        Explore Selected Works
      </Link>
    </section>
  );
}
