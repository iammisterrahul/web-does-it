import type { Metadata } from "next";
import { values } from "@/data/values";
import { siteConfig, techStack } from "@/data/site";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { Reveal } from "@/components/shared/reveal";
import { Testimonials } from "@/components/home/testimonials";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: "About",
  description:
    "Web Does It is a product studio building websites, web applications and digital products — across CRM, SaaS, Web3, gaming and e-commerce.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About | Web Does It.",
    description: "A product studio, not a website factory.",
    url: "/about",
  },
};

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHeader
        eyebrow="About Us"
        title="A product studio,"
        accent="not a website factory."
        description="Web Does It builds digital products for businesses of every size. The same team that ships a focused business website also ships CRM platforms, SaaS products and real-time applications — which is exactly why the small projects come out better."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
            <div className="max-w-[62ch] space-y-6 text-base leading-relaxed sm:text-lg">
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                Why we work this way
              </h2>
              <p className="text-muted">
                Most agencies pick a lane: brochure sites, or enterprise
                software. We deliberately did not. Working across CRM systems,
                Web3 applications, job platforms and interactive products means
                we bring product engineering habits — data modelling, state
                management, testing, performance budgets — to jobs that usually
                get a template and a theme.
              </p>
              <p className="text-muted">
                It also means we can be honest about scale. If your idea needs a
                five-page site, we will tell you that rather than selling you a
                platform. And when a project genuinely does need architecture
                behind it, you are not handing it to someone who has never built
                one.
              </p>
              <h2 className="pt-4 text-2xl font-extrabold sm:text-3xl">
                How we think about cost
              </h2>
              <p className="text-muted">
                A website and a multi-tenant SaaS platform are different orders
                of work and should be priced that way. We scope each project on
                what it actually requires, tell you what drives the number, and
                show you where the cheaper decision is the right one.
              </p>
            </div>

            <div className="lg:pt-2">
              <div className="bg-surface border-border rounded-[var(--radius-card-lg)] border p-6 sm:p-8">
                <h2 className="text-sm font-bold tracking-[0.18em] uppercase">
                  Technologies we work with
                </h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {techStack.map((tech) => (
                    <li key={tech}>
                      <Badge className="bg-white">{tech}</Badge>
                    </li>
                  ))}
                </ul>

                <h2 className="mt-8 text-sm font-bold tracking-[0.18em] uppercase">
                  Where we are
                </h2>
                <p className="text-muted mt-3 text-[0.9375rem] leading-relaxed">
                  Based in {siteConfig.address.locality},{" "}
                  {siteConfig.address.region}, working with clients worldwide.
                  Most projects run remotely, with regular calls in your time
                  zone.
                </p>

                <h2 className="mt-8 text-sm font-bold tracking-[0.18em] uppercase">
                  Talk to us
                </h2>
                <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
                  <li>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-brand font-semibold hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </li>
                  <li className="text-muted">{siteConfig.phone}</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy relative overflow-hidden py-16 text-white lg:py-20">
        <div aria-hidden="true" className="bg-dot-faint absolute inset-0" />
        <Container className="relative">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            What we hold ourselves to
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal as="li" key={value.title} delay={index * 60}>
                  <span
                    aria-hidden="true"
                    className="grid size-11 place-items-center rounded-xl bg-white/6 text-[#4f9bff] ring-1 ring-white/10 ring-inset"
                  >
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-balance">
                    {value.title}
                  </h3>
                  <p className="text-navy-200 mt-2 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      <Testimonials />
      <Cta />
    </>
  );
}
