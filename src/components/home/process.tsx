import { ArrowRight } from "lucide-react";
import { processSteps } from "@/data/process";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/shared/reveal";

export function Process() {
  return (
    <section id="process" className="py-20 lg:py-28">
      <Container>
        <Eyebrow>Our Process</Eyebrow>
        <h2 className="mt-3 text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.5rem]">
          Simple. Transparent. <span className="text-brand">Effective.</span>
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,2fr)] lg:gap-14">
          <div className="lg:pt-2">
            <p className="text-muted text-base leading-relaxed sm:text-lg">
              A clear five-step process, so you always know what is happening,
              what happens next and what is expected from you. No black boxes,
              no month-long silences.
            </p>
            <ButtonLink href="/process" variant="secondary" className="mt-7">
              How We Work
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal as="li" key={step.number} delay={index * 70}>
                  <div className="relative flex items-center lg:block">
                    <span
                      aria-hidden="true"
                      className="border-border text-brand bg-brand-soft/60 grid size-14 shrink-0 place-items-center rounded-full border"
                    >
                      <Icon className="size-6" strokeWidth={1.75} />
                    </span>
                    {/* Connector between the circles on wide screens */}
                    {index < processSteps.length - 1 ? (
                      <span
                        aria-hidden="true"
                        className="bg-border pointer-events-none absolute top-7 left-16 hidden h-px w-[calc(100%-3.5rem)] lg:block"
                      />
                    ) : null}
                    <p className="text-muted ml-4 text-sm font-bold lg:mt-4 lg:ml-0">
                      {step.number}. {step.title}
                    </p>
                  </div>
                  <p className="text-muted mt-2 text-sm leading-relaxed lg:pr-4">
                    {step.description}
                  </p>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
