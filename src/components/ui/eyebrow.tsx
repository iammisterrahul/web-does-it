import * as React from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({
  className,
  onDark = false,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement> & { onDark?: boolean }) {
  return (
    <p
      className={cn(
        "eyebrow",
        onDark ? "text-navy-200" : "text-brand",
        className,
      )}
      {...props}
    />
  );
}
