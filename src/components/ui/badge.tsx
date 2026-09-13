import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  onDark = false,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { onDark?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        onDark
          ? "bg-white/8 text-white/80 ring-1 ring-inset ring-white/12"
          : "bg-surface-2 text-muted ring-1 ring-inset ring-border",
        className,
      )}
      {...props}
    />
  );
}
