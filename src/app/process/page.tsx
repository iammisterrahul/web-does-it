import type { Metadata } from "next";
import { processSteps } from "@/data/process";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/shared/reveal";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "How a Web Does It project runs, from discovery through planning, design, development and launch — and what is expected from you at each step.",
  alternates: { canonical: "/process" },
  openGraph: {
    title: "Our Process | Web Does It.",
    description: "Simple. Transparent. Effective.",
    url: "/process",
  },
};

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Process", path: "/process" },
];

const expectations: Record<string, string[]> = {
  Discover: [
    "A conversation about your business, not a requirements form",
    "Questions about your customers and what a good outcome looks like",
    "An honest view of whether we are the right fit",
  ],
  Plan: [
    "A written scope with features grouped by priority",
    "Architecture and integration decisions explained in plain language",
    "A timeline and a cost you can plan around",
  ],
  Design: [
    "Interface design reviewed on real devices, not just a desktop mockup",
    "Empty, loading and error states designed alongside the happy path",
    "One consolidated round of feedback per screen set",
  ],
  Develop: [
    "Working software you can click through as it is built",
    "Tests around the paths that would hurt most if they broke",
    "A staging environment kept in sync throughout",
  ],
  Launch: [
    "Deployment, analytics and monitoring configured",
    "Handover of the repository, credentials and documentation",
    "A support window, and a retainer if you want ongoing care",
  ],
};

export default function ProcessPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHeader
        eyebrow="Our Process"
        title="Simple. Transparent."
        accent="Effective."
        description="Software projects go wrong in predictable ways: unclear scope, silent stretches and a big reveal at the end. Our process is built to remove all three."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <ol className="grid gap-14">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal as="li" key={step.number} delay={index * 40}>
                  <div className="border-border grid gap-8 border-b pb-14 last:border-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
                    <div className="flex gap-5">
                      <span
                        aria-hidden="true"
                        className="bg-brand-soft text-brand grid size-14 shrink-0 place-items-center rounded-2xl"
                      >
                        <Icon className="size-6" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-brand text-sm font-extrabold">
                          {step.number}
                        </p>
                        <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                          {step.title}
                        </h2>
                        <p className="text-muted mt-3 max-w-[46ch] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    <div className="lg:pt-2">
                      <h3 className="text-muted text-xs font-bold tracking-[0.18em] uppercase">
                        What you get
                      </h3>
                      <ul className="border-border mt-4 divide-y divide-[var(--border)] border-y">
                        {expectations[step.title]?.map((item) => (
                          <li
                            key={item}
                            className="text-muted py-3.5 text-[0.9375rem] leading-relaxed"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </Container>
      </section>

      <Cta
        eyebrow="Step one is free"
        title="Start with a"
        accent="conversation."
        description="Discovery costs you nothing but an hour. If it turns out we are not the right fit, we'll say so and point you somewhere better."
      />
    </>
  );
}
