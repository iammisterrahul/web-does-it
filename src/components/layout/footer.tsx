import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { telHref } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { Handwritten } from "@/components/shared/handwritten";
import { SocialLinks } from "@/components/layout/social-links";

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy relative overflow-hidden text-white">
      <div aria-hidden="true" className="bg-dot-faint absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-32 size-[34rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,107,255,0.45) 0%, rgba(0,107,255,0) 70%)",
        }}
      />

      <Container className="relative">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label={`${siteConfig.legalName} — home`}
              className="inline-flex rounded"
            >
              <Logo variant="wordmarkCompact" onDark height={28} />
            </Link>
            <p className="text-navy-200 mt-5 max-w-xs text-sm leading-relaxed">
              Fast, mobile-ready websites and web apps for growing businesses in
              Kerala, the Gulf and beyond. Let&rsquo;s build something great
              together.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-sm font-bold text-white">Quick Links</h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-navy-200 text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-sm font-bold text-white">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-navy-200 text-sm transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold text-white">Get in Touch</h2>
            <ul className="mt-4 space-y-3.5">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-navy-200 group flex items-start gap-3 text-sm transition-colors hover:text-white"
                >
                  <Mail
                    aria-hidden="true"
                    className="text-brand mt-0.5 size-4 shrink-0"
                  />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={telHref(siteConfig.phone)}
                  className="text-navy-200 flex items-start gap-3 text-sm transition-colors hover:text-white"
                >
                  <Phone
                    aria-hidden="true"
                    className="text-brand mt-0.5 size-4 shrink-0"
                  />
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-navy-200 flex items-start gap-3 text-sm">
                <MapPin
                  aria-hidden="true"
                  className="text-brand mt-0.5 size-4 shrink-0"
                />
                <span>
                  {siteConfig.address.locality}, {siteConfig.address.region},{" "}
                  {siteConfig.address.countryName}
                </span>
              </li>
            </ul>

            <ButtonLink href="/contact" size="sm" className="mt-6">
              Start a Project
              <ArrowRight aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="flex flex-col-reverse items-center gap-6 border-t border-white/10 pt-7 pb-7 sm:flex-row sm:justify-between sm:pb-20">
          <p className="text-navy-200 text-xs">
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <ul className="flex items-center gap-6">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-navy-200 text-xs transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Handwritten className="hidden text-lg text-white/45 sm:inline-block sm:border-l sm:border-white/10 sm:pl-6">
              Ideas to Websites and Beyond
            </Handwritten>
          </div>
        </div>
      </Container>
    </footer>
  );
}
