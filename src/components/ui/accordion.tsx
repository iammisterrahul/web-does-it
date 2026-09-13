import * as React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Built on native <details>/<summary>: keyboard accessible and expandable with
 * JavaScript disabled, and it renders as a Server Component. `name` groups the
 * items so opening one closes the rest, the way an accordion should behave.
 */
export function Accordion({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("divide-y divide-border", className)} {...props} />;
}

export function AccordionItem({
  question,
  answer,
  name,
  defaultOpen = false,
}: {
  question: string;
  answer: string;
  /** Shared group name — makes the items mutually exclusive. */
  name?: string;
  defaultOpen?: boolean;
}) {
  return (
    <details
      name={name}
      open={defaultOpen}
      className="group [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-semibold text-foreground transition-colors hover:text-brand sm:text-lg">
        <span>{question}</span>
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-border bg-surface text-brand transition-transform duration-300 group-open:rotate-45"
        >
          <Plus className="size-4" />
        </span>
      </summary>
      <div className="pb-6 text-[0.9375rem] leading-relaxed text-muted sm:max-w-[62ch]">
        {answer}
      </div>
    </details>
  );
}
