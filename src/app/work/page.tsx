import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/shared/page-header";
import { WorkGrid } from "@/components/work/work-grid";
import { Cta } from "@/components/home/cta";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Websites and web apps built by Web Does It — service business websites, job platforms, CRMs and more, for clients in Kerala, the Gulf and Europe.",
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
            <WorkGrid projects={projects} />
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
