import { certifications, education } from "@/data/portfolio";

import { Reveal, Section } from "./Section";

export function Education() {
  const hasCertifications = certifications.length > 0;

  return (
    <Section
      id="education"
      label="Education"
      title={hasCertifications ? "Education and certifications" : "Education"}
    >
      <Reveal className="space-y-8">
        <ul className="space-y-4">
          {education.map((item) => (
            <li key={item.degree} className="rounded-lg border border-border bg-card p-6">
              {item.dates && <p className="font-mono text-xs text-muted-foreground">{item.dates}</p>}
              <h3 className="mt-1 text-base font-semibold text-foreground">{item.degree}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.school}</p>
            </li>
          ))}
        </ul>

        {hasCertifications && (
          <div>
            <h3 className="text-sm font-semibold text-foreground">Certifications</h3>
            <ul className="mt-3 divide-y divide-border rounded-lg border border-border bg-card">
              {certifications.map((cert) => (
                <li key={cert.name} className="px-6 py-4 text-sm">
                  <span className="font-medium text-foreground">{cert.name}</span>
                  <span className="text-muted-foreground">
                    {" "}
                    · {cert.issuer}
                    {cert.year ? ` · ${cert.year}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </Section>
  );
}
