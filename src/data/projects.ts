import type { Project } from "@/types";

/**
 * ---------------------------------------------------------------------------
 * REAL PROJECTS ONLY.
 *
 * Two rules for this file:
 *
 *  1. `image` must point at a genuine screenshot in /public/projects. Until you
 *     add one, leave it as `null` — the UI renders a branded placeholder rather
 *     than a fabricated interface. See public/projects/README.md.
 *
 *  2. `result` must be a measured outcome you can stand behind. Anything marked
 *     TODO(content) below is a prompt for you to fill in, not copy to publish.
 *     The detail page omits the section entirely while it is undefined.
 * ---------------------------------------------------------------------------
 */
export const projects: Project[] = [
  {
    slug: "the-tidy-turtle",
    name: "The Tidy Turtle",
    kind: "Service Website",
    category: "Website",
    summary:
      "A service business website built around a single goal: make it obvious what is offered and effortless to request it.",
    image: "/projects/the-tidy-turtle.webp",
    imageAlt: "The Tidy Turtle cleaning service homepage with a free-quote call to action",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    featured: true,
    challenge:
      "Service businesses live or die on how quickly a visitor can understand the offering and get in touch. The brief was a site that communicates the service clearly on a first visit and routes enquiries straight to the team, on mobile as much as desktop.",
    solution:
      "A focused page structure that leads with the service, supports it with detail, and keeps a contact route visible throughout. The build is responsive from small phones upward, with an enquiry form that validates on both the client and the server.",
    // TODO(content): add a real, measurable outcome, or leave undefined.
    // result: "",
    // TODO(content): add the live URL once it is public.
    // url: "https://...",
  },
  {
    slug: "eu-placement",
    name: "EU Placement",
    kind: "Job Platform",
    category: "Web Application",
    summary:
      "A job and placement platform connecting candidates with opportunities, with distinct experiences for each side of the marketplace.",
    image: "/projects/eu-placement.webp",
    imageAlt: "EU Placement homepage offering full-time jobs in Europe",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Database"],
    featured: true,
    challenge:
      "A placement platform has two audiences with opposing needs. Candidates want to find and apply for relevant roles with as little friction as possible; the organisation needs structured, filterable applications rather than a stream of email attachments.",
    solution:
      "Separate flows built on a shared data model — searchable, filterable listings on the candidate side, and structured application capture with management views on the other. Authentication and roles keep each audience inside its own part of the product.",
    // TODO(content): add a real, measurable outcome, or leave undefined.
    // result: "",
  },
  {
    slug: "crm-application",
    name: "CRM Application",
    kind: "Business Platform",
    category: "CRM / ERP",
    summary:
      "An internal customer relationship platform giving a distributed team one shared view of contacts, pipeline and follow-ups.",
    image: null,
    imageAlt: "CRM application dashboard shown on a laptop",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "REST API"],
    featured: true,
    challenge:
      "Customer information was spread across spreadsheets, inboxes and individual memory. Nobody could answer basic questions — who owns this account, what was last said, what happens next — without asking three people first.",
    solution:
      "A role-aware CRM built around the team's real pipeline stages, with contact and deal records, activity history, and dashboards scoped to each role. Existing data was migrated in so the platform launched with real history rather than an empty database.",
    // TODO(content): add a real, measurable outcome, or leave undefined.
    // result: "",
  },
  {
    slug: "blockchain-platform",
    name: "Blockchain Platform",
    kind: "Web3 Application",
    category: "Web3",
    summary:
      "A Web3 application pairing on-chain interaction with an interface that stays readable for people who are new to wallets.",
    image: null,
    imageAlt: "Blockchain platform interface shown on a laptop",
    stack: ["Next.js", "TypeScript", "Web3", "Smart Contracts"],
    featured: false,
    challenge:
      "Web3 interfaces routinely lose users at the wallet step. The work was to keep the on-chain capability while presenting transaction state, confirmations and errors in language a non-specialist can follow.",
    solution:
      "A front-end that treats wallet connection and transaction lifecycle as first-class UI states — pending, confirmed, failed — with clear recovery paths, layered over contract interaction handled in a typed client.",
    // TODO(content): add a real, measurable outcome, or leave undefined.
  },
  {
    slug: "gaming-platform",
    name: "Gaming Platform",
    kind: "Interactive Product",
    category: "Gaming",
    summary:
      "A gaming product where responsiveness is the feature — real-time interaction, live state and a UI that keeps up with it.",
    image: null,
    imageAlt: "Gaming platform interface shown on a laptop and a phone",
    stack: ["Next.js", "TypeScript", "Node.js", "Real-time"],
    featured: false,
    challenge:
      "Interactive and real-time products have a much lower tolerance for latency than a typical web app. State has to stay consistent between players while the interface continues to feel immediate.",
    solution:
      "A real-time architecture with server-authoritative state and an interface built to render updates without blocking interaction, tuned so the experience holds up on mid-range devices and ordinary connections.",
    // TODO(content): add a real, measurable outcome, or leave undefined.
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
