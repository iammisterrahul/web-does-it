/**
 * Single source of truth for business details. Everything user-facing —
 * footer, contact page, structured data, metadata — reads from here.
 */
import { siteUrl } from "@/lib/utils";

export const siteConfig = {
  name: "Web Does It.",
  /** Used where the trailing period would read oddly, e.g. mid-sentence. */
  legalName: "Web Does It",
  tagline: "Ideas to Websites and Beyond",
  description:
    "Web Does It designs and builds fast, mobile-ready websites and web applications for small and growing businesses in Kerala, the Gulf and beyond.",
  url: siteUrl,
  email: "hello@webdoesit.com",
  phone: "+91 84696 66988",
  /** Digits only, country code first — used for the wa.me deep link. */
  whatsapp: "918469666988",
  address: {
    locality: "Thrissur",
    region: "Kerala",
    country: "IN",
    countryName: "India",
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/webdoesit",
    instagram: "https://www.instagram.com/webdoesit",
    x: "https://x.com/webdoesit",
    github: "https://github.com/webdoesit",
    youtube: "https://www.youtube.com/@webdoesit",
  },
} as const;

/** Pre-filled WhatsApp chat link, shared by every WhatsApp button on the site. */
export const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Hi Web Does It — I'd like to discuss a website for my business.",
)}`;

/**
 * Fixed-price entry offer shown on the homepage. Edit the price, timeline and
 * inclusions here; everything that displays the package reads from this.
 */
export const starterPackage = {
  name: "Business Website",
  price: "₹24,999",
  priceNote: "one-time · approx. US$300 / AED 1,100",
  timeline: "Live in 14 days",
  includes: [
    "Up to 5 pages, designed around your business",
    "Mobile-first and fast on ordinary connections",
    "WhatsApp, call and enquiry-form buttons",
    "Google Business Profile & basic SEO setup",
    "Domain, hosting and SSL set up for you",
    "30 days of free fixes after launch",
  ],
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/#estimate", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/process", label: "Process" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Factual capability signals shown under the hero.
 *
 * Deliberately not headline metrics: per the brief we do not publish project
 * counts or satisfaction percentages that have not been verified. Replace this
 * array with real, defensible numbers whenever you have them.
 */
export const capabilities = [
  { label: "Next.js · React", detail: "Modern front-end" },
  { label: "TypeScript", detail: "Type-safe end to end" },
  { label: "Node · APIs", detail: "Custom back-ends" },
  { label: "Kerala · Gulf", detail: "Remote-friendly, worldwide" },
] as const;

/** Technology marquee — every item is a tool actually used in production. */
export const techStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "Express",
  "REST & GraphQL",
  "Stripe",
  "AWS",
  "Vercel",
  "Docker",
] as const;
