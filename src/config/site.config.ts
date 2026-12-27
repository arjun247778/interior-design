/**
 * ╔══════════════════════════════════════════════════════════════════════════╗
 * ║                    SINGLE-FILE STUDIO CONFIGURATION                      ║
 * ║                                                                          ║
 * ║  Edit this single file to rebrand the entire website for any interior    ║
 * ║  design studio client: colours, logo, fonts note, copy, contact details, ║
 * ║  Unsplash/local images, projects, services, process steps & SEO tags.    ║
 * ╚══════════════════════════════════════════════════════════════════════════╝
 */

export type ProjectCategory = "All" | "Living Room" | "Bedroom" | "Kitchen" | "Office";

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  location: string;
  year: string;
  area: string;
  duration: string;
  clientType: string;
  coverImage: string;
  coverAlt: string;
  aspectClass: string; // Controls masonry rhythm
  summary: string;
  story: string[];
  materials: string[];
  highlights: { label: string; value: string }[];
  gallery: {
    url: string;
    alt: string;
    caption: string;
    aspect: "landscape" | "portrait" | "square";
  }[];
}

export interface ServiceItem {
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  projectType: string;
  rating: number;
  image: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  likes: string;
  url: string;
}

export const siteConfig = {
  brand: {
    name: "Atelier Solène",
    shortName: "Solène",
    monogram: "AS",
    // Set logoImage to "/images/logo.svg" or an external URL to use an image logo instead of the built-in emblem + wordmark
    logoImage: null as string | null,
    logoImageDark: null as string | null,
    tagline: "Timeless architectural interiors crafted for quiet living.",
    established: "2014",
    city: "London",
    copyright: "Atelier Solène Studio Ltd. All rights reserved.",
  },

  /**
   * Changing any hex code here automatically updates CSS custom properties
   * across every light/dark section, button, accent, border, and cursor.
   */
  colors: {
    background: "#FAF8F4", // Warm off-white editorial canvas
    surface: "#F2EDE5", // Soft linen card/band background
    beige: "#E6DDD0", // Warm sand/beige accent band
    border: "#D8CEC0", // Thin hairline dividers
    charcoal: "#1C1B19", // Primary charcoal ink
    muted: "#5C564E", // Accessible secondary text (>= 5.5:1 on #FAF8F4)
    dark: "#161513", // Contrast dark section background
    darkSurface: "#201E1B", // Dark section elevated surface
    darkBorder: "#34302B", // Hairline dividers on dark surfaces
    darkMuted: "#B7AEA1", // Accessible secondary text on dark surfaces
    gold: "#B89558", // Soft champagne gold accent (borders, icons, highlights)
    goldHover: "#C9A86C", // Slightly luminous hover gold
    goldText: "#836532", // Darker bronze-gold for small text on light backgrounds (>= 4.5:1 contrast)
    goldSoft: "#DFC99D", // Soft gold for text/highlights on dark backgrounds
    onDark: "#F7F3EC", // Crisp warm ivory text on dark surfaces
  },

  seo: {
    siteUrl: "https://interior-design.ag247778.workers.dev",
    title: "Atelier Solène — Bespoke Luxury Interior Design Studio",
    titleTemplate: "%s | Atelier Solène",
    description:
      "Atelier Solène is a luxury interior design studio specializing in residential, commercial, space planning, 3D visualisation, and turnkey architectural execution.",
    keywords: [
      "luxury interior design studio",
      "bespoke residential interiors",
      "architectural space planning",
      "3D interior visualisation",
      "turnkey interior execution",
      "minimalist editorial interiors",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=630&q=85",
    locale: "en_GB",
  },

  contact: {
    phone: "+44 20 7946 0192",
    phoneHref: "tel:+442079460192",
    // Digits only with country code, used for https://wa.me/<number>
    whatsappNumber: "442079460192",
    whatsappPrefill:
      "Hello Atelier Solène, I would love to schedule a free interior design consultation.",
    email: "studio@ateliersolene.com",
    addressLine1: "28 Mount Street, Mayfair",
    addressLine2: "London W1K 2RN, United Kingdom",
    hours: "Mon – Fri · 09:30 – 18:30 (Sat by appointment)",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=-0.1558%2C51.5064%2C-0.1448%2C51.5122&layer=mapnik&marker=51.5093%2C-0.1503",
    mapDirectionsUrl:
      "https://maps.google.com/?q=28+Mount+Street,+Mayfair,+London+W1K+2RN",
    socials: [
      { label: "Instagram", href: "https://instagram.com", handle: "@ateliersolene" },
      { label: "Pinterest", href: "https://pinterest.com", handle: "ateliersolene" },
      { label: "LinkedIn", href: "https://linkedin.com", handle: "atelier-solene" },
      { label: "Houzz", href: "https://houzz.com", handle: "Atelier Solène" },
    ],
  },

  navigation: {
    items: [
      { label: "Projects", href: "/#projects" },
      { label: "Services", href: "/#services" },
      { label: "Process", href: "/#process" },
      { label: "About", href: "/#about" },
      { label: "Contact", href: "/#contact" },
    ],
    ctaLabel: "Book Consultation",
    ctaHref: "/#contact",
  },

  hero: {
    eyebrow: "London · Milan · Private Residences",
    headline: "Spaces Shaped With Quiet Permanence",
    subtitle:
      "We design warm, architectural interiors where natural stone, tailored timber, and measured light compose enduring sanctuaries for living and working.",
    primaryCta: {
      label: "Book a Free Consultation",
      href: "/#contact",
    },
    secondaryCta: {
      label: "Explore Selected Works",
      href: "/#projects",
    },
    // Optional looping background video URL (e.g. "/videos/hero.mp4"). Leave null to display the full-bleed hero image.
    videoUrl: null as string | null,
    backgroundImage:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85",
    backgroundAlt:
      "Sunlit luxury minimalist living room featuring warm travertine, linen seating, and architectural oak joinery",
    scrollLabel: "Scroll to discover",
    highlights: [
      "Bespoke Residential",
      "Turnkey Delivery",
      "Architectural Millwork",
    ],
  },

  /**
   * Scroll-driven "Walk Into The House" cinematic experience.
   * All 6 frames share an exact centered one-point symmetry perspective so
   * scrolling smoothly dollies straight through each doorway.
   */
  walkthrough: {
    totalDepthMeters: 48,
    scrollCue: "Scroll to step inside",
    chapters: [
      {
        id: "entrance",
        number: "01",
        navLabel: "Entrance",
        eyebrow: "Chapter 01 · Arrival · London & Milan",
        title: "Spaces Shaped With Quiet Permanence",
        description:
          "Scroll slowly to step through the pivot doorway and walk room by room inside our signature architectural residence.",
        materials: ["Limestone Facade", "Bronze Pivot Door", "Olive Courtyard"],
        image: "/images/journey-01-exterior.jpg",
        alt: "Twilight exterior approach looking straight into the open luxury villa doorway",
        depthLabel: "00m · Exterior",
        ctaLabel: "Book a Free Consultation",
        ctaHref: "/#contact",
      },
      {
        id: "foyer",
        number: "02",
        navLabel: "Foyer",
        eyebrow: "Chapter 02 · Threshold",
        title: "The Limestone Foyer",
        description:
          "Hand-trowelled limewash arches and concealed brass coves draw morning light deep into the heart of the home.",
        materials: ["Mineral Limewash", "European Oak", "Travertine Consoles"],
        image: "/images/journey-02-foyer.jpg",
        alt: "Grand double-height limestone archway foyer leading straight toward the sunlit living salon",
        depthLabel: "09m · Entry Hall",
        ctaLabel: "Explore Living Works",
        ctaHref: "/#projects",
      },
      {
        id: "living",
        number: "03",
        navLabel: "Living",
        eyebrow: "Chapter 03 · Gathering",
        title: "The Linen Salon",
        description:
          "Symmetrical Belgian linen seating frames a monolithic travertine hearth, keeping sightlines completely clear toward the kitchen beyond.",
        materials: ["Belgian Bouclé", "Honed Travertine", "Unlacquered Brass"],
        image: "/images/journey-03-living.jpg",
        alt: "Warm beige minimalist living room salon framing the glowing marble kitchen ahead",
        depthLabel: "20m · Main Salon",
        ctaLabel: "View Belgravia Salon",
        ctaHref: "/projects/belgravia-limestone-salon",
      },
      {
        id: "kitchen",
        number: "04",
        navLabel: "Kitchen",
        eyebrow: "Chapter 04 · Craft",
        title: "Calacatta & Walnut Kitchen",
        description:
          "Fluted walnut joinery conceals utility walls behind pocket doors, anchored by a sculptural marble island lit with warm brass pendants.",
        materials: ["Calacatta Marble", "Fluted Walnut", "Aged Brass"],
        image: "/images/journey-04-kitchen.jpg",
        alt: "Minimalist luxury marble island kitchen flanked by fluted walnut cabinetry opening to bedroom",
        depthLabel: "30m · Culinary Core",
        ctaLabel: "View Kitchen Project",
        ctaHref: "/projects/marylebone-travertine-kitchen",
      },
      {
        id: "suite",
        number: "05",
        navLabel: "Suite",
        eyebrow: "Chapter 05 · Stillness",
        title: "The Quiet Sanctuary Suite",
        description:
          "Acoustic softness, alabaster evening sconces, and sheer ivory drapery open seamlessly onto the private twilight terrace.",
        materials: ["Sand Linen", "Alabaster Sconces", "Wool Carpet"],
        image: "/images/journey-05-sanctuary.jpg",
        alt: "Serene warm beige luxury bedroom suite opening onto a twilight reflecting pool",
        depthLabel: "39m · Primary Suite",
        ctaLabel: "View Bedroom Suite",
        ctaHref: "/projects/kensington-linen-suite",
      },
      {
        id: "courtyard",
        number: "06",
        navLabel: "Courtyard",
        eyebrow: "Chapter 06 · Resolution",
        title: "Designed From Threshold To Garden",
        description:
          "Every proportion, stone vein, and lighting circuit works together as one calm, cohesive sanctuary — crafted turnkey for enduring living.",
        materials: ["Travertine Terrace", "Mirror Pool", "Architectural Light"],
        image: "/images/journey-06-courtyard.jpg",
        alt: "Tranquil twilight courtyard reflecting pool flanked by illuminated olive trees",
        depthLabel: "48m · Courtyard",
        ctaLabel: "Book a Free Consultation",
        ctaHref: "/#contact",
      },
    ],
  },

  stats: [
    {
      value: 140,
      suffix: "+",
      label: "Projects Completed",
      detail: "Residences, penthouses & boutique spaces",
    },
    {
      value: 12,
      suffix: "+",
      label: "Years of Practice",
      detail: "Crafting timeless spaces since 2014",
    },
    {
      value: 98,
      suffix: "%",
      label: "Happy Clients",
      detail: "Returning patrons & private referrals",
    },
    {
      value: 24,
      suffix: "",
      label: "Design Awards",
      detail: "International editorial & craft honours",
    },
  ],

  projectsSection: {
    eyebrow: "Selected Portfolio",
    title: "Curated Interiors",
    subtitle:
      "A living archive of private homes, calm sanctuaries, culinary rooms, and focused workspaces shaped around natural materiality.",
    categories: [
      "All",
      "Living Room",
      "Bedroom",
      "Kitchen",
      "Office",
    ] as ProjectCategory[],
  },

  projects: [
    {
      slug: "belgravia-limestone-salon",
      title: "Belgravia Limestone Salon",
      subtitle: "Double-height drawing room steeped in chalky lime plaster and smoked oak",
      category: "Living Room",
      location: "Belgravia, London",
      year: "2025",
      area: "3,400 sq ft",
      duration: "9 months",
      clientType: "Private Residence",
      coverImage:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Warm minimalist Belgravia living room with sculpted neutral sofa and architectural fireplace",
      aspectClass: "aspect-[4/5]",
      summary:
        "A Grade II townhouse reimagined around calm symmetry, monolithic limestone hearths, and tactile bouclé upholstery.",
      story: [
        "Our brief was to bring quiet warmth to a lofty Georgian salon without muting its original cornicing and soaring sash windows. We began by stripping back decades of glossy paint in favour of hand-trowelled mineral limewash in a warm alabaster tone.",
        "Custom low-slung seating upholstered in Belgian linen anchors the central hearth, allowing daylight to wash unimpeded across wide-plank European oak flooring. Every piece of brass hardware was left unlacquered to gather patina gracefully over time.",
      ],
      materials: [
        "Honed French Limestone",
        "Belgian Bouclé Linen",
        "Smoked European Oak",
        "Unlacquered Brushed Brass",
      ],
      highlights: [
        { label: "Location", value: "Belgravia, London" },
        { label: "Year", value: "2025" },
        { label: "Floor Area", value: "3,400 sq ft" },
        { label: "Scope", value: "Full Turnkey Interior" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85",
          alt: "Main salon seating arrangement facing natural daylight",
          caption: "The main salon pairs hand-trowelled lime plaster with low-profile linen seating.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
          alt: "Architectural lounge vignette with soft neutral tones",
          caption: "Layered neutral textures create visual depth without clutter.",
          aspect: "portrait",
        },
        {
          url: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1200&q=85",
          alt: "Sculptural travertine coffee table and oak panelling",
          caption: "Bespoke travertine table surrounded by curved dining and lounge forms.",
          aspect: "portrait",
        },
        {
          url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
          alt: "Open-plan transition toward terrace doors",
          caption: "Floor-to-ceiling glazing extends the living room toward the walled garden.",
          aspect: "landscape",
        },
      ],
    },
    {
      slug: "marylebone-travertine-kitchen",
      title: "Marylebone Travertine Kitchen",
      subtitle: "Sculptural monolithic island wrapped in warm walnut and veined marble",
      category: "Kitchen",
      location: "Marylebone, London",
      year: "2025",
      area: "1,150 sq ft",
      duration: "5 months",
      clientType: "Townhouse Renovation",
      coverImage:
        "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Modern luxury kitchen with marble countertops, island seating, and warm lighting",
      aspectClass: "aspect-[4/3]",
      summary:
        "A serene culinary centrepiece blending concealed appliance walls, honed Calacatta surfaces, and hand-rubbed brass tapware.",
      story: [
        "Designed for a couple who entertain weekly yet crave gallery-like stillness during quiet mornings, this kitchen conceals all utility behind pocket-door walnut joinery.",
        "The cantilevered stone island anchors the room like a piece of sculpture, lit by warm linear grazing underneath the toe-kick and delicate blown-glass pendants overhead.",
      ],
      materials: [
        "Calacatta Viola Marble",
        "Fluted American Walnut",
        "Patina Bronze Hardware",
        "Tadelakt Plaster Backsplash",
      ],
      highlights: [
        { label: "Location", value: "Marylebone, London" },
        { label: "Year", value: "2025" },
        { label: "Floor Area", value: "1,150 sq ft" },
        { label: "Scope", value: "Kitchen & Dining Joinery" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=1600&q=85",
          alt: "Wide view of the marble kitchen island and cabinetry",
          caption: "Honed marble wraps seamlessly around the waterfall island.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=85",
          alt: "Bright natural light across minimalist kitchen cabinetry",
          caption: "Soft daylight softens the crisp geometric joinery lines.",
          aspect: "square",
        },
        {
          url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85",
          alt: "Culinary workspace with concealed storage and warm wood accents",
          caption: "Full-height cabinetry integrates pantry and coffee station behind pocket doors.",
          aspect: "landscape",
        },
      ],
    },
    {
      slug: "kensington-linen-suite",
      title: "Kensington Linen Suite",
      subtitle: "Restorative primary bedroom cocooned in muted sand, wool, and soft shadow",
      category: "Bedroom",
      location: "South Kensington, London",
      year: "2024",
      area: "920 sq ft",
      duration: "4 months",
      clientType: "Apartment Suite",
      coverImage:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Minimalist warm luxury bedroom with layered beige linens and soft sunlight",
      aspectClass: "aspect-[3/4]",
      summary:
        "Acoustic serenity meets hotel-calibre tailoring in a monochrome warm-beige suite crafted for deep rest.",
      story: [
        "Every surface inside the Kensington suite was chosen for acoustic softness and tactile calm—from hand-knotted New Zealand wool carpeting to bespoke silk-blend blackout drapery tucked cleanly into recessed ceiling coffers.",
        "Warm alabaster bedside sconces cast a gentle evening glow onto the custom oak headboard, eliminating harsh overhead glare entirely.",
      ],
      materials: [
        "Washed Stone Linen",
        "New Zealand Hand-Knotted Wool",
        "Brushed White Oak",
        "Alabaster Wall Sconces",
      ],
      highlights: [
        { label: "Location", value: "South Kensington" },
        { label: "Year", value: "2024" },
        { label: "Floor Area", value: "920 sq ft" },
        { label: "Scope", value: "Primary Suite & Dressing" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
          alt: "Primary bedroom wide composition in warm neutral palette",
          caption: "Layered sand and oatmeal textiles establish effortless serenity.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1200&q=85",
          alt: "Soft linen bedding and minimalist timber nightstand",
          caption: "Bespoke bedside joinery conceals charging ports and reading controls.",
          aspect: "portrait",
        },
        {
          url: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1600&q=85",
          alt: "Secondary guest suite in warm understated tones",
          caption: "Recessed drapery tracks frame calm morning garden views.",
          aspect: "landscape",
        },
      ],
    },
    {
      slug: "mayfair-executive-atelier",
      title: "Mayfair Executive Atelier",
      subtitle: "Private family office and architectural boardroom shaped in smoked timber",
      category: "Office",
      location: "Mayfair, London",
      year: "2025",
      area: "2,800 sq ft",
      duration: "6 months",
      clientType: "Commercial Studio",
      coverImage:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Modern architectural office space with warm wood, glass partitions, and abundant natural light",
      aspectClass: "aspect-[4/3]",
      summary:
        "A serene workplace that swaps corporate sterility for gallery-grade proportions, acoustic panelling, and residential warmth.",
      story: [
        "Commissioned by an independent investment partnership, the brief asked for a headquarters that felt closer to a private architectural library than a conventional office.",
        "Slatted walnut acoustic baffles, bronze-framed fluted glass partitions, and a monolithic travertine reception desk create fluid privacy without interrupting northern daylight.",
      ],
      materials: [
        "Saddle-Stitched Leather",
        "Acoustic Smoked Walnut",
        "Bronze-Framed Glass",
        "Roman Travertine",
      ],
      highlights: [
        { label: "Location", value: "Mayfair, London" },
        { label: "Year", value: "2025" },
        { label: "Floor Area", value: "2,800 sq ft" },
        { label: "Scope", value: "Space Planning & Turnkey" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
          alt: "Main studio floor with minimalist timber work tables",
          caption: "Open collaborative bays separated by bronze architectural glazing.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=85",
          alt: "Executive boardroom with long architectural table",
          caption: "The main boardroom balances acoustic comfort with crisp daylight.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85",
          alt: "Quiet private reading corner with sculptural seating",
          caption: "An informal client lounge finished in oatmeal wool and warm oak.",
          aspect: "square",
        },
      ],
    },
    {
      slug: "chelsea-courtyard-residence",
      title: "Chelsea Courtyard Residence",
      subtitle: "Indoor-outdoor family pavilion unified by pale terrazzo and linen",
      category: "Living Room",
      location: "Chelsea, London",
      year: "2024",
      area: "4,100 sq ft",
      duration: "11 months",
      clientType: "Private Villa",
      coverImage:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Architectural sunlit residence opening seamlessly onto landscaped courtyard",
      aspectClass: "aspect-[4/3]",
      summary:
        "A serene architectural renovation framing courtyard greenery from every room through clean horizontal sightlines.",
      story: [
        "We restructured the ground floor to remove three dark corridors, replacing them with a single luminous axis connecting the front library to the rear garden terrace.",
        "Warm matte terrazzo runs continuously inside and out, reinforcing the feeling of calm spatial expansion through every season.",
      ],
      materials: [
        "Venetian Warm Terrazzo",
        "Natural Linen Drapery",
        "Bleached Ash Joinery",
        "Brushed Antique Brass",
      ],
      highlights: [
        { label: "Location", value: "Chelsea, London" },
        { label: "Year", value: "2024" },
        { label: "Floor Area", value: "4,100 sq ft" },
        { label: "Scope", value: "Architecture & Interiors" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
          alt: "Exterior-interior pavilion elevation at golden hour",
          caption: "Wide sliding glass walls frame the landscaped courtyard garden.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85",
          alt: "Sun-drenched seating lounge looking onto greenery",
          caption: "Low modular sofas preserve unbroken garden sightlines.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1200&q=85",
          alt: "Curated ceramic vessels and sculptural lounge chair",
          caption: "Collected artisanal ceramics punctuate the quiet architectural backdrop.",
          aspect: "portrait",
        },
      ],
    },
    {
      slug: "notting-hill-pantry-house",
      title: "Notting Hill Pantry House",
      subtitle: "Light-filled family kitchen pairing honed quartzite with artisanal joinery",
      category: "Kitchen",
      location: "Notting Hill, London",
      year: "2024",
      area: "980 sq ft",
      duration: "4 months",
      clientType: "Private Residence",
      coverImage:
        "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Warm contemporary luxury kitchen featuring sunlit island and clean oak cabinetry",
      aspectClass: "aspect-[4/5]",
      summary:
        "Handcrafted cabinetry, soft stone veining, and unhurried dining proportions for a bustling creative household.",
      story: [
        "Set inside a Victorian stucco terrace, this kitchen marries period generosity with contemporary restraint. We positioned a bespoke banquette beneath the tall garden window to draw family life toward the light.",
        "Matte quartz-veined stone counters sit beside chalky warm-beige cabinetry milled in our Cotswolds partner workshop.",
      ],
      materials: [
        "Honed Taj Mahal Quartzite",
        "Hand-Painted Ash Cabinetry",
        "Aged Brass Pulls",
        "Limewash Walls",
      ],
      highlights: [
        { label: "Location", value: "Notting Hill, London" },
        { label: "Year", value: "2024" },
        { label: "Floor Area", value: "980 sq ft" },
        { label: "Scope", value: "Kitchen Design & Fit-Out" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1600&q=85",
          alt: "Full perspective of the Notting Hill kitchen island",
          caption: "Tailored joinery in soft sand tones elevates everyday rituals.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1200&q=85",
          alt: "Minimalist countertop styling and natural ceramics",
          caption: "Warm stone surfaces paired with matte handmade pottery.",
          aspect: "portrait",
        },
      ],
    },
    {
      slug: "como-retreat-bedroom",
      title: "Como Retreat Suite",
      subtitle: "Lakeside sanctuary framed in pale timber, travertine, and gauzy linen",
      category: "Bedroom",
      location: "Lake Como, Italy",
      year: "2024",
      area: "1,080 sq ft",
      duration: "6 months",
      clientType: "Holiday Villa",
      coverImage:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Boutique luxury bedroom suite with warm timber accents and calm hotel aesthetic",
      aspectClass: "aspect-[4/3]",
      summary:
        "Effortless Italian minimalism designed to keep full focus on shimmering morning water reflections and quiet air.",
      story: [
        "Drawing inspiration from Milanese rationalism, we pared every detail back to pure proportion: floating walnut bedside shelves, monolithic stone bath thresholds, and crisp percale linens.",
        "Warm indirect coves mirror the late-afternoon glow off the lake so the suite transitions effortlessly from daylight sanctuary to intimate evening retreat.",
      ],
      materials: [
        "Italian Walnut Veneer",
        "Honed Silver Travertine",
        "Egyptian Percale Linen",
        "Hand-Blown Murano Glass",
      ],
      highlights: [
        { label: "Location", value: "Lake Como, Italy" },
        { label: "Year", value: "2024" },
        { label: "Floor Area", value: "1,080 sq ft" },
        { label: "Scope", value: "Villa Suite Interiors" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85",
          alt: "Wide view of the lakeside bedroom suite",
          caption: "Clean architectural framing creates a serene Mediterranean calm.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1200&q=85",
          alt: "Warm sunlit suite vignette with lounge armchair",
          caption: "A sunlit reading nook complements the main sleeping terrace.",
          aspect: "portrait",
        },
      ],
    },
    {
      slug: "shoreditch-creative-library",
      title: "Shoreditch Creative Library",
      subtitle: "Architectural workspace sculpted from raw concrete, birch, and warm light",
      category: "Office",
      location: "Shoreditch, London",
      year: "2023",
      area: "1,950 sq ft",
      duration: "5 months",
      clientType: "Design Agency",
      coverImage:
        "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=1400&q=85",
      coverAlt: "Editorial studio interior blending calm minimalism with bespoke wooden seating",
      aspectClass: "aspect-[3/4]",
      summary:
        "A contemplative design studio pairing material honesty with generous daylight and museum-quiet storage.",
      story: [
        "Built for an architectural book publisher and branding practice, this loft space replaces noisy open-plan benches with intimate timber study alcoves and a central display table.",
        "Warm diffused pendants and natural linen blinds keep glare off print proofs throughout the day.",
      ],
      materials: [
        "Architectural Birch Ply",
        "Honed Microcement",
        "Raw Natural Linen",
        "Blackened Steel Shelving",
      ],
      highlights: [
        { label: "Location", value: "Shoreditch, London" },
        { label: "Year", value: "2023" },
        { label: "Floor Area", value: "1,950 sq ft" },
        { label: "Scope", value: "Commercial Fit-Out" },
      ],
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1593696140826-c58b021acf8b?auto=format&fit=crop&w=1600&q=85",
          alt: "Minimalist studio interior with calm architectural lighting",
          caption: "Curated quiet zones foster deep creative concentration.",
          aspect: "landscape",
        },
        {
          url: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=85",
          alt: "Minimalist sunlit studio desk vignette",
          caption: "Tactile natural surfaces soften the converted loft shell.",
          aspect: "portrait",
        },
      ],
    },
  ] as ProjectItem[],

  servicesSection: {
    eyebrow: "Capabilities",
    title: "Disciplined Craft From First Sketch To Final Key",
    subtitle:
      "Whether shaping a private residence or a flagship workspace, our studio offers cohesive direction across architecture, styling, and procurement.",
  },

  services: [
    {
      number: "01",
      title: "Residential",
      shortDescription: "Bespoke homes, penthouses, and townhouses conceived around how you truly live.",
      description:
        "Complete interior architecture and furnishing for private residences—balancing timeless natural materials, serene lighting, and deeply personal spatial storytelling.",
      deliverables: [
        "Full-home design direction",
        "Custom millwork & joinery",
        "Art, textile & furniture curation",
      ],
      image:
        "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Bespoke residential living room with layered warm neutrals",
    },
    {
      number: "02",
      title: "Commercial",
      shortDescription: "Flagship boutiques, private offices, and hospitality spaces with quiet authority.",
      description:
        "Elevated spatial identities for discerning brands and founders. We choreograph acoustics, lighting, and flow to create memorable guest and team environments.",
      deliverables: [
        "Brand-aligned spatial concepts",
        "Acoustic & lighting engineering",
        "Hospitality & executive fit-outs",
      ],
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Calm luxury commercial boardroom interior",
    },
    {
      number: "03",
      title: "Space Planning",
      shortDescription: "Intelligent architectural layouts that unlock light, proportion, and effortless flow.",
      description:
        "Before selecting a single fabric, we resolve sightlines, circulation, daylight paths, and concealed storage so every square foot works harmoniously.",
      deliverables: [
        "Measured surveys & CAD zoning",
        "Structural partition reconfiguration",
        "Ergonomic furniture & lighting plans",
      ],
      image:
        "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Architectural drafting plans and spatial layout study",
    },
    {
      number: "04",
      title: "3D Visualisation",
      shortDescription: "Photorealistic light, shadow, and material studies before construction begins.",
      description:
        "Walk through every elevation in cinema-grade clarity. Our 3D visualisation studio lets you approve stone veining, brass tones, and mood lighting with complete certainty.",
      deliverables: [
        "Photorealistic room renders",
        "Day-to-night lighting simulations",
        "Virtual material palette boards",
      ],
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Photorealistic luxury architectural interior study",
    },
    {
      number: "05",
      title: "Turnkey Execution",
      shortDescription: "Single-point project management, artisan site supervision, and white-glove styling.",
      description:
        "From builder tendering and custom furniture fabrication to final floral placement on handover day, our dedicated directors steward every detail on schedule.",
      deliverables: [
        "Contractor tendering & supervision",
        "Global procurement & logistics",
        "White-glove installation & styling",
      ],
      image:
        "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1000&q=85",
      imageAlt: "Finished turnkey luxury living interior styled to perfection",
    },
  ] as ServiceItem[],

  processSection: {
    eyebrow: "Our Process",
    title: "A Calm, Structured Journey",
    subtitle:
      "Five deliberate phases designed to protect your time, budget, and creative vision from initial conversation through final handover.",
  },

  process: [
    {
      number: "01",
      title: "Consultation",
      duration: "Week 1 – 2",
      description:
        "We meet on site or virtually to understand your lifestyle, architectural canvas, priorities, investment range, and target timeline.",
      deliverable: "Project brief & feasibility roadmap",
    },
    {
      number: "02",
      title: "Concept",
      duration: "Week 3 – 5",
      description:
        "Mood imagery, tactile stone and linen samples, spatial zoning options, and directional palettes bring the soul of the space into focus.",
      deliverable: "Concept deck & curated material box",
    },
    {
      number: "03",
      title: "Design",
      duration: "Week 6 – 10",
      description:
        "Full CAD drawings, joinery elevations, lighting schedules, photorealistic 3D renders, and itemised procurement budgets are finalised.",
      deliverable: "Technical drawing set & 3D visuals",
    },
    {
      number: "04",
      title: "Execution",
      duration: "Months 3 – 7",
      description:
        "Trusted artisans, millworkers, and contractors bring the drawings to life under weekly site supervision and quality assurance.",
      deliverable: "On-site build & artisan fabrication",
    },
    {
      number: "05",
      title: "Handover",
      duration: "Final Week",
      description:
        "Every sofa is placed, artworks are hung, linens are steamed, and care dossiers are presented—welcoming you into a finished sanctuary.",
      deliverable: "White-glove styling & care guide",
    },
  ] as ProcessStep[],

  beforeAfter: {
    eyebrow: "Transformation",
    title: "Before & After",
    subtitle:
      "Drag the handle or use arrow keys to reveal how thoughtful spatial reconfiguration, warm oak joinery, and layered lighting transform a bare architectural shell.",
    projectTitle: "Clifton Mews Drawing Room",
    location: "West London · Full Gut Renovation",
    timeline: "22 Weeks",
    beforeLabel: "Before",
    afterLabel: "After",
    beforeCaption: "Original raw shell before layout & material intervention",
    afterCaption: "Completed sanctuary with lime plaster, oak millwork & soft linen",
    beforeImage:
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1800&q=80",
    beforeAlt: "Unfinished renovation interior room prior to luxury design transformation",
    afterImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1800&q=85",
    afterAlt: "Completed luxury warm neutral living interior after renovation",
    notes: [
      { label: "Structural", value: "Removed 2 load-bearing partitions" },
      { label: "Lighting", value: "3-circuit warm dimmable scheme" },
      { label: "Surfaces", value: "Hand-trowelled mineral limewash" },
    ],
  },

  about: {
    eyebrow: "The Studio",
    founderName: "Solène Moreau",
    founderRole: "Founder & Principal Interior Architect",
    portraitImage:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85",
    portraitAlt: "Portrait of Solène Moreau, founder and principal designer at Atelier Solène",
    secondaryImage:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1000&q=85",
    secondaryAlt: "Atelier Solène material mood and sunlit room study",
    headline: "Architecture Should Feel Quietly Inevitable.",
    paragraphs: [
      "Founded in London in 2014 by Solène Moreau, our studio brings together interior architects, lighting specialists, and master joiners who share a reverence for honest, enduring materials.",
      "Rather than chasing fleeting seasonal trends, we study how natural light moves across a room from dawn to dusk—pairing honed limestone, patinated brass, and tailored natural textiles to create homes that age with poise.",
      "Every commission is led directly by our principals and limited to twelve residences and commercial studios each year, ensuring intimate collaboration and uncompromising finish.",
    ],
    quote:
      "Luxury is never excess. It is the stillness you feel the moment you step through the front door.",
    pressLabel: "As Featured In",
    press: [
      "Architectural Digest",
      "Wallpaper*",
      "Elle Decoration",
      "Financial Times HTSI",
      "World of Interiors",
    ],
  },

  testimonialsSection: {
    eyebrow: "Client Voices",
    title: "Words From Our Patrons",
    subtitle: "Reflections from homeowners, founders, and architects we have partnered with.",
  },

  testimonials: [
    {
      id: "t1",
      quote:
        "Atelier Solène transformed our narrow Victorian townhouse into a calm, sunlit home that genuinely changed how our family spends time together. Every drawer, curve, and light switch feels deliberate.",
      author: "Clara & Henrik Lindholm",
      role: "Private Homeowners",
      location: "Belgravia, London",
      projectType: "Full Residence",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "t2",
      quote:
        "Their turnkey discipline is extraordinary. We moved abroad during the eight-month renovation and returned to a finished home—down to steamed linens, art hung at exact eye level, and flowers on the table.",
      author: "Aarav Mehta",
      role: "Managing Partner",
      location: "Mayfair, London",
      projectType: "Executive Atelier & Penthouse",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "t3",
      quote:
        "What sets Solène apart is restraint. She knew exactly when to stop, allowing the limestone fireplace, oak grain, and garden view to speak softly without a single unnecessary ornament.",
      author: "Evelyn Hartwell",
      role: "Art Advisor",
      location: "Chelsea, London",
      projectType: "Courtyard Residence",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "t4",
      quote:
        "Our kitchen went from the darkest corner of the house to the gathering heart of every dinner party. The 3D visualisations matched the completed marble and walnut down to the smallest shadow.",
      author: "Marco & Sofia Bellini",
      role: "Restaurateurs",
      location: "Marylebone, London",
      projectType: "Kitchen & Dining",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=600&q=80",
    },
  ] as TestimonialItem[],

  instagram: {
    eyebrow: "Journal & Social",
    title: "Follow @ateliersolene",
    subtitle: "Daily material studies, site progress, and completed corners from London & Milan.",
    handle: "@ateliersolene",
    profileUrl: "https://instagram.com",
    posts: [
      {
        id: "ig1",
        image:
          "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=800&q=85",
        alt: "Warm sunlit living corner with sculptural armchair",
        caption: "Morning light sweeping across honed oak and linen.",
        likes: "2.4k",
        url: "https://instagram.com",
      },
      {
        id: "ig2",
        image:
          "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=85",
        alt: "Refined dining room with minimalist timber table",
        caption: "Quiet symmetry in our latest Chelsea dining room.",
        likes: "1.9k",
        url: "https://instagram.com",
      },
      {
        id: "ig3",
        image:
          "https://images.unsplash.com/photo-1618219740975-d40978bb7378?auto=format&fit=crop&w=800&q=85",
        alt: "Editorial minimalist interior vignette",
        caption: "Warm beige plaster meets unlacquered brass.",
        likes: "3.1k",
        url: "https://instagram.com",
      },
      {
        id: "ig4",
        image:
          "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=85",
        alt: "Sunlit living space with bespoke architectural sofa",
        caption: "Scale, stillness, and layered bouclé textures.",
        likes: "2.8k",
        url: "https://instagram.com",
      },
      {
        id: "ig5",
        image:
          "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=85",
        alt: "Bright minimalist apartment living space",
        caption: "Final styling morning in South Kensington.",
        likes: "1.7k",
        url: "https://instagram.com",
      },
      {
        id: "ig6",
        image:
          "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?auto=format&fit=crop&w=800&q=85",
        alt: "Architectural staircase and neutral plaster wall",
        caption: "Sculptural shadow lines before handover.",
        likes: "2.2k",
        url: "https://instagram.com",
      },
    ] as InstagramPost[],
  },

  contactSection: {
    eyebrow: "Private Consultation",
    title: "Begin Your Project",
    subtitle:
      "Share a few details about your space and timeline. Our studio directors respond personally within two business days.",
    projectTypes: [
      "Full Residential Interior",
      "Living Room / Suite Refresh",
      "Kitchen & Joinery",
      "Commercial / Office Space",
      "Space Planning & 3D Visuals",
      "Turnkey Execution",
    ],
    budgetRanges: [
      "Under £50k",
      "£50k – £120k",
      "£120k – £250k",
      "£250k – £500k",
      "£500k+",
    ],
    submitLabel: "Request Free Consultation",
    whatsappLabel: "Chat on WhatsApp",
    successTitle: "Thank you — your enquiry is with our studio.",
    successMessage:
      "We have received your project brief and will reach out within two business days to arrange your complimentary consultation.",
  },

  footer: {
    description:
      "An independent architectural interior design studio creating serene residential and commercial environments defined by warm minimalism and lasting craft.",
    newsletterEyebrow: "Quarterly Journal",
    newsletterTitle: "Receive seasonal notes on materiality, light & newly completed homes.",
    newsletterPlaceholder: "Enter your email address",
    newsletterButton: "Subscribe",
    newsletterSuccess: "Thank you for subscribing to our quarterly journal.",
    studioLinks: [
      { label: "Selected Works", href: "/#projects" },
      { label: "Services", href: "/#services" },
      { label: "Our Process", href: "/#process" },
      { label: "Before & After", href: "/#transformation" },
      { label: "About the Studio", href: "/#about" },
    ],
    legalLinks: [
      { label: "Privacy Policy", href: "/#contact" },
      { label: "Terms of Engagement", href: "/#contact" },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
