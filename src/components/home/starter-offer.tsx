import { ArrowRight, Check, Clock } from "lucide-react";
import { starterPackage, whatsappHref } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { Reveal } from "@/components/shared/reveal";

/**
 * Fixed-price entry offer. A clear starting price is easier for a small
 * business to act on than "request a quote". Content lives in
 * `starterPackage` in src/data/site.ts.
 */
export function StarterOffer() {
  return (
    <section id="packages" className="scroll-mt-24 py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading
            eyebrow="Fixed-Price Package"
            title="A Professional Website,"
            accent="Without the Guesswork."
            description="One clear price, one clear timeline. Most small businesses need a site that looks trustworthy, loads fast on a phone and makes it easy to get in touch — this package is exactly that. Larger projects are quoted separately."
          />

          <Reveal>
            <div className="border-border relative overflow-hidden rounded-3xl border bg-white p-7 shadow-[0_30px_70px_-40px_rgba(7,20,38,0.45)] sm:p-9">
              <div
                aria-hidden="true"
                className="bg-brand absolute inset-x-0 top-0 h-1.5"
              />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-extrabold">
                    {starterPackage.name}
                  </h3>
                  <p className="text-muted mt-1 inline-flex items-center gap-1.5 text-sm">
                    <Clock className="size-4" aria-hidden="true" />
                    {starterPackage.timeline}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-muted text-xs font-semibold tracking-wide uppercase">
                    Starting at
                  </p>
                  <p className="text-brand text-4xl font-extrabold">
                    {starterPackage.price}
                  </p>
                  <p className="text-muted mt-1 text-xs">
                    {starterPackage.priceNote}
                  </p>
                </div>
              </div>

              <ul className="border-border/80 mt-7 grid gap-3 border-t pt-7 sm:grid-cols-2">
                {starterPackage.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-snug">
                    <Check
                      className="text-brand mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contact?intent=quote">
                  Book This Package
                  <ArrowRight aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <WhatsAppIcon className="text-[#25D366]" />
                  Ask on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
