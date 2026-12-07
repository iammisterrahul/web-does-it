import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Service } from "@/types";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const Icon = service.icon;

  return (
    <article
      data-spotlight=""
      className={cn(
        "spotlight group border-border shadow-card hover:shadow-card-hover relative flex h-full flex-col rounded-[var(--radius-card-lg)] border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="bg-brand-soft text-brand group-hover:bg-brand grid size-12 place-items-center rounded-2xl transition-colors duration-300 group-hover:text-white"
      >
        <Icon className="size-6" strokeWidth={1.75} />
      </span>

      <h3 className="mt-5 text-lg font-bold">
        <Link
          href={`/services/${service.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {service.title}
        </Link>
      </h3>

      <p className="text-muted mt-2.5 flex-1 text-[0.9375rem] leading-relaxed">
        {service.summary}
      </p>

      <span className="text-brand mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
        Explore Service
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </article>
  );
}

/** Compact icon tile used for the strip directly under the homepage hero. */
export function ServiceTile({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group border-border/70 hover:border-brand/35 flex flex-col items-center gap-3 rounded-2xl border bg-white px-3 py-5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-20px_rgba(0,107,255,0.6)]"
    >
      <span
        aria-hidden="true"
        className="text-brand group-hover:bg-brand-soft grid size-11 place-items-center rounded-xl transition-colors"
      >
        <Icon className="size-6" strokeWidth={1.75} />
      </span>
      <span className="text-[0.8125rem] leading-snug font-semibold text-balance">
        {service.shortTitle}
      </span>
    </Link>
  );
}
