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
  ["Data", "PostgreSQL with row-level security, Drizzle ORM, SQL migrations"],
  ["Auth", "Better Auth: email and password, optional two-factor authentication"],
  ["Email", "Nodemailer through one installation-wide SMTP server"],
  ["Real-time", "PostgreSQL LISTEN/NOTIFY streamed over Server-Sent Events"],
  ["Hosting", "One container (Dockerfile), runs on any Docker host"],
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
          it as my own tool for running all my projects and tasks. It is
          pre-release: the core product is built and running.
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

      <Section title="Screenshots">
        <figure>
          <img
            src="/work/ptm-board.webp"
            alt="PTM board view of a website relaunch project, with tasks in To do, In progress and Done columns"
            width={1600}
            height={1000}
            loading="lazy"
            className="w-full rounded-xl ring-1 ring-border"
          />
          <figcaption className="mt-2 text-sm text-muted-foreground">
            The board view, with labels, phases, priorities and due dates on
            every card.
          </figcaption>
        </figure>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <figure>
            <img
              src="/work/ptm-calendar.webp"
              alt="PTM calendar view showing a month of tasks by due date"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full rounded-xl ring-1 ring-border"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              The calendar, where tasks can be dragged to a new date.
            </figcaption>
          </figure>
          <figure>
            <img
              src="/work/ptm-task.webp"
              alt="PTM task panel with a description, labels, a comment and fields for status, assignee, date and priority"
              width={1600}
              height={1000}
              loading="lazy"
              className="w-full rounded-xl ring-1 ring-border"
            />
            <figcaption className="mt-2 text-sm text-muted-foreground">
              A task, with rich text, comments and its full set of fields.
            </figcaption>
          </figure>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          All screenshots use sample data.
        </p>
      </Section>

      <Section title="What it does">
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
          <li>
            Workspaces as the top-level unit (solo use is a workspace of one),
            with Owner, Admin and Member roles, invitations by link or email and
            ownership transfer.
          </li>
          <li>
            Projects with sections, phases (stages with optional dates and
            progress), readable task keys such as{" "}
            <code className="rounded bg-foreground/6 px-1.5 py-0.5 text-[0.875em]">
              WEB-12
            </code>
            , project templates, archive and restore.
          </li>
          <li>
            Tasks with rich text, priorities, assignees, labels, due dates,
            repeating schedules, subtasks, comments with @mentions and a full
            activity history.
          </li>
          <li>
            List, board, calendar and My Tasks views, search, private
            reminders, a quick-add that understands projects, people, labels and
            plain dates, and a command palette.
          </li>
          <li>
            In-app notifications and optional email for mentions and
            assignments, sent through the SMTP server the operator configures.
          </li>
          <li>
            Responsive layouts with touch gestures, light and dark themes.
          </li>
          <li>
            For whoever runs it: sign-up control (open, restricted to chosen
            domains, or invitation only), optional two-factor authentication,
            a trash with restore, data export and import, and backup and restore
            scripts.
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
          PostgreSQL as a separate service, so it runs the same way on any
          Docker host. On start the container checks its configuration and
          refuses to run, with a clear message, if a required variable is
          missing or invalid. It then applies the database migrations and starts
          the app.
        </p>
        <p className="mt-3 leading-relaxed text-pretty">
          Day-two operations are covered too: a health endpoint that answers
          503 when the database does not, JSON error logs whose digest matches
          the reference shown on the error page, backup and restore scripts, and
          a daily purge job that erases deleted workspaces and trash after their
          30-day restore window.
        </p>
        <p className="mt-3 leading-relaxed text-pretty">
          Real-time updates use PostgreSQL <code>LISTEN</code>/<code>NOTIFY</code>{" "}
          streamed to browsers over Server-Sent Events, which keeps the system
          to two moving parts. The trade-off is deliberate and documented: each
          process holds one <code>LISTEN</code> connection and rate limits live
          in memory, so it runs as a single instance, needs a direct database
          connection rather than a pooler, and needs a reverse proxy that passes
          the event stream through unbuffered.
        </p>
      </Section>

      <Section title="Security">
        <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
          <li>
            Every query is scoped to a workspace in the code, and PostgreSQL
            row-level security enforces it again underneath. The app connects
            as a restricted role that cannot bypass the policies, and the
            container refuses to start if it is given the owner login.
          </li>
          <li>
            Permissions are checked on the server for each action, and public
            identifiers are random UUIDs, so internal ids never leave the
            server.
          </li>
          <li>
            Passwords are stored as one-way hashes, sign-in attempts are rate
            limited, sessions can be reviewed and ended per device, and
            two-factor secrets are stored encrypted.
          </li>
        </ul>
      </Section>

      <Section title="Stack at a glance">
        <ul className="flex flex-wrap gap-2">
          {[
            "Next.js",
            "TypeScript",
            "PostgreSQL",
            "Drizzle",
            "Row-level security",
            "Better Auth",
            "Docker",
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
