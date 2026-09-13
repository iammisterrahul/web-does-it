import type { LucideIcon } from "lucide-react";

export type ServiceSlug =
  | "business-websites"
  | "web-applications"
  | "ecommerce"
  | "crm-erp"
  | "saas-products"
  | "dashboards"
  | "api-integrations"
  | "support-maintenance";

export interface Service {
  slug: ServiceSlug;
  title: string;
  /** Short label used in tight spaces such as the homepage icon strip. */
  shortTitle: string;
  /** One-line summary used on cards and in meta descriptions. */
  summary: string;
  /** Longer lede shown at the top of the service detail page. */
  intro: string;
  icon: LucideIcon;
  /** What the engagement actually includes. */
  deliverables: string[];
  /** Problems this service exists to solve. */
  outcomes: string[];
  /** Typical technologies used. Factual, not aspirational. */
  stack: string[];
  /** Questions worth answering on the detail page. */
  faqs?: Faq[];
}

export type ProjectCategory =
  | "Website"
  | "Web Application"
  | "E-commerce"
  | "CRM / ERP"
  | "SaaS"
  | "Dashboard"
  | "Web3"
  | "Gaming";

export interface Project {
  slug: string;
  name: string;
  /** Short descriptor shown under the name on cards, e.g. "Job Platform". */
  kind: string;
  category: ProjectCategory;
  summary: string;
  /**
   * Real screenshot, relative to /public. Drop a 1600x1000 .webp into
   * public/projects/ and set this. When null, a branded placeholder renders
   * instead — never a fabricated screenshot.
   */
  image: string | null;
  imageAlt: string;
  stack: string[];
  /** Live URL, when the project is public. */
  url?: string;
  featured: boolean;
  year?: string;
  /** Narrative sections. Omit any section you cannot describe accurately. */
  challenge?: string;
  solution?: string;
  /**
   * Measured outcome. Leave undefined unless the number is real — the detail
   * page simply omits the section when it is missing.
   */
  result?: string;
}

export interface Testimonial {
  /** Real name of a real client. Do not populate this file with examples. */
  name: string;
  role: string;
  company?: string;
  quote: string;
  /** Path under /public/testimonials, or null for an initial-letter avatar. */
  avatar: string | null;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ValueProp {
  title: string;
  description: string;
  icon: LucideIcon;
}

export type ProjectTypeValue =
  | "website"
  | "web-application"
  | "ecommerce"
  | "crm-erp"
  | "saas"
  | "dashboard"
  | "api-integration"
  | "other";
