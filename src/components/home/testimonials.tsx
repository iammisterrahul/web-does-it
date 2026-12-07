"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/shared/section-heading";

/**
 * Hides itself while data/testimonials.ts is empty, so the site never ships
 * invented social proof. Add real quotes there to switch it on.
 */
export function Testimonials() {
  const trackRef = React.useRef<HTMLUListElement>(null);

  if (testimonials.length === 0) return null;

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = card ? card.clientWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <section className="bg-surface border-border border-y py-20 lg:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.9fr)] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="What Our Clients Say"
              title="Trusted by"
              accent="Amazing Clients"
              description="Long-term relationships and projects that keep growing after launch are the part of this work we are proudest of."
            />

            {testimonials.length > 1 ? (
              <div
                className={cn(
                  "mt-8 flex gap-3",
                  // Two cards fit side by side on desktop: no need to scroll.
                  testimonials.length <= 2 && "lg:hidden",
                )}
              >
                <button
                  type="button"
                  onClick={() => scrollBy(-1)}
                  aria-label="Previous testimonial"
                  className="border-border hover:border-brand hover:text-brand grid size-11 place-items-center rounded-full border bg-white transition-colors"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollBy(1)}
                  aria-label="Next testimonial"
                  className="border-border hover:border-brand hover:text-brand grid size-11 place-items-center rounded-full border bg-white transition-colors"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </div>

          <ul
            ref={trackRef}
            className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-2 lg:mx-0 lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((testimonial) => (
              <li
                key={`${testimonial.name}-${testimonial.company ?? ""}`}
                className={cn(
                  "border-border shadow-card flex w-[85%] shrink-0 snap-start flex-col rounded-[var(--radius-card-lg)] border bg-white p-6 sm:w-[46%] lg:p-8",
                  testimonials.length <= 2
                    ? "lg:w-[calc((100%-1.25rem)/2)]"
                    : "lg:w-[calc((100%-2.5rem)/3)]",
                )}
              >
                <Quote
                  aria-hidden="true"
                  className="text-brand/25 size-7 shrink-0"
                />
                <blockquote className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-foreground">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="border-border mt-6 flex items-center gap-3 border-t pt-5">
                  {testimonial.avatar ? (
                    <Image
                      src={testimonial.avatar}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="bg-brand-soft text-brand grid size-10 place-items-center rounded-full text-sm font-bold"
                    >
                      {testimonial.name.charAt(0)}
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">
                      {testimonial.name}
                    </span>
                    <span className="text-muted block text-xs leading-snug">
                      {testimonial.role}
                      {testimonial.company ? `, ${testimonial.company}` : ""}
                    </span>
                  </span>
                </figcaption>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
