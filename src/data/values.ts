import {
  HeadphonesIcon,
  LineChart,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";
import type { ValueProp } from "@/types";

export const values: ValueProp[] = [
  {
    title: "Modern Tech Stack",
    description:
      "Next.js, React and TypeScript — chosen because they make software faster to ship and cheaper to change, not because they are fashionable.",
    icon: Zap,
  },
  {
    title: "User-Centric Design",
    description:
      "Interfaces designed around the person using them, tested on real devices, and written in language your customers actually use.",
    icon: Users,
  },
  {
    title: "Scalable Architecture",
    description:
      "Data models and services structured so your tenth feature does not require unpicking the first one.",
    icon: LineChart,
  },
  {
    title: "Secure & Reliable",
    description:
      "Server-side validation, sensible authentication, secrets kept out of the browser and dependencies kept current.",
    icon: ShieldCheck,
  },
  {
    title: "Long-Term Support",
    description:
      "We stay after launch. Monitoring, updates and steady improvement on a retainer you can plan around.",
    icon: HeadphonesIcon,
  },
];
