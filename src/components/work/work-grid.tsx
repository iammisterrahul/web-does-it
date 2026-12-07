"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";
import { ProjectCard } from "@/components/shared/project-card";

/** Project grid with category filter chips. Filtering is instant and local. */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const categories = React.useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const [active, setActive] = React.useState("All");
  const visible =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          const selected = category === active;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={selected}
              onClick={() => setActive(category)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
                selected
                  ? "border-brand bg-brand text-white shadow-[0_10px_24px_-14px_rgba(0,107,255,0.9)]"
                  : "border-border hover:border-brand/45 hover:text-brand bg-white",
              )}
            >
              {category}
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular-nums",
                  selected ? "bg-white/20" : "bg-surface-2 text-muted",
                )}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visible.length} project{visible.length === 1 ? "" : "s"}
      </p>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <li
            key={project.slug}
            className="animate-rise"
            style={{ animationDelay: `${(index % 3) * 60}ms` }}
          >
            <ProjectCard project={project} priority={index < 3} className="h-full" />
          </li>
        ))}
      </ul>
    </>
  );
}
