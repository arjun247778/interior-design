# Atelier Solène — Interior Design Studio Website

A modern, luxury editorial website for an interior design studio built with **Next.js (App Router)**, **React**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling.

Designed to be rebranded for different clients from **one single file**: [`src/config/site.config.ts`](./src/config/site.config.ts).

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

```bash
npm run build
npm run start
```

---

## How to Rebrand for a New Client

Everything lives in **[`src/config/site.config.ts`](./src/config/site.config.ts)**.

### 1. Brand Name & Logo
Edit `siteConfig.brand`:
- Change `name`, `shortName`, `tagline`, `established`, `city`, and `copyright`.
- To replace the built-in emblem with your client's logo file, place the SVG/PNG in `public/images/` and set:
  ```ts
  logoImage: "/images/logo-dark.svg",      // Shown on light backgrounds
  logoImageDark: "/images/logo-light.svg", // Shown over hero & dark footer
  ```

### 2. Colours & Palette
Edit `siteConfig.colors`. All hex codes are automatically injected as CSS custom properties in `src/app/layout.tsx`, so updating them updates every section, button, accent, border, and dark band instantaneously:
- `background`: Off-white page canvas (`#FAF8F4`)
- `surface` / `beige`: Warm beige rhythm bands
- `charcoal` / `muted`: Body & heading ink on light backgrounds
- `dark` / `darkSurface` / `onDark`: Contrast dark sections (Services, Testimonials, Footer)
- `gold` / `goldHover` / `goldText` / `goldSoft`: Soft gold accent tokens

### 3. Fonts
Headings use **Cormorant Garamond** and body copy uses **DM Sans** (loaded via `next/font/google` in `src/app/layout.tsx`). To switch to **Playfair Display** or **Inter**, replace the font imports in `src/app/layout.tsx`.

### 4. Images & Optional Hero Video
- All photography uses `next/image` with optimised AVIF/WebP delivery.
- Replace any Unsplash URL in `siteConfig.hero`, `siteConfig.projects`, `siteConfig.services`, `siteConfig.beforeAfter`, `siteConfig.about`, `siteConfig.testimonials`, or `siteConfig.instagram`.
- To use local images, drop them inside `public/images/` and reference them as `"/images/your-photo.jpg"`.
- To enable a **looping hero background video**, place an MP4 in `public/videos/hero.mp4` and set `siteConfig.hero.videoUrl = "/videos/hero.mp4"`.
- If you add external image hosts other than `images.unsplash.com`, add them to `images.remotePatterns` in `next.config.ts`.

### 5. Contact Details, Map & WhatsApp
Edit `siteConfig.contact`:
- `phone`, `phoneHref`, `email`, `addressLine1`, `addressLine2`, `hours`
- `whatsappNumber`: digits only including country code (e.g. `"442079460192"`)
- `mapEmbedUrl`: paste any OpenStreetMap or Google Maps embed URL
- `socials`: update links and handles

> **Form submissions**: The consultation form and footer newsletter are fully validated on the client. To send submissions to your email or CRM, connect the `handleSubmit` handler in `src/components/sections/ContactSection.tsx` (and `Footer.tsx`) to Formspree, Resend, or a Next.js API route (`/api/contact`).

### 6. SEO, Meta Tags & Sitemap
Edit `siteConfig.seo` (`siteUrl`, `title`, `description`, `keywords`, `ogImage`). Next.js automatically generates meta tags, Open Graph tags, per-project metadata, `robots.txt`, and `sitemap.xml`.

---

## Deploying to Vercel

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Next.js — leave the build settings as default (`npm run build`).
4. Click **Deploy**.
5. Once live, update `siteConfig.seo.siteUrl` in `src/config/site.config.ts` to your production domain so Open Graph links and `/sitemap.xml` use the correct URL.

## Deploying to Cloudflare Pages

This project is pre-configured for static export (`output: "export"` in `next.config.ts`), which builds directly into `out/`:

1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select your GitHub repository (`arjun247778/interior-design`).
3. Use these build settings:
   - **Framework preset:** `Next.js (Static HTML Export)` (or `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variable (optional):** `NODE_VERSION` = `20`
4. Click **Save and Deploy**.
5. Once live, update `siteConfig.seo.siteUrl` in `src/config/site.config.ts` to your `*.pages.dev` or custom domain and push again.

---

## Project Structure

```text
src/
├── config/site.config.ts        # Single file for brand, colours, images & copy
├── app/
│   ├── layout.tsx               # Google Fonts, SEO/OG, theme CSS variables
│   ├── template.tsx             # Smooth route transitions
│   ├── page.tsx                 # Homepage (all 10 editorial sections)
│   ├── projects/[slug]/page.tsx # Dynamic project detail pages
│   ├── sitemap.ts               # Auto-generated sitemap.xml
│   └── robots.ts                # SEO robots.txt
└── components/
    ├── motion/                  # Framer Motion primitives, magnetic button, Lenis, View cursor
    ├── layout/                  # Navbar, mobile menu, Logo, Footer
    ├── sections/                # Hero, Stats, Projects, Services, Process, Before/After, About, Testimonials, Instagram, Contact
    └── projects/                # Project detail client view & fullscreen keyboard lightbox
```
