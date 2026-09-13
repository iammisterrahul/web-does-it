import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { ProjectThumb } from "@/components/shared/project-thumb";

export function ProjectCard({
  project,
  priority = false,
  className,
}: {
  project: Project;
  priority?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group border-border shadow-card hover:shadow-card-hover relative flex flex-col overflow-hidden rounded-[var(--radius-card-lg)] border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent",
        className,
      )}
    >
      <div className="bg-surface-2 relative aspect-[16/11] overflow-hidden">
        <ProjectThumb
          project={project}
          priority={priority}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold">
            {/* Stretched link: the whole card is the target, one tab stop. */}
            <Link
              href={`/work/${project.slug}`}
              className="after:absolute after:inset-0 after:content-['']"
            >
              {project.name}
            </Link>
          </h3>
          <p className="text-muted mt-1 truncate text-sm">{project.kind}</p>
        </div>
        <span
          aria-hidden="true"
          className="text-muted group-hover:bg-brand mt-0.5 grid size-8 shrink-0 place-items-center rounded-full transition-colors group-hover:text-white"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </article>
  );
}
