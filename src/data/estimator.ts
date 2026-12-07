/**
 * Ballpark pricing used by the homepage estimator. These are starting figures
 * in INR, not quotes — adjust them freely; the estimator, its currency toggle
 * and the WhatsApp summary all read from here.
 */
export const estimatorTypes = [
  {
    id: "website",
    label: "Business website",
    hint: "Clinics, shops, restaurants, services",
    base: 29999,
    includedPages: 5,
  },
  {
    id: "ecommerce",
    label: "Online store",
    hint: "Products, cart, payments",
    base: 74999,
    includedPages: 8,
  },
  {
    id: "webapp",
    label: "Web app / portal",
    hint: "Logins, dashboards, bookings",
    base: 179999,
    includedPages: 10,
  },
  {
    id: "crm",
    label: "CRM / internal tool",
    hint: "Leads, staff, workflows",
    base: 249999,
    includedPages: 10,
  },
] as const;

export const estimatorFeatures = [
  { id: "booking", label: "Online booking / appointments", price: 15000 },
  { id: "payments", label: "Online payments (Razorpay / Stripe)", price: 12000 },
  { id: "cms", label: "Blog or self-editable content", price: 10000 },
  { id: "multilingual", label: "Multilingual (second language)", price: 10000 },
  { id: "branding", label: "Logo & brand kit", price: 8000 },
  { id: "seo", label: "Local SEO & Google Business setup", price: 6000 },
] as const;

export const pricePerExtraPage = 3000;
/** Rush delivery multiplier. */
export const rushMultiplier = 1.3;
/** Upper end of the range, relative to the computed figure. */
export const rangeSpread = 1.3;

/** Approximate conversion rates from INR, for display only. */
export const currencies = [
  { id: "INR", symbol: "₹", rate: 1, locale: "en-IN" },
  { id: "USD", symbol: "US$", rate: 1 / 88, locale: "en-US" },
  { id: "AED", symbol: "AED ", rate: 1 / 24, locale: "en-AE" },
] as const;

export type EstimatorTypeId = (typeof estimatorTypes)[number]["id"];
export type EstimatorFeatureId = (typeof estimatorFeatures)[number]["id"];
export type CurrencyId = (typeof currencies)[number]["id"];
