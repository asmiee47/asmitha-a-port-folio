import { about } from "@/data/portfolio";

import { Reveal, Section } from "./Section";

export function About() {
  return (
    <Section id="about" label="About" title="Who I am">
      <Reveal className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-14">
        <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="divide-y divide-border rounded-lg border border-border bg-card">
          {about.facts.map((fact) => (
            <div key={fact.label} className="px-5 py-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
