import { ArrowUpRight } from "lucide-react"

import { profiles } from "@/content/links"

// The "On the web" profiles as cards. The icon tile echoes the navbar logo mark:
// it tips over and lights up when its card is hovered.
const WebLinks = () => (
  <ul className="grid gap-3 sm:grid-cols-2">
    {profiles.map(({ href, label, handle, icon: Icon }) => (
      <li key={href}>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex h-full flex-col justify-between gap-8 rounded-3xl bg-card p-6 ring-1 ring-border transition-all duration-500 ease-smooth outline-none hover:-translate-y-1 hover:shadow-[0_12px_32px_-16px_rgb(0_0_0/0.35)] hover:ring-foreground/15 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
        >
          <div className="flex items-start justify-between">
            <span
              aria-hidden
              className="grid size-10 place-items-center rounded-xl bg-foreground text-background transition-all duration-500 ease-spring group-hover:scale-110 group-hover:-rotate-12 group-hover:bg-highlight group-hover:text-highlight-foreground motion-reduce:transition-none"
            >
              <Icon className="size-5" />
            </span>
            <ArrowUpRight
              aria-hidden
              className="size-5 text-muted-foreground transition-all duration-500 ease-spring group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
            />
          </div>
          <div>
            <p className="font-medium">{label}</p>
            <p className="text-sm text-muted-foreground">{handle}</p>
            <span className="sr-only">(opens in a new tab)</span>
          </div>
        </a>
      </li>
    ))}
  </ul>
)

export default WebLinks
