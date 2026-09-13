import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  breadcrumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  description?: string;
  breadcrumbs?: Array<{ name: string; path: string }>;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-hero-wash border-border relative overflow-hidden border-b">
      <div
        aria-hidden="true"
        className="bg-grid-faint absolute inset-0 [mask-image:radial-gradient(70%_70%_at_50%_0%,black,transparent)]"
      />
      <Container className="relative">
        {breadcrumbs && breadcrumbs.length > 1 ? (
          <nav aria-label="Breadcrumb" className="pt-6">
            <ol className="text-muted flex flex-wrap items-center gap-1 text-sm">
              {breadcrumbs.map((crumb, index) => {
                const last = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-1">
                    {last ? (
                      <span aria-current="page" className="text-foreground font-medium">
                        {crumb.name}
                      </span>
                    ) : (
                      <>
                        <Link
                          href={crumb.path}
                          className="hover:text-brand transition-colors"
                        >
                          {crumb.name}
                        </Link>
                        <ChevronRight aria-hidden="true" className="size-3.5" />
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}

        <div className="max-w-3xl py-14 lg:py-20">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h1 className="mt-3 text-[2.5rem] leading-[1.06] font-extrabold sm:text-5xl lg:text-[3.75rem]">
            {title}
            {accent ? (
              <>
                {" "}
                <span className="text-brand">{accent}</span>
              </>
            ) : null}
          </h1>
          {description ? (
            <p className="text-muted mt-5 max-w-[62ch] text-base leading-relaxed sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="mt-8">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}
