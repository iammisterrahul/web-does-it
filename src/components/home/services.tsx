import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ServiceCard } from "@/components/shared/service-card";
import { Reveal } from "@/components/shared/reveal";

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What We Do"
            title="Everything You Need,"
            accent="Built Properly."
            description="Eight ways we help businesses turn an idea into software that works — each one a discipline we practise, not a line on a price list."
          />
          <ButtonLink
            href="/services"
            variant="secondary"
            className="self-start lg:shrink-0"
          >
            All Services
            <ArrowRight aria-hidden="true" />
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} delay={(index % 4) * 70}>
              <ServiceCard service={service} className="h-full" />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
