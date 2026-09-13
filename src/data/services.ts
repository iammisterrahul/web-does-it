import {
  Blocks,
  Code2,
  Cloud,
  Database,
  LayoutDashboard,
  LifeBuoy,
  Monitor,
  ShoppingCart,
} from "lucide-react";
import type { Service, ServiceSlug } from "@/types";

export const services: Service[] = [
  {
    slug: "business-websites",
    title: "Business Websites",
    shortTitle: "Business Websites",
    summary:
      "Fast, responsive and conversion-focused websites designed around how your business actually wins customers.",
    intro:
      "A business website earns its keep by turning visitors into enquiries. We design and build sites that load quickly, read clearly on every screen and guide people toward getting in touch — then hand you something you can update without calling a developer.",
    icon: Monitor,
    deliverables: [
      "Discovery workshop and sitemap",
      "Custom design — no recycled templates",
      "Responsive build from 320px upward",
      "Copy structure and calls to action",
      "Contact forms with spam protection",
      "Technical SEO, sitemap and structured data",
      "Analytics and conversion tracking",
      "Handover documentation and training",
    ],
    outcomes: [
      "Visitors understand what you do within seconds",
      "Pages load fast enough to keep people on the site",
      "Enquiries arrive in your inbox, properly qualified",
      "Search engines can read and index every page",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    faqs: [
      {
        question: "Can I update the content myself?",
        answer:
          "Yes. We can connect a headless CMS so your team edits text and images through a simple interface, or keep content in code if the site rarely changes and you would rather not pay for a CMS.",
      },
      {
        question: "Do you write the copy?",
        answer:
          "We structure it and can draft it with you. The strongest sites come from combining your knowledge of the business with our sense of what converts, so we treat copy as a collaboration rather than a hand-off.",
      },
    ],
  },
  {
    slug: "web-applications",
    title: "Custom Web Applications",
    shortTitle: "Web Applications",
    summary:
      "Bespoke applications that replace spreadsheets, manual processes and software that never quite fit.",
    intro:
      "When off-the-shelf software forces you to work around it, a custom application removes the friction. We build web apps around your real workflow — the roles, the permissions, the edge cases — and architect them so they keep working as the business grows.",
    icon: Code2,
    deliverables: [
      "Requirements and workflow mapping",
      "Data model and architecture design",
      "Authentication, roles and permissions",
      "Application UI and interaction design",
      "Back-end APIs and business logic",
      "Automated testing of critical paths",
      "Deployment pipeline and environments",
      "Post-launch iteration",
    ],
    outcomes: [
      "Manual, repetitive work gets automated away",
      "One system of record instead of scattered files",
      "Access control that matches your org chart",
      "Architecture that survives the next growth stage",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
    ],
    faqs: [
      {
        question: "Can you take over an application someone else built?",
        answer:
          "Often, yes. We start with a short technical audit of the codebase and infrastructure, then give you an honest view of what it costs to maintain, extend or rebuild it — including when rebuilding is the wrong call.",
      },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce Solutions",
    shortTitle: "E-commerce",
    summary:
      "Online stores built for speed, trust and checkout completion — not just for looking good on a launch day.",
    intro:
      "Every extra second and every confusing step costs you orders. We build storefronts that stay fast under a full catalogue, make the path to checkout obvious, and connect cleanly to the payment, shipping and inventory tools you already use.",
    icon: ShoppingCart,
    deliverables: [
      "Catalogue, category and search architecture",
      "Product and checkout experience design",
      "Payment gateway integration",
      "Shipping, tax and inventory logic",
      "Order management and notifications",
      "Performance budget for listing pages",
      "Product schema for search visibility",
      "Analytics on the full funnel",
    ],
    outcomes: [
      "Shoppers find products without fighting the navigation",
      "Fewer abandoned carts at the checkout step",
      "Stock and orders stay in sync with your systems",
      "Product pages surface properly in search results",
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "Headless CMS", "PostgreSQL"],
  },
  {
    slug: "crm-erp",
    title: "CRM & ERP Systems",
    shortTitle: "CRM & ERP",
    summary:
      "Internal platforms that give your team one reliable view of customers, pipeline, inventory and operations.",
    intro:
      "Generic CRMs make you change how you work. A custom one does the opposite. We build sales, operations and resource-planning systems that mirror your actual process, so the people using them every day stop maintaining side spreadsheets.",
    icon: Database,
    deliverables: [
      "Process and data audit",
      "Customer, pipeline and inventory modelling",
      "Role-based dashboards for each team",
      "Workflow automation and reminders",
      "Reporting and exports",
      "Migration from existing tools and sheets",
      "Audit trails and data integrity rules",
      "Team onboarding and documentation",
    ],
    outcomes: [
      "One source of truth across departments",
      "Less time spent on data entry and chasing updates",
      "Reporting that managers actually trust",
      "A clean migration path off legacy tools",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "REST APIs"],
    faqs: [
      {
        question: "Can it integrate with the tools we already pay for?",
        answer:
          "That is usually the point. Accounting software, email, calendars, payment processors and messaging platforms can all be wired in, so the new system fits into your stack rather than sitting beside it.",
      },
    ],
  },
  {
    slug: "saas-products",
    title: "SaaS Products",
    shortTitle: "SaaS Products",
    summary:
      "End-to-end product development for founders — from first version to multi-tenant, subscription-ready platform.",
    intro:
      "Shipping a SaaS product means getting a lot right at once: onboarding, tenancy, billing, permissions and a roadmap you can afford. We help founders scope a first version that proves the idea, then build the architecture that lets version two arrive quickly.",
    icon: Cloud,
    deliverables: [
      "Product scoping and MVP definition",
      "Multi-tenant architecture",
      "Subscription billing and plan limits",
      "Onboarding and activation flows",
      "Admin tooling and customer support views",
      "Usage analytics and event tracking",
      "Staging, production and release process",
      "Iteration sprints after launch",
    ],
    outcomes: [
      "A first release you can put in front of real users",
      "Billing and plans that do not need rebuilding at scale",
      "Clear separation between tenants and their data",
      "A codebase your future team can join",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Stripe", "AWS"],
  },
  {
    slug: "dashboards",
    title: "Dashboards & Analytics",
    shortTitle: "Dashboards",
    summary:
      "Data interfaces that turn raw numbers into the handful of views your team checks every morning.",
    intro:
      "A dashboard is only useful if it answers a question someone is already asking. We start from the decisions you need to make, then build fast, readable interfaces on top of your data — with the filtering, drill-downs and exports that real analysis requires.",
    icon: LayoutDashboard,
    deliverables: [
      "Metric definition and data source mapping",
      "Information hierarchy and layout design",
      "Charts, tables and drill-down views",
      "Filters, date ranges and saved segments",
      "Scheduled reports and exports",
      "Access control per role or team",
      "Performance tuning on large datasets",
      "Accessible colour and contrast throughout",
    ],
    outcomes: [
      "The important number is visible without hunting",
      "Reports stop being assembled by hand each week",
      "Large datasets stay responsive to filter",
      "Every team sees the slice that concerns them",
    ],
    stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Charting"],
  },
  {
    slug: "api-integrations",
    title: "API & Integrations",
    shortTitle: "API Integrations",
    summary:
      "Connect the systems you already run — payments, messaging, logistics, internal services — into one flow.",
    intro:
      "Most businesses do not need another tool; they need the tools they have to talk to each other. We design and build integrations and APIs that move data reliably between systems, including the unglamorous parts: retries, rate limits, webhooks and failure handling.",
    icon: Blocks,
    deliverables: [
      "Integration mapping across systems",
      "REST and GraphQL API design",
      "Third-party service integration",
      "Webhook handling and event processing",
      "Authentication and key management",
      "Retry, backoff and error recovery",
      "API documentation for your team",
      "Monitoring and alerting",
    ],
    outcomes: [
      "Data stops being copied between systems by hand",
      "Failures are caught and retried, not silently lost",
      "Your own API is documented well enough to build on",
      "Credentials are stored and rotated properly",
    ],
    stack: ["Node.js", "TypeScript", "REST", "GraphQL", "Webhooks", "OAuth"],
  },
  {
    slug: "support-maintenance",
    title: "Support & Maintenance",
    shortTitle: "Support & Maintenance",
    summary:
      "Ongoing care after launch — updates, monitoring, fixes and improvements on a predictable retainer.",
    intro:
      "Launch day is the start of a product's life, not the end. A maintenance retainer keeps dependencies current, security patches applied and performance monitored, and gives you a known route for the small improvements that keep adding up.",
    icon: LifeBuoy,
    deliverables: [
      "Dependency and security updates",
      "Uptime and error monitoring",
      "Backups and recovery checks",
      "Performance and Core Web Vitals review",
      "Bug fixes within an agreed response window",
      "Small feature work each cycle",
      "Content and copy updates",
      "Quarterly health reporting",
    ],
    outcomes: [
      "Security patches applied before they become incidents",
      "Someone is watching when something breaks",
      "Improvements ship steadily instead of in big risky batches",
      "A predictable monthly cost instead of emergency invoices",
    ],
    stack: ["Monitoring", "CI/CD", "Automated backups", "Error tracking"],
  },
];

export const serviceMap = new Map<ServiceSlug, Service>(
  services.map((service) => [service.slug, service]),
);

export function getService(slug: string): Service | undefined {
  return serviceMap.get(slug as ServiceSlug);
}
