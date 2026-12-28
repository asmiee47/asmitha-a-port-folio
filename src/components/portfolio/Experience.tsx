import { experience } from "@/data/portfolio";

import { Reveal, Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've worked">
      <ol className="border-l border-border">
        {experience.map((job) => (
          <li key={`${job.company}-${job.dates}`} className="relative pb-10 pl-6 last:pb-0 sm:pl-8">
            <span
              aria-hidden="true"
              className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-primary ring-4 ring-background"
            />
            <Reveal>
              <p className="font-mono text-xs text-muted-foreground">{job.dates}</p>
              <h3 className="mt-1 text-lg font-semibold text-foreground">{job.role}</h3>
              <p className="text-sm text-muted-foreground">
                {job.company} · {job.location}
              </p>
              <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-muted-foreground">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
