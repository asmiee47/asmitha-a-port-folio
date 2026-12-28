import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";

import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, Section } from "./Section";

const rowLinkClass =
  "inline-flex min-w-0 items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-brand sm:text-base";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="contact" label="Contact" title="Get in touch">
      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
          I'm open to conversations about .NET backend and full stack roles. Email is the quickest
          way to reach me.
        </p>

        <ul className="mt-8 max-w-2xl divide-y divide-border rounded-lg border border-border bg-card">
          <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 py-4">
            <a href={`mailto:${profile.email}`} className={rowLinkClass}>
              <Mail className="size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate">{profile.email}</span>
            </a>
            <Button variant="outline" size="sm" onClick={copyEmail} aria-label="Copy email address">
              {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copied ? "Copied" : "Copy"}
            </Button>
            <span role="status" className="sr-only">
              {copied ? "Email address copied" : ""}
            </span>
          </li>
          {profile.linkedin && (
            <li className="px-5 py-4">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={rowLinkClass}>
                <LinkedinIcon className="size-5 shrink-0 text-muted-foreground" />
                LinkedIn
              </a>
            </li>
          )}
          {profile.github && (
            <li className="px-5 py-4">
              <a href={profile.github} target="_blank" rel="noreferrer" className={rowLinkClass}>
                <GithubIcon className="size-5 shrink-0 text-muted-foreground" />
                GitHub
              </a>
            </li>
          )}
        </ul>
      </Reveal>
    </Section>
  );
}
