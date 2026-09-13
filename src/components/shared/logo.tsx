import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

/**
 * The supplied brand marks, used as-is. `onDark` swaps to the light-ink
 * variant of the same artwork for navy backgrounds — the blue accent, the
 * cursor and the letterforms are untouched.
 */
type LogoVariant = "wordmark" | "wordmarkCompact" | "mark";

const sources: Record<LogoVariant, { light: string; dark: string; ratio: number }> =
  {
    wordmark: {
      light: "/brand/logo-wordmark.png",
      dark: "/brand/logo-wordmark-on-dark.png",
      ratio: 1836 / 334,
    },
    wordmarkCompact: {
      light: "/brand/logo-wordmark-compact.png",
      dark: "/brand/logo-wordmark-compact-on-dark.png",
      ratio: 1836 / 245,
    },
    mark: {
      light: "/brand/logo-mark.png",
      dark: "/brand/logo-mark-on-dark.png",
      ratio: 1446 / 547,
    },
  };

export function Logo({
  variant = "wordmark",
  onDark = false,
  height = 30,
  priority = false,
  className,
}: {
  variant?: LogoVariant;
  onDark?: boolean;
  height?: number;
  priority?: boolean;
  className?: string;
}) {
  const source = sources[variant];
  const width = Math.round(height * source.ratio);

  return (
    <Image
      src={onDark ? source.dark : source.light}
      alt={`${siteConfig.legalName} — ${siteConfig.tagline}`}
      width={width}
      height={height}
      priority={priority}
      sizes={`${width}px`}
      className={cn("h-auto w-auto object-contain", className)}
      style={{ height, width }}
    />
  );
}

export function LogoLink({
  className,
  ...props
}: React.ComponentProps<typeof Logo>) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.legalName} — home`}
      className={cn("inline-flex shrink-0 items-center rounded", className)}
    >
      <Logo {...props} />
    </Link>
  );
}
