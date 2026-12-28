import { profile } from "@/data/portfolio";

import { GithubIcon, LinkedinIcon } from "./icons";

/** GitHub and LinkedIn icon links. Renders nothing until the links are set in the data file. */
export function SocialLinks() {
  const links = [
    { label: "GitHub", href: profile.github, Icon: GithubIcon },
    { label: "LinkedIn", href: profile.linkedin, Icon: LinkedinIcon },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul className="flex items-center gap-2">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href ?? undefined}
            target="_blank"
            rel="noreferrer"
            aria-label={`${profile.name} on ${label}`}
            className="flex size-10 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
