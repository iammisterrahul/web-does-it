import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProjectCard } from "@/components/shared/project-card";
import { Reveal } from "@/components/shared/reveal";

export function Portfolio() {
  if (featuredProjects.length === 0) return null;

  return (
    <section id="work" className="bg-surface border-border border-y py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.6fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Featured Work"
              title="Real Projects."
              accent="Real Impact."
              description="From business websites to complex web applications, we help teams turn ideas into products people actually use."
            />
            <ButtonLink href="/work" className="mt-8">
              View All Projects
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>

          <ul className="grid gap-5 self-start sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <Reveal as="li" key={project.slug} delay={index * 80}>
                <ProjectCard project={project} className="h-full" />
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
