import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { navLinks } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Handwritten } from "@/components/shared/handwritten";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-hero-wash relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid-faint absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_20%,black,transparent)]"
      />
      <Container className="relative">
        <div className="grid min-h-[70vh] max-w-2xl place-content-center py-20">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-4 text-[2.75rem] leading-[1.05] font-extrabold sm:text-6xl">
            This page went
            <br />
            <span className="text-brand">somewhere else.</span>
          </h1>
          <p className="text-muted mt-5 max-w-[52ch] text-base leading-relaxed sm:text-lg">
            The link may be out of date, or the page may have moved. Here are
            the places worth trying instead.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" size="lg">
              Back to Home
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">
              Contact Us
            </ButtonLink>
          </div>

          <nav aria-label="Suggested pages" className="mt-10">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks
                .filter((link) => link.href !== "/")
                .map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted hover:text-brand text-sm font-semibold underline underline-offset-4 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <Handwritten className="text-brand/60 mt-12 text-2xl">
            Let&rsquo;s get you back on track
          </Handwritten>
        </div>
      </Container>
    </section>
  );
}
