import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { breadcrumbSchema, projectSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/shared/json-ld";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { ProjectThumb } from "@/components/shared/project-thumb";
import { ProjectCard } from "@/components/shared/project-card";
import { Cta } from "@/components/home/cta";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.name} — ${project.kind}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.name} | Web Does It.`,
      description: project.summary,
      url: `/work/${project.slug}`,
      ...(project.image ? { images: [project.image] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const related = projects.filter((item) => item.slug !== project.slug).slice(0, 3);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: project.name, path: `/work/${project.slug}` },
  ];

  const sections = [
    { heading: "The challenge", body: project.challenge },
    { heading: "Our solution", body: project.solution },
    { heading: "The result", body: project.result },
  ].filter((section) => Boolean(section.body));

  return (
    <>
      <JsonLd data={[projectSchema(project), breadcrumbSchema(breadcrumbs)]} />

      <PageHeader
        eyebrow={project.kind}
        title={project.name}
        description={project.summary}
        breadcrumbs={breadcrumbs}
      >
        {project.url ? (
          <ButtonLink href={project.url} target="_blank" rel="noopener noreferrer">
            Visit live site
            <ArrowUpRight aria-hidden="true" />
          </ButtonLink>
        ) : null}
      </PageHeader>

      <section className="py-12 lg:py-16">
        <Container>
          <div className="border-border shadow-card relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card-lg)] border sm:aspect-[16/8]">
            <ProjectThumb
              project={project}
              priority
              sizes="(min-width: 1280px) 76rem, 94vw"
            />
          </div>

          <dl className="border-border mt-10 grid gap-8 border-t pt-10 sm:grid-cols-3">
            <div>
              <dt className="text-muted text-xs font-bold tracking-[0.18em] uppercase">
                Category
              </dt>
              <dd className="mt-2 font-semibold">{project.category}</dd>
            </div>
            <div>
              <dt className="text-muted text-xs font-bold tracking-[0.18em] uppercase">
                Type
              </dt>
              <dd className="mt-2 font-semibold">{project.kind}</dd>
            </div>
            <div>
              <dt className="text-muted text-xs font-bold tracking-[0.18em] uppercase">
                Technologies
              </dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Badge>{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          {sections.length ? (
            <div className="mt-14 grid max-w-4xl gap-10">
              {sections.map((section) => (
                <div key={section.heading}>
                  <h2 className="text-xl font-extrabold sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="text-muted mt-3 text-base leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </Container>
      </section>

      {related.length ? (
        <section className="bg-surface border-border border-y py-16 lg:py-20">
          <Container>
            <h2 className="text-2xl font-extrabold sm:text-3xl">More work</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProjectCard project={item} className="h-full" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <Cta />
    </>
  );
}
