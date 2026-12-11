import { ArrowUpRight, ChevronLeft } from "lucide-react"
import { Link } from "react-router"

import AppShell from "@/components/app-shell"
import Architecture from "@/components/architecture"
import { Chip, Section } from "@/components/page"
import { buttonVariants } from "@/components/ui/button"
import { usePageMeta } from "@/lib/use-page-meta"
import { cn } from "@/lib/utils"

const repo = "https://github.com/prawishbiharie/ptm"

const stack: [string, string][] = [
  ["Framework", "Next.js (App Router), React, TypeScript"],
  ["UI", "Tailwind CSS, Base UI, Tiptap, dnd-kit"],
  ["Data", "PostgreSQL, Drizzle ORM, SQL migrations"],
  ["Auth", "Better Auth (email and password)"],
  ["Real-time", "PostgreSQL LISTEN/NOTIFY streamed over Server-Sent Events"],
  ["Hosting", "One container (Dockerfile), deployed on Coolify or any Docker host"],
]

const Ptm = () => {
  usePageMeta(
    "PTM case study",
    "PTM is a Project & Task Management app for teams, built with Next.js and PostgreSQL with real-time updates, and shipped as a single container."
  )

  return (
    <AppShell>
      <Link
        to="/works"
        className="-mt-5 mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        All works
      </Link>

      <Section title="PTM" as="h1" className="mt-0">
        <img
          src="/work/ptm-banner.svg"
          alt="PTM: Project and Task Management for teams"
          width={1280}
          height={320}
          className="mb-5 w-full rounded-xl ring-1 ring-border"
        />
        <p className="leading-relaxed text-pretty">
          PTM is Project &amp; Task Management for teams. It aims for the power
          of a structured project tracker with the simplicity of a personal
          to-do list, and it works as well for one person as for a team. I built
          it as my own tool for running all my projects and tasks.
        </p>
        <div className="mt-5">
          <a
            href={repo}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "highlight", size: "pill" }))}
          >
            View on GitHub
            <ArrowUpRight className="transition-transform duration-500 ease-spring group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </Section>

      <Section title="What it does">
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
          <li>
            Workspaces as the top-level unit (solo use is a workspace of one),
            with Owner, Admin and Member roles.
          </li>
          <li>
            Projects with sections and readable task keys such as{" "}
            <code className="rounded bg-foreground/6 px-1.5 py-0.5 text-[0.875em]">
              WEB-12
            </code>
            , plus tasks with rich text, priorities, assignees, labels,
            subtasks, comments and a full activity history.
          </li>
          <li>
            List, board and My Tasks views, a quick-add that understands
            projects, people, labels and plain dates, and a command palette.
          </li>
          <li>
            Invitations, in-app notifications and optional email through SMTP
            that a workspace admin configures.
          </li>
          <li>
            Responsive layouts with touch gestures, light and dark themes, data
            export, backup and restore scripts.
          </li>
        </ul>
      </Section>

      <Section title="How it’s built">
        <dl className="space-y-2">
          {stack.map(([layer, value]) => (
            <div key={layer} className="sm:flex sm:gap-4">
              <dt className="w-24 shrink-0 font-semibold">{layer}</dt>
              <dd className="text-muted-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Architecture">
        <Architecture />
      </Section>

      <Section title="Deployment">
        <p className="leading-relaxed text-pretty">
          PTM is delivered as one container built from a Dockerfile, with
          PostgreSQL as a separate service, so it deploys the same way on
          Coolify or any Docker host. Configuration comes from environment
          variables, and a health endpoint, JSON error logs and database backup
          and restore scripts cover day-two operations.
        </p>
        <p className="mt-3 leading-relaxed text-pretty">
          Real-time updates use PostgreSQL <code>LISTEN</code>/<code>NOTIFY</code>{" "}
          streamed to browsers over Server-Sent Events, which keeps the system
          to two moving parts. The trade-off is deliberate and documented: each
          process holds one <code>LISTEN</code> connection and rate limits live
          in memory, so it runs as a single instance and needs a direct database
          connection rather than a pooler.
        </p>
      </Section>

      <Section title="Stack at a glance">
        <ul className="flex flex-wrap gap-2">
          {[
            "Next.js",
            "TypeScript",
            "PostgreSQL",
            "Drizzle",
            "Docker",
            "Coolify",
            "SSE",
          ].map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </Section>
    </AppShell>
  )
}

export default Ptm
