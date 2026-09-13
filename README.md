# Web Does It.

Marketing site and lead-capture platform for **Web Does It.** — _Ideas to Websites and Beyond_.

Built with Next.js App Router, TypeScript, Tailwind CSS v4 and React 19.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill it in — see below
npm run dev                  # http://localhost:3000
```

Requires Node.js 20.9+.

---

## Environment

| Variable               | Required | Purpose                                                    |
| ---------------------- | -------- | ---------------------------------------------------------- |
| `RESEND_API_KEY`       | Yes      | Sends contact enquiries. Server-side only.                  |
| `CONTACT_EMAIL`        | No       | Enquiry destination. Defaults to `siteConfig.email`.        |
| `CONTACT_FROM_EMAIL`   | No       | Verified sender. Defaults to Resend's sandbox address.      |
| `NEXT_PUBLIC_SITE_URL` | Yes      | Canonical origin for metadata, sitemap and the CORS check.  |

Without `RESEND_API_KEY` the contact endpoint returns a **503 with an honest
message** telling the visitor to email directly — it never pretends to have
sent something it did not. `.env.local` is gitignored; `.env.example` is not.

---

## Before you go live

Four things need a human decision. All are marked in the code.

1. **Project screenshots** — every project currently renders a branded
   "screenshot coming soon" placeholder. See `public/projects/README.md`, then
   set `image` in `src/data/projects.ts`.
2. **Testimonials** — `src/data/testimonials.ts` is deliberately empty, and the
   section hides itself until it isn't. Add real quotes with permission.
3. **Project results** — `result` is commented out on every project in
   `src/data/projects.ts`. Fill in only measured outcomes; the detail page omits
   the section while it's undefined.
4. **Legal pages** — `/privacy` and `/terms` are working drafts and show an
   amber review banner. Have them reviewed, fill in your registered entity
   details, then delete the `<ReviewNotice>` from each page.

Also check `src/data/site.ts`: the social URLs are best guesses and the hero
capability strip is deliberately free of unverified metrics.

---

## Architecture

```
src/
├── app/                      routes, metadata, SEO file conventions
│   ├── api/contact/route.ts  POST handler — validate, rate limit, send
│   ├── sitemap.ts robots.ts manifest.ts opengraph-image.tsx
│   └── …
├── components/
│   ├── layout/               navbar, footer, contact dock
│   ├── home/                 one file per homepage section
│   ├── forms/                contact form
│   ├── shared/               cards, logo, JSON-LD, reveal
│   └── ui/                   button, field, accordion, container
├── data/                     typed content — site, services, projects, faqs
├── lib/                      utils, zod schemas, rate limit, email, JSON-LD
└── types/                    shared interfaces
```

**Content lives in `src/data`, not in components.** Editing a service, project
or FAQ means editing one typed object; the UI, sitemap and structured data all
follow automatically.

Everything is a Server Component except the five places that genuinely need
interactivity: the navbar, the contact dock, the contact form, the testimonial
carousel and the scroll reveal.

---

## Contact form

```
form → zod (client) → POST /api/contact
                        ├── same-origin check        403
                        ├── rate limit 5/hour/IP     429
                        ├── 16KB body ceiling        413
                        ├── zod (server)             422 + field errors
                        ├── honeypot                 200, silently dropped
                        └── Resend  →  200 / 503 / 502
```

The honeypot deliberately **passes** schema validation so a rejection never
tells a bot which field caught it. The rate limiter is per-instance and in
memory — fine for a single deployment; swap the `Map` in `src/lib/rate-limit.ts`
for Redis behind the same `checkRateLimit()` signature if you ever need it
shared across regions.

`src/lib/email.ts` is marked `server-only`, so importing it from a client
component fails the build rather than leaking the API key.

---

## SEO

- `metadataBase` + per-page `generateMetadata()` with canonical URLs
- Open Graph and Twitter cards generated at `/opengraph-image` from the real logo
- `sitemap.ts` and `robots.ts` derive their routes from the data files
- JSON-LD: `Organization` + `ProfessionalService`, `WebSite`, `Service`,
  `CreativeWork`, `FAQPage`, `BreadcrumbList`

---

## Brand assets

`public/brand/` holds the supplied logo, trimmed and knocked out to transparent,
plus an `-on-dark` variant of each where the navy ink is lifted to white for use
on dark sections. Letterforms, proportions and the blue accent are untouched.

| File                              | Use                          |
| --------------------------------- | ---------------------------- |
| `logo-wordmark.png`               | Full wordmark with tagline   |
| `logo-wordmark-compact.png`       | Wordmark only — navbar, OG   |
| `logo-mark.png`                   | WD monogram                  |
| `*-on-dark.png`                   | Same, for navy backgrounds   |

---

## Design system

Tokens live in `src/app/globals.css` under `:root` and are exposed to Tailwind
through `@theme inline`. Use `bg-brand`, `text-muted`, `border-border` rather
than raw hex.

| Token           | Value     |
| --------------- | --------- |
| `--brand`       | `#006bff` |
| `--navy`        | `#071426` |
| `--surface`     | `#f5f9ff` |
| `--foreground`  | `#172033` |
| `--muted`       | `#667085` |
| `--border`      | `#dce7f5` |

Fonts: Plus Jakarta Sans (UI) and Caveat (handwritten accents), both via
`next/font`.

---

## Accessibility

Semantic landmarks, a skip link, visible focus rings on everything, labelled
form fields with `aria-describedby` error wiring, a polite live region for the
submission outcome, and a FAQ built on native `<details>` so it works with
JavaScript disabled. Scroll reveals no-op under `prefers-reduced-motion` and
are pinned open by a `<noscript>` rule.

---

## Scripts

```bash
npm run dev      # dev server (Turbopack)
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npx tsc --noEmit # typecheck
```
