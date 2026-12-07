import type { Testimonial } from "@/types";

/**
 * ---------------------------------------------------------------------------
 * REAL TESTIMONIALS ONLY.
 *
 * Real quotes from real clients, published with their approval. The homepage
 * testimonials section and the about page hide themselves when this is empty.
 *
 * To add another, use this shape:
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
export const testimonials: Testimonial[] = [
  {
    name: "Jerome",
    role: "Owner",
    company: "The Tidy Turtle",
    quote:
      "We needed a website that showed what we do at a glance and made it easy for customers to get in touch. Web Does It delivered exactly that. The site looks great on phones, and customers can request a quote, call or WhatsApp us in one tap. The process was smooth and they were quick to respond whenever we needed changes.",
    avatar: null,
  },
  {
    name: "Bijoy",
    role: "Founder",
    company: "EU Placement",
    quote:
      "Our platform had to work for two very different groups: candidates looking for jobs in Europe, and our team managing their applications. Web Does It built separate experiences for each, with searchable job listings for candidates and organised application management for us. They understood the business, not just the code.",
    avatar: null,
  },
];
