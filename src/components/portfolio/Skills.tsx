import { skills } from "@/data/portfolio";

import { Reveal, Section, TagList } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="Skills" title="What I work with">
      <div className="divide-y divide-border border-y border-border">
        {skills.map((group) => (
          <Reveal
            key={group.group}
            className="grid gap-3 py-5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-6"
          >
            <h3 className="pt-1 text-sm font-semibold text-foreground">{group.group}</h3>
            <TagList items={group.items} label={`${group.group} skills`} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
