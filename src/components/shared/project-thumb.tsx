import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

/**
 * Renders the real screenshot when one exists. When `image` is null it falls
 * back to a branded abstract panel rather than an invented interface — a
 * placeholder that reads as a placeholder.
 */
export function ProjectThumb({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 32rem, (min-width: 640px) 44vw, 92vw",
  className,
}: {
  project: Project;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover object-left-top", className)}
      />
    );
  }

  const initials = project.name
    .split(" ")
    .filter((word) => /[A-Za-z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      role="img"
      aria-label={`${project.name} — screenshot coming soon`}
      className={cn(
        "bg-navy absolute inset-0 grid place-items-center overflow-hidden",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(28rem 18rem at 75% 15%, rgba(0,107,255,0.55) 0%, rgba(0,107,255,0) 65%), radial-gradient(22rem 16rem at 10% 95%, rgba(0,107,255,0.28) 0%, rgba(0,107,255,0) 60%)",
        }}
      />
      <div aria-hidden="true" className="bg-dot-faint absolute inset-0" />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-white/10 text-lg font-extrabold text-white ring-1 ring-white/15 ring-inset backdrop-blur-sm">
          {initials}
        </span>
        <span className="text-navy-200 text-[0.6875rem] font-semibold tracking-[0.18em] uppercase">
          {project.kind}
        </span>
        <span className="text-navy-200/70 text-[0.6875rem]">
          Screenshot coming soon
        </span>
      </div>
    </div>
  );
}
