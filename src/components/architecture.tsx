import { ArrowLeftRight, ArrowUpDown, Box, Database, Globe } from "lucide-react"
import type { ComponentType, ReactNode } from "react"

const Node = ({
  icon: Icon,
  title,
  children,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  children: ReactNode
}) => (
  <div className="flex-1 rounded-2xl bg-card p-4 text-center ring-1 ring-border">
    <Icon className="mx-auto size-6" />
    <p className="mt-2 font-semibold">{title}</p>
    <p className="mt-0.5 text-sm text-muted-foreground">{children}</p>
  </div>
)

const Link = ({ children }: { children: ReactNode }) => (
  <div className="flex flex-col items-center gap-1 px-1 py-2 text-xs text-muted-foreground sm:max-w-28 sm:justify-center sm:py-0">
    <ArrowUpDown aria-hidden className="size-4 sm:hidden" />
    <ArrowLeftRight aria-hidden className="hidden size-4 sm:block" />
    <span className="text-center">{children}</span>
  </div>
)

// PTM's runtime: a browser, one container, one PostgreSQL database.
const Architecture = () => (
  <figure>
    <div className="flex flex-col items-stretch sm:flex-row sm:items-stretch">
      <Node icon={Globe} title="Browser">
        React UI, live updates
      </Node>
      <Link>HTTPS and Server-Sent Events</Link>
      <Node icon={Box} title="Next.js container">
        One instance, built from a Dockerfile
      </Node>
      <Link>SQL and LISTEN / NOTIFY</Link>
      <Node icon={Database} title="PostgreSQL">
        Separate service
      </Node>
    </div>
    <figcaption className="mt-3 text-center text-sm text-muted-foreground">
      Changes are written to PostgreSQL, which notifies the app; the app streams
      them to every open browser.
    </figcaption>
  </figure>
)

export default Architecture
