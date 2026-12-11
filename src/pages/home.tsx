import { ChevronRight } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { experience, languages, skills } from "@/content/cv"
import { cn } from "@/lib/utils"
import AppShell from "@/components/app-shell"
import PageSection from "@/components/page-section"
import TextRow from "@/components/text-row"

import { education } from "@/content/resume"

// Shows the photo once there is one (e.g. src="/me.jpg" from public/); until then, a placeholder.
const Avatar = ({ src }: { src?: string }) =>
  src ? (
    <img
      src={src}
      alt="Prawish Biharie"
      className="size-24 rounded-full object-cover ring-2 ring-border sm:size-28"
    />
  ) : (
    <div
      role="img"
      aria-label="Photo of Prawish Biharie, coming soon"
      className="grid size-24 place-items-center rounded-full bg-[repeating-linear-gradient(135deg,transparent_0_9px,var(--border)_9px_10px)] text-xs text-muted-foreground ring-2 ring-border sm:size-28"
    >
      Photo
    </div>
  )

const Home = () => (
  <AppShell>
    <p className="mb-8 rounded-lg bg-foreground/5 p-3 text-center">
      Hello, I’m a full stack software engineer based in Suriname!
    </p>

    <div className="sm:flex sm:items-center sm:justify-between sm:gap-6">
      <div>
        <h1 className="font-heading text-4xl font-bold tracking-[-0.02em]">
          Prawish Biharie
        </h1>
        <p className="mt-1 text-muted-foreground">
          Digital Enthousiast · Full Stack Software Engineer
        </p>
      </div>
      <div className="mt-6 flex justify-center sm:mt-0 sm:shrink-0">
        <Avatar />
      </div>
    </div>

    <PageSection title="About">
      <p className="text-justify indent-4 leading-relaxed hyphens-auto">
        Engineer moving back into full stack software development, bringing an
        Electrical Engineering foundation and two years of hands-on enterprise
        systems work. I build with TypeScript and React, work comfortably with
        PostgreSQL and MariaDB, and understand the infrastructure my code runs
        on: networks, firewalls, virtualization and identity. I want to build
        reliable web applications end to end, from the database to the
        interface.
      </p>
      <div className="mt-6 text-center">
        <a
          href="/works"
          className={cn(buttonVariants({ variant: "highlight", size: "pill" }))}
        >
          My portfolio
          <ChevronRight className="transition-transform duration-500 ease-spring group-hover/button:translate-x-0.5" />
        </a>
      </div>
    </PageSection>

    <PageSection title="Experience">
      <ul className="space-y-1.5">
        {/* Oldest first, like a timeline. */}
        {[...experience].reverse().map(({ role, company, note, period }) => {
          return (
            <TextRow
              key={period}
              label={period}
            >
              {role} at {company}
              {note && ` (${note})`}
            </TextRow>
          )
        })}
      </ul>
    </PageSection>

    <PageSection title="Skills">
      <ul className="space-y-1.5">
        {skills.map(([area, items]) => (
          <TextRow key={area} label={area}>
            {items.join(", ")}
          </TextRow>
        ))}
        <TextRow label="Languages">{languages.join(", ")}</TextRow>
      </ul>
    </PageSection>

    <PageSection title="Education & Certifications">
      <ul>
        {education.map((item, key) => {
          return (
            <TextRow key={key} label={item.degree}>
              {item.school}
            </TextRow>
          )
        })}
      </ul>
    </PageSection>
  </AppShell>
)

export default Home
