import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/shared/brand-icons";

const links = [
  { href: siteConfig.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: siteConfig.socials.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.socials.x, label: "X", Icon: XIcon },
  { href: siteConfig.socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: siteConfig.socials.youtube, label: "YouTube", Icon: YouTubeIcon },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.legalName} on ${label}`}
            className="text-navy-200 grid size-9 place-items-center rounded-lg ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Icon className="size-[1.05rem]" />
          </a>
        </li>
      ))}
    </ul>
  );
}
