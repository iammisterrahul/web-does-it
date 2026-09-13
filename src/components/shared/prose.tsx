import { cn } from "@/lib/utils";

/** Typography wrapper for long-form legal and editorial copy. */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "max-w-[70ch] text-[0.9375rem] leading-relaxed",
        "[&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold first:[&_h2]:mt-0 sm:[&_h2]:text-2xl",
        "[&_h3]:mt-8 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-bold",
        "[&_p]:text-muted [&_p]:mb-4",
        "[&_ul]:text-muted [&_ul]:mb-5 [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:list-disc [&_li]:marker:text-[var(--border-strong)]",
        "[&_a]:text-brand [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-4",
        "[&_strong]:text-foreground [&_strong]:font-semibold",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A visible note for content that still needs a human decision. */
export function ReviewNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-10 rounded-[var(--radius-card)] border border-amber-300 bg-amber-50 p-5">
      <p className="text-sm leading-relaxed text-amber-900">
        <strong className="font-bold">Before you go live: </strong>
        {children}
      </p>
    </div>
  );
}
