import { z } from "zod";

export const projectTypes = [
  { value: "website", label: "Website" },
  { value: "web-application", label: "Web Application" },
  { value: "ecommerce", label: "E-commerce" },
  { value: "crm-erp", label: "CRM / ERP" },
  { value: "saas", label: "SaaS" },
  { value: "dashboard", label: "Dashboard" },
  { value: "api-integration", label: "API Integration" },
  { value: "other", label: "Other" },
] as const;

export const budgetRanges = [
  { value: "under-25k", label: "Under ₹25,000 (~US$300)" },
  { value: "25k-75k", label: "₹25,000 – ₹75,000 (~US$300–850)" },
  { value: "75k-2l", label: "₹75,000 – ₹2,00,000 (~US$850–2,300)" },
  { value: "2l-5l", label: "₹2,00,000 – ₹5,00,000 (~US$2,300–5,700)" },
  { value: "above-5l", label: "₹5,00,000+ (~US$5,700+)" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

const projectTypeValues = projectTypes.map((type) => type.value);
const budgetValues = budgetRanges.map((range) => range.value);

/** Shared by the browser form and the route handler — one definition, both sides. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(100, "That name is too long."),

  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(254, "That email address is too long.")
    .email("Please enter a valid email address."),

  phone: z
    .string()
    .trim()
    .max(32, "That phone number is too long.")
    .refine((value) => value === "" || /^[\d+\-()\s]{6,32}$/.test(value), {
      message: "Please enter a valid phone number.",
    })
    .optional()
    .or(z.literal("")),

  company: z
    .string()
    .trim()
    .max(120, "That company name is too long.")
    .optional()
    .or(z.literal("")),

  projectType: z
    .string()
    .min(1, "Please choose a project type.")
    .refine((value) => projectTypeValues.includes(value as never), {
      message: "Please choose a project type.",
    }),

  budget: z
    .string()
    .refine((value) => value === "" || budgetValues.includes(value as never), {
      message: "Please choose a budget range.",
    })
    .optional()
    .or(z.literal("")),

  message: z
    .string()
    .trim()
    .min(20, "Please tell us a little more — 20 characters minimum.")
    .max(4000, "Please keep it under 4,000 characters."),

  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please agree to be contacted about your enquiry.",
    }),
  }),

  /**
   * Honeypot. Real people never see it, so a value here means a bot.
   *
   * It deliberately accepts any string: rejecting it in the schema would send
   * back a 422 naming this field, which tells a bot exactly what tripped it.
   * The route handler checks it after validation and silently returns 200.
   */
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function labelForProjectType(value: string) {
  return projectTypes.find((type) => type.value === value)?.label ?? value;
}

export function labelForBudget(value?: string) {
  if (!value) return "Not specified";
  return budgetRanges.find((range) => range.value === value)?.label ?? value;
}
