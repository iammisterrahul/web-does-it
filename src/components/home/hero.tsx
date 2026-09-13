import { ArrowRight } from "lucide-react";
import { capabilities } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Handwritten } from "@/components/shared/handwritten";
import { HeroDevice } from "@/components/home/hero-device";

export function Hero() {
  return (
    <section className="bg-hero-wash relative overflow-hidden" id="top">
      <div
        aria-hidden="true"
        className="bg-grid-faint absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-14 pt-14 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:pt-20 lg:pb-28">
          {/* ---------------- Copy ---------------- */}
          <div className="animate-rise">
            <Eyebrow>We Build Digital Solutions</Eyebrow>

            <h1 className="mt-4 text-[2.5rem] leading-[1.04] font-extrabold sm:text-[3.25rem] lg:text-[4rem]">
              Your Ideas.
              <br />
              Our Expertise.
              <br />
              <span className="text-brand">Real Results.</span>
            </h1>

            <p className="text-muted mt-6 max-w-[48ch] text-base leading-relaxed sm:text-lg">
              We design and develop websites and web applications for businesses
              of all sizes — from startups to large enterprises. Clean design,
              scalable technology and solutions that make an impact.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact" size="lg">
                Start a Project
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/work" variant="secondary" size="lg">
                View Our Work
              </ButtonLink>
            </div>

            {/* Capability strip — factual signals, no unverified metrics. */}
            <dl className="border-border/80 mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t pt-8 sm:grid-cols-4">
              {capabilities.map((item) => (
                <div key={item.label}>
                  <dt className="text-[0.9375rem] leading-tight font-extrabold text-balance">
                    {item.label}
                  </dt>
                  <dd className="text-muted mt-1 text-xs leading-snug">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ---------------- Devices ---------------- */}
          <div className="relative">
            <Handwritten className="text-brand absolute top-0 right-1 z-10 hidden text-right text-2xl lg:block lg:text-[1.8rem]">
              Let&rsquo;s Build
              <br />
              Together
            </Handwritten>
            <HeroDevice />
          </div>
        </div>
      </Container>
    </section>
  );
}
