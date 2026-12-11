import { ArrowUpRight, ChevronRight } from "lucide-react"
import { Link } from "react-router"

import { Screenshot } from "@/components/page"
import type { Item } from "@/content/projects"
import { cn } from "@/lib/utils"

const cardClass =
  "group flex h-full flex-col rounded-3xl bg-card p-6 ring-1 ring-border"
const linkClass =
  "transition-all duration-500 ease-smooth outline-none hover:-translate-y-1 hover:shadow-[0_12px_32px_-16px_rgb(0_0_0/0.35)] hover:ring-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"

const CardBody = ({ item, linked }: { item: Item; linked: boolean }) => (
  <>
    {item.image && (
      <div
        className={cn(
          "mb-4",
          item.featured && "sm:mb-0 sm:w-5/12 sm:shrink-0 sm:self-center"
        )}
      >
        <Screenshot src={item.image} alt={item.title} />
      </div>
    )}
    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-3">
        <p className="font-heading text-xl font-semibold tracking-tight">
          {item.title}
        </p>
        {linked &&
          (item.href?.startsWith("/") ? (
            <ChevronRight
              aria-hidden
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-500 ease-spring group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none"
            />
          ) : (
            <ArrowUpRight
              aria-hidden
              className="mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-500 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
            />
          ))}
      </div>
      <p className="mt-0.5 text-sm text-muted-foreground">{item.context}</p>
      <p className="mt-3 text-[0.9375rem]/relaxed text-pretty">
        {item.description}
      </p>
    </div>
  </>
)

const ProjectCard = ({ item }: { item: Item }) => {
  const layout = cn(cardClass, item.featured && "sm:flex-row sm:gap-6")

  if (!item.href) {
    return (
      <div className={layout}>
        <CardBody item={item} linked={false} />
      </div>
    )
  }
  if (item.href.startsWith("/")) {
    return (
      <Link to={item.href} className={cn(layout, linkClass)}>
        <CardBody item={item} linked />
      </Link>
    )
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      className={cn(layout, linkClass)}
    >
      <CardBody item={item} linked />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}

// A two-column grid; featured items span both columns, and so does a lone last regular item.
export const ProjectGrid = ({ items }: { items: Item[] }) => {
  const regular = items.filter((item) => !item.featured)
  const lone = regular.length % 2 === 1 ? regular[regular.length - 1] : null

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={item.title}
          className={cn((item.featured || item === lone) && "sm:col-span-2")}
        >
          <ProjectCard item={item} />
        </li>
      ))}
    </ul>
  )
}

export default ProjectCard
