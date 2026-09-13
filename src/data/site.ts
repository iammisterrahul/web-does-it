/**
 * Single source of truth for business details. Everything user-facing —
 * footer, contact page, structured data, metadata — reads from here.
 */
export const siteConfig = {
  name: "Web Does It.",
  /** Used where the trailing period would read oddly, e.g. mid-sentence. */
  legalName: "Web Does It",
  tagline: "Ideas to Websites and Beyond",
  description:
    "Web Does It designs and develops websites, web applications, SaaS products, CRM systems and custom digital solutions for businesses of all sizes.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://webdoesit.com",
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

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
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
  { label: "Startup to Enterprise", detail: "Projects of any size" },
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
