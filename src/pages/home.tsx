import { ArrowUpRight, ChevronRight, Download } from "lucide-react"
import { Link } from "react-router"

import AppShell from "@/components/app-shell"
import { Section } from "@/components/page"
import ProjectCard from "@/components/project-card"
import { buttonVariants } from "@/components/ui/button"
import { cvUrl, focus } from "@/content/cv"
import { email } from "@/content/links"
import { cloudHosting } from "@/content/projects"
import { usePageMeta } from "@/lib/use-page-meta"
import { cn } from "@/lib/utils"

// Set this to a path in public/ (e.g. "/me.jpg") to show a photo next to the name. With none, nothing is shown.
const photo: string | undefined = undefined

const Home = () => {
  usePageMeta(
    null,
    "Prawish Biharie is a platform engineer in Suriname focused on GitOps, CI/CD, Kubernetes and the hosting and deployment of applications."
  )

  return (
    <AppShell>
      <div className="sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div>
          <h1 className="font-heading text-4xl font-bold tracking-[-0.02em] sm:text-5xl">
            Prawish Biharie
          </h1>
          <p className="mt-2 text-lg text-pretty text-muted-foreground">
            Platform engineer: GitOps, CI/CD and Kubernetes. I get applications
            from commit to production and keep them running.
          </p>
        </div>
        {photo && (
          <img
            src={photo}
            alt="Prawish Biharie"
            className="mt-6 size-24 shrink-0 rounded-full object-cover ring-2 ring-border sm:mt-0 sm:size-28"
          />
        )}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          to="/works"
          className={cn(
            buttonVariants({ variant: "highlight", size: "pill" }),
            "max-sm:w-full"
          )}
        >
          See my work
          <ChevronRight className="transition-transform duration-500 ease-spring group-hover/button:translate-x-0.5" />
        </Link>
        <a
          href={`mailto:${email}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "pill" }),
            "max-sm:w-full"
          )}
        >
          Email me
          <ArrowUpRight className="transition-transform duration-500 ease-spring group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
        </a>
        {cvUrl && (
          <a
            href={cvUrl}
            download
            className={cn(
              buttonVariants({ variant: "ghost", size: "pill" }),
              "max-sm:w-full"
            )}
          >
            <Download />
            Download CV
          </a>
        )}
      </div>

      <Section title="About" className="mt-14">
        <p className="leading-relaxed text-pretty sm:text-justify sm:indent-4 sm:hyphens-auto">
          I help applications reach production and stay there. My focus is
          GitOps, CI/CD and Kubernetes: declarative infrastructure, automated
          pipelines and repeatable deployments. Day to day I host and deploy
          enterprise applications for clients in energy, utilities and
          government in Suriname, and I run the networks, reverse proxies and
          identity they sit behind.
        </p>
        <p className="mt-3 leading-relaxed text-pretty sm:text-justify sm:indent-4 sm:hyphens-auto">
          I also build web applications myself, in TypeScript, React and
          PostgreSQL, so I know both sides of a deploy: what the developer ships
          and what the platform needs in order to run it.
        </p>
        <p className="mt-4">
          <Link
            to="/experience"
            className="inline-flex items-center gap-1 text-sm font-medium underline decoration-foreground/25 decoration-2 underline-offset-4 transition-colors hover:decoration-highlight"
          >
            Experience, skills and education
            <ChevronRight className="size-4" />
          </Link>
        </p>
      </Section>

      <Section title="What I focus on">
        <ul className="grid gap-3 sm:grid-cols-2">
          {focus.map(({ title, description }) => (
            <li
              key={title}
              className="rounded-2xl bg-card p-5 ring-1 ring-border"
            >
              <h3 className="font-heading text-lg font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-1 text-sm/relaxed text-muted-foreground">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Featured project">
        <ProjectCard item={cloudHosting} />
      </Section>
    </AppShell>
  )
}

export default Home
