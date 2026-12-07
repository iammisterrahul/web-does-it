"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, whatsappHref } from "@/data/site";
import { telHref } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/brand-icons";

/**
 * Conversion dock: a floating "Let's Talk" launcher on larger screens and a
 * sticky call-to-action bar on phones. Hidden on /contact, where it would
 * simply cover the form it points at.
 */
export function ContactDock() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  // Collapse the panel on navigation, adjusted during render rather than in
  // an effect so the stale panel never paints on the new route.
  const [lastPath, setLastPath] = React.useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  if (pathname.startsWith("/contact")) return null;

  const options = [
    {
      href: "/contact",
      label: "Start a project",
      hint: "Tell us what you need",
      internal: true,
    },
    {
      href: whatsappHref,
      label: "WhatsApp",
      hint: siteConfig.phone,
      internal: false,
    },
    {
      href: `mailto:${siteConfig.email}`,
      label: "Email us",
      hint: siteConfig.email,
      internal: false,
    },
    {
      href: telHref(siteConfig.phone),
      label: "Call us",
      hint: siteConfig.phone,
      internal: false,
    },
  ];

  return (
    <>
      {/* Desktop / tablet floating launcher */}
      <div className="fixed right-5 bottom-5 z-40 hidden flex-col items-end gap-3 sm:flex">
        <div
          id="contact-dock-panel"
          hidden={!open}
          className="border-border w-64 overflow-hidden rounded-2xl border bg-white shadow-[0_24px_60px_-20px_rgba(7,20,38,0.35)]"
        >
          <p className="border-border bg-surface text-muted border-b px-4 py-3 text-xs font-semibold tracking-wide uppercase">
            Let&rsquo;s talk
          </p>
          <ul className="divide-border/70 divide-y">
            {options.map((option) => (
              <li key={option.label}>
                {option.internal ? (
                  <Link
                    href={option.href}
                    className="hover:bg-surface flex flex-col gap-0.5 px-4 py-3 transition-colors"
                  >
                    <span className="text-sm font-semibold">
                      {option.label}
                    </span>
                    <span className="text-muted text-xs">{option.hint}</span>
                  </Link>
                ) : (
                  <a
                    href={option.href}
                    target={
                      option.href.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      option.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="hover:bg-surface flex flex-col gap-0.5 px-4 py-3 transition-colors"
                  >
                    <span className="text-sm font-semibold">
                      {option.label}
                    </span>
                    <span className="text-muted text-xs">{option.hint}</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_34px_-12px_rgba(37,211,102,0.9)] transition-transform hover:scale-105"
        >
          <WhatsAppIcon className="size-6" />
        </a>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="contact-dock-panel"
          className={cn(
            "bg-brand hover:bg-brand-600 inline-flex h-12 items-center gap-2 rounded-full pr-5 pl-4 font-semibold text-white shadow-[0_14px_34px_-12px_rgba(0,107,255,0.9)] transition-colors",
          )}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <MessageCircle className="size-5" aria-hidden="true" />
          )}
          {open ? "Close" : "Let's Talk"}
        </button>
      </div>

      {/* Mobile sticky bar */}
      <div className="border-border/80 fixed inset-x-0 bottom-0 z-40 border-t bg-white/92 px-4 py-3 backdrop-blur-lg sm:hidden">
        <div className="flex items-center gap-2.5">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-[#25D366] text-white"
            aria-label="Message us on WhatsApp"
          >
            <WhatsAppIcon className="size-6" />
          </a>
          <Link
            href="/contact"
            className="bg-brand inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[0.9375rem] font-semibold text-white"
          >
            Start a Project
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
