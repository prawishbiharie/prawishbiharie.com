import AppShell from "@/components/app-shell"
import { Section } from "@/components/page"
import { ProjectGrid } from "@/components/project-card"
import { projects, work } from "@/content/projects"
import { usePageMeta } from "@/lib/use-page-meta"

const Works = () => {
  usePageMeta(
    "Works",
    "Professional work and personal projects: enterprise application deployments, network and hosting infrastructure, and web apps like PTM."
  )

  return (
    <AppShell>
      <Section title="Professional work" as="h1">
        <ProjectGrid items={work} />
      </Section>

      <Section title="Personal projects">
        <ProjectGrid items={projects} />
      </Section>
    </AppShell>
  )
}

export default Works
