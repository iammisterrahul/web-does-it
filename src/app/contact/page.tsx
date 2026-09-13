import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { telHref } from "@/lib/utils";
import { breadcrumbSchema, faqSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your project. We reply to every enquiry within one business day — websites, web applications, SaaS, CRM, e-commerce and integrations.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact | Web Does It.",
    description: "Let's discuss your project.",
    url: "/contact",
  },
};

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
];

/** Maps a service slug to the matching project type in the form. */
const serviceToProjectType: Record<string, string> = {
  "business-websites": "website",
  "web-applications": "web-application",
  ecommerce: "ecommerce",
  "crm-erp": "crm-erp",
  "saas-products": "saas",
  dashboards: "dashboard",
  "api-integrations": "api-integration",
  "support-maintenance": "other",
};

const whatsappHref = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Hi Web Does It — I'd like to discuss a project.",
)}`;

export default async function ContactPage({
  searchParams,
}: PageProps<"/contact">) {
  const resolved = await searchParams;
  const serviceParam = Array.isArray(resolved.service)
    ? resolved.service[0]
    : resolved.service;

  const defaultProjectType = serviceParam
    ? serviceToProjectType[serviceParam]
    : undefined;

  const referencedService = serviceParam
    ? services.find((service) => service.slug === serviceParam)
    : undefined;

  const contactFaqs = faqs.slice(0, 4);

  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), faqSchema(contactFaqs)]} />

      <PageHeader
        eyebrow="Contact"
        title="Let’s discuss"
        accent="your project."
        description={
          referencedService
            ? `You were reading about ${referencedService.title}. Tell us what you have in mind and we’ll come back with an approach, a timeline and a straight answer on cost.`
            : "Tell us what you’re building — even a rough idea is enough to start. We'll come back with an approach, a timeline and a straight answer on cost."
        }
        breadcrumbs={breadcrumbs}
      />

      <section className="py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-14">
            <ContactForm defaultProjectType={defaultProjectType} />

            <aside className="lg:pt-2">
              <h2 className="text-xl font-extrabold">Prefer something faster?</h2>
              <ul className="mt-6 space-y-3">
                <ContactMethod
                  href={`mailto:${siteConfig.email}`}
                  icon={<Mail className="size-5" />}
                  label="Email"
                  value={siteConfig.email}
                />
                <ContactMethod
                  href={telHref(siteConfig.phone)}
                  icon={<Phone className="size-5" />}
                  label="Phone"
                  value={siteConfig.phone}
                />
                <ContactMethod
                  href={whatsappHref}
                  external
                  icon={<MessageCircle className="size-5" />}
                  label="WhatsApp"
                  value="Message us directly"
                />
              </ul>

              <dl className="border-border mt-8 space-y-5 border-t pt-8">
                <div className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    className="text-brand mt-0.5 size-5 shrink-0"
                  />
                  <div>
                    <dt className="text-sm font-bold">Where we are</dt>
                    <dd className="text-muted mt-1 text-sm leading-relaxed">
                      {siteConfig.address.locality}, {siteConfig.address.region},{" "}
                      {siteConfig.address.countryName} — working with clients
                      worldwide.
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    aria-hidden="true"
                    className="text-brand mt-0.5 size-5 shrink-0"
                  />
                  <div>
                    <dt className="text-sm font-bold">Response time</dt>
                    <dd className="text-muted mt-1 text-sm leading-relaxed">
                      Every enquiry gets a reply within one business day, from a
                      person who can actually answer technical questions.
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="bg-surface border-border mt-8 rounded-[var(--radius-card)] border p-5">
                <h3 className="text-sm font-bold">
                  What to include in your message
                </h3>
                <ul className="text-muted mt-3 space-y-1.5 text-sm leading-relaxed">
                  <li>What the product or site needs to do</li>
                  <li>Who will be using it</li>
                  <li>Anything that already exists we would work with</li>
                  <li>Any deadline you are working toward</li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-surface border-border border-t py-14 lg:py-20">
        <Container>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Common questions
          </h2>
          <Accordion className="mt-6 max-w-3xl">
            {contactFaqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                name="contact-faq"
                question={faq.question}
                answer={faq.answer}
                defaultOpen={index === 0}
              />
            ))}
          </Accordion>
        </Container>
      </section>
    </>
  );
}

function ContactMethod({
  href,
  icon,
  label,
  value,
  external = false,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="group border-border hover:border-brand/40 hover:bg-surface flex items-center gap-3.5 rounded-2xl border bg-white p-4 transition-colors"
      >
        <span
          aria-hidden="true"
          className="bg-brand-soft text-brand grid size-10 shrink-0 place-items-center rounded-xl"
        >
          {icon}
        </span>
        <span className="min-w-0">
          <span className="text-muted block text-xs font-semibold tracking-wide uppercase">
            {label}
          </span>
          <span className="group-hover:text-brand block truncate text-[0.9375rem] font-semibold transition-colors">
            {value}
          </span>
        </span>
      </a>
    </li>
  );
}
