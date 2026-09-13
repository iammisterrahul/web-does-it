import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { ServiceTile } from "@/components/shared/service-card";

/** The eight-icon strip that sits directly beneath the hero. */
export function ServiceStrip() {
  return (
    <section aria-label="What we build" className="bg-surface border-border border-y">
      <Container>
        <ul className="grid grid-cols-2 gap-3 py-8 sm:grid-cols-4 lg:grid-cols-8">
          {services.map((service) => (
            <li key={service.slug}>
              <ServiceTile service={service} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
