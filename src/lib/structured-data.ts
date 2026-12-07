import { siteConfig, starterPackage } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";
import type { Faq, Project, Service } from "@/types";

const ORG_ID = `${siteConfig.url}/#organization`;
const SITE_ID = `${siteConfig.url}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/brand/logo-wordmark.png"),
    image: absoluteUrl("/opengraph-image"),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    priceRange: "₹₹",
    areaServed: [
      { "@type": "State", name: "Kerala" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Qatar" },
      { "@type": "Country", name: "Saudi Arabia" },
      { "@type": "Place", name: "Worldwide" },
    ],
    makesOffer: {
      "@type": "Offer",
      name: `${starterPackage.name} package`,
      description: starterPackage.includes.join("; "),
      price: starterPackage.price.replace(/[^\d]/g, ""),
      priceCurrency: "INR",
      url: absoluteUrl("/#packages"),
      itemOffered: { "@type": "Service", name: "Business website design and development" },
    },
    knowsAbout: [
      "Website design",
      "Small business websites",
      "Web development",
      "Web application development",
      "SaaS development",
      "CRM development",
      "ERP development",
      "E-commerce development",
      "API integration",
    ],
    sameAs: Object.values(siteConfig.socials),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      availableLanguage: ["English"],
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    serviceType: service.title,
    provider: { "@id": ORG_ID },
    areaServed: "Worldwide",
  };
}

export function projectSchema(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.name,
    description: project.summary,
    url: absoluteUrl(`/work/${project.slug}`),
    creator: { "@id": ORG_ID },
    keywords: project.stack.join(", "),
    genre: project.category,
    ...(project.image ? { image: absoluteUrl(project.image) } : {}),
    ...(project.year ? { dateCreated: project.year } : {}),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(trail: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
