import Link from "next/link";
import { faqs } from "@/data/faqs";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Accordion, AccordionItem } from "@/components/ui/accordion";

export function Faq({ items = faqs }: { items?: typeof faqs }) {
  return (
    <section id="faq" className="py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.5fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Questions"
              title="Answers Before"
              accent="You Ask."
              description={
                <>
                  Still unsure about something?{" "}
                  <Link
                    href="/contact"
                    className="text-brand font-semibold underline underline-offset-4"
                  >
                    Ask us directly
                  </Link>{" "}
                  — we answer every enquiry ourselves.
                </>
              }
            />
          </div>

          <Accordion>
            {items.map((item, index) => (
              <AccordionItem
                key={item.question}
                name="homepage-faq"
                question={item.question}
                answer={item.answer}
                defaultOpen={index === 0}
              />
            ))}
          </Accordion>
        </div>
      </Container>
    </section>
  );
}
