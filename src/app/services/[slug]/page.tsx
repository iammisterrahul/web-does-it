import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Cta } from "@/components/home/cta";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Web Does It.`,
      description: service.summary,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = services.filter((item) => item.slug !== service.slug).slice(0, 3);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.title, path: `/services/${service.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          serviceSchema(service),
          breadcrumbSchema(breadcrumbs),
          ...(service.faqs?.length ? [faqSchema(service.faqs)] : []),
        ]}
      />

      <PageHeader
        eyebrow="Service"
        title={service.title}
        description={service.intro}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={`/contact?service=${service.slug}`} size="lg">
            Start a Project
            <ArrowRight aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/work" variant="secondary" size="lg">
            See Our Work
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                What&rsquo;s included
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="bg-brand-soft text-brand mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span className="text-[0.9375rem] leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                What changes for you
              </h2>
              <ul className="border-border mt-6 divide-y divide-[var(--border)] border-y">
                {service.outcomes.map((item) => (
                  <li
                    key={item}
                    className="text-muted py-4 text-[0.9375rem] leading-relaxed"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-sm font-bold tracking-wide uppercase">
                Typical stack
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.stack.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {service.faqs?.length ? (
        <section className="bg-surface border-border border-y py-16 lg:py-20">
          <Container>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              About {service.shortTitle.toLowerCase()}
            </h2>
            <Accordion className="mt-6 max-w-3xl">
              {service.faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  name={`service-${service.slug}-faq`}
                  question={faq.question}
                  answer={faq.answer}
                  defaultOpen={index === 0}
                />
              ))}
            </Accordion>
          </Container>
        </section>
      ) : null}

      <section className="py-16 lg:py-20">
        <Container>
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            Other services
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {others.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="group border-border hover:border-brand/40 flex items-center gap-3 rounded-2xl border bg-white p-4 transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="bg-brand-soft text-brand grid size-10 shrink-0 place-items-center rounded-xl"
                    >
                      <Icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <span className="text-[0.9375rem] font-semibold text-balance">
                      {item.title}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="text-muted group-hover:text-brand ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <Cta />
    </>
  );
}
