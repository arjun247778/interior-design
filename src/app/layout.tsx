import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { siteConfig } from "@/config/site.config";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CustomCursor } from "@/components/motion/CustomCursor";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.seo.siteUrl),
  title: {
    default: siteConfig.seo.title,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.description,
  keywords: siteConfig.seo.keywords,
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.seo.siteUrl,
    siteName: siteConfig.brand.name,
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.brand.name} — Luxury Interior Design`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Inject theme colors directly from src/config/site.config.ts for instant one-file rebranding
  const themeStyle = {
    "--site-bg": siteConfig.colors.background,
    "--site-surface": siteConfig.colors.surface,
    "--site-beige": siteConfig.colors.beige,
    "--site-border": siteConfig.colors.border,
    "--site-charcoal": siteConfig.colors.charcoal,
    "--site-muted": siteConfig.colors.muted,
    "--site-dark": siteConfig.colors.dark,
    "--site-dark-surface": siteConfig.colors.darkSurface,
    "--site-dark-border": siteConfig.colors.darkBorder,
    "--site-dark-muted": siteConfig.colors.darkMuted,
    "--site-gold": siteConfig.colors.gold,
    "--site-gold-hover": siteConfig.colors.goldHover,
    "--site-gold-text": siteConfig.colors.goldText,
    "--site-gold-soft": siteConfig.colors.goldSoft,
    "--site-on-dark": siteConfig.colors.onDark,
  } as React.CSSProperties;

  return (
    <html
      lang="en"
      style={themeStyle}
      className={`${cormorant.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-charcoal antialiased">
        <MotionConfig reducedMotion="user">
          <SmoothScroll>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-charcoal focus:px-5 focus:py-2.5 focus:text-xs focus:uppercase focus:tracking-widest focus:text-on-dark"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content">{children}</main>
            <Footer />
            <CustomCursor />
          </SmoothScroll>
        </MotionConfig>
      </body>
    </html>
  );
}
