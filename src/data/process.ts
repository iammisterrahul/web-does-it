import {
  ClipboardList,
  PencilRuler,
  Rocket,
  Search,
  TerminalSquare,
} from "lucide-react";
import type { ProcessStep } from "@/types";

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We start with your business, not your feature list — who you serve, what a good outcome looks like and what is getting in the way today.",
    icon: Search,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Scope, architecture, integrations and timeline, written down. You see exactly what is being built, in what order, before any code is written.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Design",
    description:
      "Interface and interaction design, reviewed on real screen sizes. We design the awkward states too — empty, loading, error — not just the happy path.",
    icon: PencilRuler,
  },
  {
    number: "04",
    title: "Develop",
    description:
      "Built in reviewable increments with tests around the critical paths, so you see working software throughout rather than a reveal at the end.",
    icon: TerminalSquare,
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Deployment, analytics, monitoring and handover — followed by the support that keeps it fast, secure and improving.",
    icon: Rocket,
  },
];

/** Short labels used for the compact homepage strip. */
export const processStepsShort = processSteps.map((step) => ({
  ...step,
  short: step.description.split(" ").slice(0, 6).join(" "),
}));
