import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectCard } from "@/components/shared/project-card";
import { Reveal } from "@/components/shared/reveal";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects from Web Does It — business websites, job platforms, CRM applications, Web3 products and interactive platforms.",
  alternates: { canonical: "/work" },
  openGraph: {
    title: "Work | Web Does It.",
    description: "Real projects. Real impact.",
    url: "/work",
  },
};

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Work", path: "/work" },
];

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(breadcrumbs)} />

      <PageHeader
        eyebrow="Our Work"
        title="Real Projects."
        accent="Real Impact."
        description="A selection of the products we have designed and built — from service websites through to platforms with real business logic behind them."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-16 lg:py-24">
        <Container>
          {projects.length === 0 ? (
            <p className="text-muted">
              Project case studies are on the way. In the meantime, get in touch
              and we will walk you through relevant work directly.
            </p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal as="li" key={project.slug} delay={(index % 3) * 70}>
                  <ProjectCard
                    project={project}
                    priority={index < 3}
                    className="h-full"
                  />
                </Reveal>
              ))}
            </ul>
          )}
        </Container>
      </section>

      <Cta
        eyebrow="Your project next?"
        title="Let's add yours"
        accent="to this page."
        description="Tell us what you are building. We'll come back with an approach, a timeline and a straight answer on cost."
      />
    </>
  );
}
