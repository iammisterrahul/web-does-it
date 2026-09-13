import type { Testimonial } from "@/types";

/**
 * ---------------------------------------------------------------------------
 * REAL TESTIMONIALS ONLY.
 *
 * This array is intentionally empty. The homepage testimonials section and the
 * about page both hide themselves while it has no entries, so nothing breaks
 * and nothing fabricated is published.
 *
 * To switch the section on, add real quotes from real clients with their
 * permission:
 *
 *   {
 *     name: "Full name",
 *     role: "Their role",
 *     company: "Their company",
 *     quote: "What they actually said.",
 *     avatar: "/testimonials/their-photo.webp", // or null for initials
 *   }
 * ---------------------------------------------------------------------------
 */
export const testimonials: Testimonial[] = [];
