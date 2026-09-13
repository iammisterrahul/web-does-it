import type { Metadata } from "next";
import { services } from "@/data/services";
import { faqs } from "@/data/faqs";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { ServiceCard } from "@/components/shared/service-card";
import { Reveal } from "@/components/shared/reveal";
import { Faq } from "@/components/home/faq";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, custom web applications, e-commerce, CRM and ERP systems, SaaS products, dashboards, API integrations and ongoing support — built with Next.js, React and TypeScript.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Web Does It.",
    description:
      "Eight ways we help businesses turn an idea into software that works.",
    url: "/services",
  },
};

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHeader
        eyebrow="Services"
        title="What We"
        accent="Build."
        description="Eight disciplines, one team. Whether you need a website that converts or a platform your whole business runs on, the engineering standards are the same."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal as="li" key={service.slug} delay={(index % 3) * 70}>
                <ServiceCard service={service} className="h-full" />
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <Faq items={faqs.slice(0, 6)} />
      <Cta
        eyebrow="Not sure which you need?"
        title="Describe the problem."
        accent="We'll suggest the fix."
        description="You do not need a technical spec to start a conversation. Tell us what is getting in the way and we'll tell you what it would take to solve."
      />
    </>
  );
}
