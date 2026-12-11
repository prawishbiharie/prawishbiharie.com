import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

// A block of a page under a short underlined heading. The first one on a page is its h1.
export const Section = ({
  title,
  as: Heading = "h2",
  className,
  children,
}: {
  title: string
  as?: "h1" | "h2"
  className?: string
  children: ReactNode
}) => (
  <section className={cn("mt-12 first:mt-0", className)}>
    <Heading className="mb-4 font-heading text-xl font-semibold tracking-tight underline decoration-foreground/25 decoration-[3px] underline-offset-[6px]">
      {title}
    </Heading>
    {children}
  </section>
)

// A paragraph set like a book: first line indented, edges justified.
export const Prose = ({ children }: { children: ReactNode }) => (
  <p className="text-justify indent-4 leading-relaxed hyphens-auto">
    {children}
  </p>
)

// A bold label followed by text; wrapped lines hang under the text, not the label.
export const Row = ({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) => (
  <li className="pl-[3.4em] -indent-[3.4em]">
    <span className="mr-3 font-semibold">{label}</span>
    {children}
  </li>
)

// Shows the image once there is one; with none, nothing is rendered (no "coming soon" placeholder).
export const Screenshot = ({ src, alt }: { src?: string; alt: string }) =>
  src ? (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="aspect-16/10 w-full rounded-xl object-cover ring-1 ring-border"
    />
  ) : null

// A short label, used for skills and tech stacks.
export const Chip = ({ children }: { children: ReactNode }) => (
  <li className="rounded-full bg-foreground/6 px-3 py-1 text-sm">{children}</li>
)
