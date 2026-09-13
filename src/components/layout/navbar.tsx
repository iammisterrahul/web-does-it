"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { LogoLink } from "@/components/shared/logo";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);

  // Close the menu on navigation. Adjusting during render rather than in an
  // effect avoids rendering the open panel for a frame on the new route.
  const [lastPath, setLastPath] = React.useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the open panel, and support Escape to dismiss.
  React.useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-shadow duration-300",
        scrolled
          ? "border-border/80 border-b bg-white/85 shadow-[0_1px_20px_-12px_rgba(7,20,38,0.35)] backdrop-blur-xl"
          : "border-b border-transparent bg-white/70 backdrop-blur-md",
      )}
    >
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
          <LogoLink variant="wordmarkCompact" height={22} priority />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "relative rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium transition-colors",
                      isActive(link.href)
                        ? "text-brand"
                        : "text-foreground/75 hover:text-brand",
                    )}
                  >
                    {link.label}
                    {isActive(link.href) ? (
                      <span
                        aria-hidden="true"
                        className="bg-brand absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full"
                      />
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink
              href="/contact"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Start a Project
              <ArrowRight aria-hidden="true" />
            </ButtonLink>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="border-border text-foreground hover:border-brand/40 hover:text-brand grid size-11 place-items-center rounded-xl border transition-colors lg:hidden"
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="border-border/80 animate-rise border-t bg-white lg:hidden"
      >
        <Container>
          <nav aria-label="Mobile" className="py-4">
            <ul className="divide-border/70 divide-y">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-3.5 text-base font-semibold transition-colors",
                      isActive(link.href) ? "text-brand" : "text-foreground",
                    )}
                  >
                    {link.label}
                    <ArrowRight
                      aria-hidden="true"
                      className="text-muted size-4"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <ButtonLink href="/contact" size="md" className="mt-5 w-full">
              Start a Project
              <ArrowRight aria-hidden="true" />
            </ButtonLink>

            <p className="text-muted mt-4 pb-2 text-center text-sm">
              or email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-brand font-semibold"
              >
                {siteConfig.email}
              </a>
            </p>
          </nav>
        </Container>
      </div>
    </header>
  );
}
