import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { capabilities, starterPackage, whatsappHref } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Handwritten } from "@/components/shared/handwritten";
import { HeroDevice } from "@/components/home/hero-device";
import { WhatsAppIcon } from "@/components/shared/brand-icons";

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
            <Eyebrow>Websites for Growing Businesses</Eyebrow>

            <h1 className="mt-4 text-[2.5rem] leading-[1.04] font-extrabold sm:text-[3.25rem] lg:text-[4rem]">
              Your Business.
              <br />
              Online in 14 Days.
              <br />
              <span className="text-brand">Built to Get Enquiries.</span>
            </h1>

            <p className="text-muted mt-6 max-w-[48ch] text-base leading-relaxed sm:text-lg">
              We build fast, mobile-ready websites for clinics, shops,
              restaurants, service companies and startups in Kerala, the Gulf
              and beyond — designed so visitors call, WhatsApp or enquire. Need
              something bigger? We build web apps, CRMs and dashboards too.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/contact?intent=quote" size="lg">
                Get a Free Quote
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <WhatsAppIcon className="text-[#25D366]" />
                Chat on WhatsApp
              </ButtonLink>
            </div>

            <p className="text-muted mt-4 text-sm">
              Business websites from{" "}
              <a
                href="#packages"
                className="text-foreground font-bold underline decoration-brand/40 underline-offset-4 hover:text-brand"
              >
                {starterPackage.price}
              </a>{" "}
              · {starterPackage.timeline.toLowerCase()} ·{" "}
              <Link href="/work" className="hover:text-brand underline underline-offset-4">
                see our work
              </Link>
            </p>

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
