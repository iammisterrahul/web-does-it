import { cn } from "@/lib/utils";

/** Caveat accent text — used sparingly, purely decorative. */
export function Handwritten({
  children,
  className,
  underline = false,
}: {
  children: React.ReactNode;
  className?: string;
  underline?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "font-hand pointer-events-none inline-block leading-[1.15] select-none",
        className,
      )}
    >
      {children}
      {underline ? (
        <svg
          viewBox="0 0 140 12"
          fill="none"
          className="mt-0.5 block w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M2 8.5C28 3.5 78 1.5 138 6"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </span>
  );
}
