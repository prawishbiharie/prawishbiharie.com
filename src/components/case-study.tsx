import type { ReactNode } from "react"
import { ArrowUpRight, ChevronLeft } from "lucide-react"
import { Link } from "react-router"

import AppShell from "@/components/app-shell"
import { Chip, Section } from "@/components/page"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type CaseStudyProps = {
  title: string
  banner: { src: string; alt: string }
  intro: ReactNode
  // An optional button under the intro, e.g. the source repository.
  action?: { href: string; label: string }
  // Label/value rows under "How it's built".
  stack: [string, string][]
  sections?: { title: string; body: ReactNode }[]
  chips: string[]
}

// The layout shared by the personal-project pages under /works.
const CaseStudy = ({
  title,
  banner,
  intro,
  action,
  stack,
  sections = [],
  chips,
}: CaseStudyProps) => (
  <AppShell>
    <Link
      to="/works"
      className="-mt-5 mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ChevronLeft className="size-4" />
      All works
    </Link>

    <Section title={title} as="h1" className="mt-0">
      <img
        src={banner.src}
        alt={banner.alt}
        width={1280}
        height={320}
        className="mb-5 w-full rounded-xl ring-1 ring-border"
      />
      <p className="leading-relaxed text-pretty">{intro}</p>
      {action && (
        <div className="mt-5">
          <a
            href={action.href}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "highlight", size: "pill" }))}
          >
            {action.label}
            <ArrowUpRight className="transition-transform duration-500 ease-spring group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      )}
    </Section>

    {sections.map(({ title: heading, body }) => (
      <Section key={heading} title={heading}>
        {body}
      </Section>
    ))}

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

    <Section title="Stack at a glance">
      <ul className="flex flex-wrap gap-2">
        {chips.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </ul>
    </Section>
  </AppShell>
)

export default CaseStudy
