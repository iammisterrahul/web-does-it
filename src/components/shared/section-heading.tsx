import * as React from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * Renders a heading where the final sentence is picked out in brand blue —
 * the "Real Projects. Real Impact." treatment used across the site.
 */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  onDark = false,
  as: Tag = "h2",
  className,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: React.ReactNode;
  onDark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {eyebrow ? <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow> : null}
      <Tag
        className={cn(
          "mt-3 text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.5rem]",
          onDark ? "text-white" : "text-foreground",
        )}
      >
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-brand">{accent}</span>
          </>
        ) : null}
      </Tag>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            align === "left" && "max-w-[58ch]",
            onDark ? "text-navy-200" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
