import { ExternalLink } from "lucide-react";

import { projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { GithubIcon } from "./icons";
import { Reveal, Section, TagList } from "./Section";

const labelClass = "font-mono text-xs uppercase tracking-wider text-primary";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-[border-color,box-shadow,transform] duration-200 hover:border-primary/50 hover:shadow-md motion-safe:hover:-translate-y-0.5 sm:p-7">
      <header>
        <h3 className="text-lg font-semibold text-foreground">{project.name}</h3>
        {project.tagline && <p className="text-sm text-muted-foreground">{project.tagline}</p>}
      </header>

      <dl className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
        <div>
          <dt className={labelClass}>Problem</dt>
          <dd className="mt-1">{project.problem}</dd>
        </div>
        <div>
          <dt className={labelClass}>My contribution</dt>
          <dd className="mt-1">
            <ul className="list-disc space-y-1.5 pl-5 marker:text-border">
              {project.contribution.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </dd>
        </div>
        {project.outcome && (
          <div>
            <dt className={labelClass}>Outcome</dt>
            <dd className="mt-1 text-foreground">{project.outcome}</dd>
          </div>
        )}
      </dl>

      <div className="mt-auto pt-6">
        <TagList items={project.tech} label={`Technologies used in ${project.name}`} />
        {(project.github || project.live) && (
          <div className="mt-5 flex flex-wrap gap-4 text-sm font-medium">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <GithubIcon className="size-4" />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                <ExternalLink className="size-4" aria-hidden="true" />
                Live site
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" label="Projects" title="What I've built">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.name} className={cn(index === 0 && "md:col-span-2")}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
