"use client";

import * as React from "react";
import { ArrowRight, Check, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import {
  currencies,
  estimatorFeatures,
  estimatorTypes,
  pricePerExtraPage,
  rangeSpread,
  rushMultiplier,
  type CurrencyId,
  type EstimatorFeatureId,
  type EstimatorTypeId,
} from "@/data/estimator";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppIcon } from "@/components/shared/brand-icons";

function roundNice(value: number) {
  const step = value < 20000 ? 500 : value < 200000 ? 1000 : 5000;
  return Math.round(value / step) * step;
}

/**
 * Instant ballpark estimator. Pure client-side arithmetic over the figures in
 * src/data/estimator.ts — no network, so it stays fast and private.
 */
export function Estimator() {
  const [typeId, setTypeId] = React.useState<EstimatorTypeId>("website");
  const [pages, setPages] = React.useState(5);
  const [features, setFeatures] = React.useState<Set<EstimatorFeatureId>>(
    () => new Set(["seo"]),
  );
  const [rush, setRush] = React.useState(false);
  const [currencyId, setCurrencyId] = React.useState<CurrencyId>("INR");

  const type = estimatorTypes.find((t) => t.id === typeId)!;
  const currency = currencies.find((c) => c.id === currencyId)!;

  const extraPages = Math.max(0, pages - type.includedPages);
  const featureTotal = estimatorFeatures
    .filter((f) => features.has(f.id))
    .reduce((sum, f) => sum + f.price, 0);
  const subtotal =
    (type.base + extraPages * pricePerExtraPage + featureTotal) *
    (rush ? rushMultiplier : 1);
  const low = roundNice(subtotal);
  const high = roundNice(subtotal * rangeSpread);

  const format = (inr: number) => {
    const converted = inr * currency.rate;
    const nice = currency.id === "INR" ? converted : Math.round(converted / 10) * 10;
    return `${currency.symbol}${nice.toLocaleString(currency.locale, { maximumFractionDigits: 0 })}`;
  };

  const toggleFeature = (id: EstimatorFeatureId) =>
    setFeatures((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const chosen = estimatorFeatures.filter((f) => features.has(f.id));
  const summary = [
    "Hi Web Does It — I used the estimator on your site.",
    `Project: ${type.label}`,
    `Pages: ${pages}`,
    chosen.length ? `Extras: ${chosen.map((f) => f.label).join(", ")}` : null,
    rush ? "Timeline: rush" : "Timeline: standard",
    `Estimate shown: ${format(low)} – ${format(high)}`,
  ]
    .filter(Boolean)
    .join("\n");
  const whatsappLink = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(summary)}`;

  return (
    <section id="estimate" className="bg-surface scroll-mt-24 py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Instant Estimate"
          title="What Will My Project"
          accent="Cost?"
          description="Pick what you need and get a ballpark range in seconds. Final quotes come after a short call — no surprises, no obligation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          {/* ---------------- Controls ---------------- */}
          <div className="border-border space-y-8 rounded-3xl border bg-white p-6 sm:p-8">
            <fieldset>
              <legend className="text-sm font-bold">1. What are we building?</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {estimatorTypes.map((option) => {
                  const active = option.id === typeId;
                  return (
                    <label
                      key={option.id}
                      className={cn(
                        "relative flex cursor-pointer flex-col rounded-2xl border px-4 py-3.5 transition-all duration-200",
                        active
                          ? "border-brand bg-brand-soft ring-brand/20 ring-4"
                          : "border-border hover:border-brand/40",
                      )}
                    >
                      <input
                        type="radio"
                        name="estimator-type"
                        value={option.id}
                        checked={active}
                        onChange={() => {
                          setTypeId(option.id);
                          setPages((current) => Math.max(current, 1));
                        }}
                        className="sr-only"
                      />
                      <span className="text-[0.9375rem] font-semibold">{option.label}</span>
                      <span className="text-muted mt-0.5 text-xs">{option.hint}</span>
                      {active ? (
                        <Check
                          aria-hidden="true"
                          className="text-brand absolute top-3.5 right-3.5 size-4"
                        />
                      ) : null}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="estimator-pages" className="text-sm font-bold">
                  2. How many pages / screens?
                </label>
                <output htmlFor="estimator-pages" className="text-brand text-lg font-extrabold tabular-nums">
                  {pages}
                </output>
              </div>
              <input
                id="estimator-pages"
                type="range"
                min={1}
                max={30}
                value={pages}
                onChange={(event) => setPages(Number(event.target.value))}
                className="accent-brand mt-3 w-full cursor-pointer"
              />
              <p className="text-muted mt-1 text-xs">
                {type.includedPages} included · extra pages{" "}
                {format(pricePerExtraPage)} each
              </p>
            </div>

            <fieldset>
              <legend className="text-sm font-bold">3. Any extras?</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {estimatorFeatures.map((feature) => {
                  const active = features.has(feature.id);
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleFeature(feature.id)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all duration-200",
                        active
                          ? "border-brand bg-brand text-white"
                          : "border-border text-foreground hover:border-brand/45 hover:text-brand bg-white",
                      )}
                    >
                      {active ? <Check aria-hidden="true" className="size-3.5" /> : null}
                      {feature.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="flex cursor-pointer items-center justify-between gap-4">
              <span>
                <span className="flex items-center gap-1.5 text-sm font-bold">
                  <Zap aria-hidden="true" className="size-4 text-amber-500" />
                  Need it fast?
                </span>
                <span className="text-muted text-xs">Rush delivery moves you to the front of the queue.</span>
              </span>
              <span className="relative inline-flex shrink-0">
                <input
                  type="checkbox"
                  role="switch"
                  checked={rush}
                  onChange={(event) => setRush(event.target.checked)}
                  className="peer sr-only"
                />
                <span className="bg-border-strong peer-checked:bg-brand peer-focus-visible:ring-brand/30 h-7 w-12 rounded-full transition-colors peer-focus-visible:ring-4" />
                <span className="absolute top-1 left-1 size-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
              </span>
            </label>
          </div>

          {/* ---------------- Result ---------------- */}
          <div className="bg-navy relative flex flex-col overflow-clip rounded-3xl p-6 text-white sm:p-8 lg:sticky lg:top-24 lg:self-start">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 -right-24 size-80 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(0,107,255,0.7) 0%, rgba(0,107,255,0) 70%)" }}
            />
            <div className="relative flex items-center justify-between gap-3">
              <p className="text-navy-200 text-xs font-semibold tracking-[0.18em] uppercase">
                Ballpark range
              </p>
              <div role="group" aria-label="Currency" className="flex rounded-full bg-white/8 p-1 ring-1 ring-white/10">
                {currencies.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === currencyId}
                    onClick={() => setCurrencyId(c.id)}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                      c.id === currencyId ? "text-navy bg-white" : "text-white/70 hover:text-white",
                    )}
                  >
                    {c.id}
                  </button>
                ))}
              </div>
            </div>

            <p aria-live="polite" className="relative mt-5 text-[2.1rem] leading-tight font-extrabold tabular-nums sm:text-[2.5rem]">
              {format(low)}
              <span className="text-navy-200 mx-2 text-2xl font-semibold">–</span>
              {format(high)}
            </p>
            <p className="text-navy-200 relative mt-2 text-sm">
              {type.label} · {pages} page{pages === 1 ? "" : "s"}
              {chosen.length ? ` · ${chosen.length} extra${chosen.length === 1 ? "" : "s"}` : ""}
              {rush ? " · rush" : ""}
            </p>

            <ul className="relative mt-6 space-y-2 border-t border-white/10 pt-6 text-sm text-white/85">
              <li className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#4f9bff]" />Mobile-first design and build</li>
              <li className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#4f9bff]" />Hosting, domain and SSL set up</li>
              <li className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#4f9bff]" />30 days of free fixes after launch</li>
            </ul>

            <div className="relative mt-8 flex flex-col gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-[0.9375rem] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="size-5" />
                Send this estimate on WhatsApp
              </a>
              <ButtonLink href="/contact?intent=quote" variant="onDarkOutline">
                Get an exact quote
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
            </div>
            <p className="text-navy-200 relative mt-4 text-xs">
              Estimates are indicative. USD/AED figures are approximate conversions.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
