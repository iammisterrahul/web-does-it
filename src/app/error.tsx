"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Button, ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="bg-hero-wash">
      <Container>
        <div className="grid min-h-[70vh] max-w-2xl place-content-center py-20">
          <Eyebrow>Something went wrong</Eyebrow>
          <h1 className="mt-4 text-[2.5rem] leading-[1.06] font-extrabold sm:text-5xl">
            That didn&rsquo;t load <span className="text-brand">properly.</span>
          </h1>
          <p className="text-muted mt-5 max-w-[52ch] leading-relaxed">
            An unexpected error stopped this page from rendering. Trying again
            usually works — if it doesn&rsquo;t, tell us what you were doing and
            we&rsquo;ll fix it.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={reset} size="lg">
              <RotateCcw aria-hidden="true" />
              Try again
            </Button>
            <ButtonLink href="/" variant="secondary" size="lg">
              Back to Home
            </ButtonLink>
          </div>

          <p className="text-muted mt-8 text-sm">
            Still stuck?{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-brand font-semibold underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            {error.digest ? (
              <span className="text-muted/80 block pt-1 font-mono text-xs">
                Reference: {error.digest}
              </span>
            ) : null}
          </p>
        </div>
      </Container>
    </section>
  );
}
