# Project screenshots

Drop real screenshots here and reference them from `src/data/projects.ts`.

Until a project has an `image`, the UI renders a clearly-marked branded
placeholder — never a fabricated interface.

## What to add

| Project             | Expected file                        |
| ------------------- | ------------------------------------ |
| The Tidy Turtle     | `the-tidy-turtle.webp`               |
| EU Placement        | `eu-placement.webp`                  |
| CRM Application     | `crm-application.webp`               |
| Blockchain Platform | `blockchain-platform.webp`           |
| Gaming Platform     | `gaming-platform.webp`               |

## Specs

- **Format:** WebP (fall back to PNG/JPEG if you must)
- **Size:** 1600 × 1000 px, 16:10 — cards crop to 16:11, detail pages to 16:8
- **Weight:** keep each under ~200 KB
- **Content:** the real product. Blur or swap out genuine customer data first.

## Then

```ts
// src/data/projects.ts
image: "/projects/the-tidy-turtle.webp",
imageAlt: "The Tidy Turtle website shown on a laptop and a phone",
```

Also fill in `result` for any project where you have a measured outcome, and
`url` where the project is publicly live. Both are optional — the detail page
omits the section rather than inventing one.
