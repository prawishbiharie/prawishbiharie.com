import AppShell from "@/components/app-shell"
import { Chip, Section } from "@/components/page"
import { education, experience, languages, skills } from "@/content/cv"
import { usePageMeta } from "@/lib/use-page-meta"

const Experience = () => {
  usePageMeta(
    "Experience",
    "Experience, skills and education of Prawish Biharie: enterprise application deployment, hosting, networking, and a focus on GitOps, CI/CD and Kubernetes."
  )

  const detailed = experience.filter(({ highlights }) => highlights.length > 0)
  const earlier = experience.filter(({ highlights }) => highlights.length === 0)

  return (
    <AppShell>
      <Section title="Experience" as="h1">
        <ol className="space-y-6">
          {detailed.map(({ role, company, note, period, highlights }) => (
            <li key={period}>
              <p className="font-semibold">
                {role}
                <span className="font-normal">
                  {" "}
                  at {company}
                  {note && ` (${note})`}
                </span>
              </p>
              <p className="text-sm text-muted-foreground">{period}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.9375rem]/relaxed marker:text-muted-foreground">
                {highlights.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        {earlier.length > 0 && (
          <>
            <h3 className="mt-8 mb-2 text-sm font-semibold">Earlier roles</h3>
            <ul className="space-y-1.5 text-[0.9375rem]/relaxed">
              {earlier.map(({ role, company, note, period }) => (
                <li key={period}>
                  {role} at {company}
                  {note && ` (${note})`}
                  <span className="text-muted-foreground"> · {period}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>

      <Section title="Skills">
        <div className="space-y-4">
          {skills.map(([area, items]) => (
            <div key={area}>
              <h3 className="mb-2 text-sm font-semibold">{area}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education & languages">
        <ul className="space-y-2">
          {education.map(({ degree, school, focus: area }) => (
            <li key={degree}>
              <p className="font-semibold">{degree}</p>
              <p className="text-sm text-muted-foreground">
                {school} · {area}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.9375rem]">
          <span className="font-semibold">Languages:</span>{" "}
          {languages.join(", ")}
        </p>
      </Section>
    </AppShell>
  )
}

export default Experience
