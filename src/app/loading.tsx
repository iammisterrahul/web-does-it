import { Container } from "@/components/ui/container";

/** Skeleton shown while a route segment streams in. */
export default function Loading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading…</span>
      <div className="bg-hero-wash border-border border-b">
        <Container>
          <div className="max-w-3xl py-16 lg:py-24">
            <Skeleton className="h-3 w-28" />
            <Skeleton className="mt-6 h-12 w-full max-w-lg" />
            <Skeleton className="mt-3 h-12 w-full max-w-sm" />
            <Skeleton className="mt-7 h-4 w-full max-w-xl" />
            <Skeleton className="mt-2.5 h-4 w-full max-w-md" />
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid gap-5 py-16 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-60 rounded-[var(--radius-card-lg)]"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`bg-surface-2 animate-pulse rounded-lg ${className ?? ""}`}
    />
  );
}
