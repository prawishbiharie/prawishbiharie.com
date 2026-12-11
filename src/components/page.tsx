import type { ReactNode } from "react"

// A block of a page under a short underlined heading. The first one on a page is its h1.
export const Section = ({
  title,
  as: Heading = "h2",
  children,
}: {
  title: string
  as?: "h1" | "h2"
  children: ReactNode
}) => (
  <section className="mt-12 first:mt-0">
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

// Shows the image once there is one; until then, a hatched placeholder at the same size.
export const Screenshot = ({ src, alt }: { src?: string; alt: string }) =>
  src ? (
    <img
      src={src}
      alt={alt}
      className="aspect-16/10 w-full rounded-xl object-cover ring-1 ring-border"
    />
  ) : (
    <div
      role="img"
      aria-label={`${alt}: screenshot coming soon`}
      className="grid aspect-16/10 place-items-center rounded-xl bg-[repeating-linear-gradient(135deg,transparent_0_11px,var(--border)_11px_12px)] ring-1 ring-border"
    >
      <span className="rounded-md bg-background px-2.5 py-1 text-sm text-muted-foreground">
        Screenshot coming soon
      </span>
    </div>
  )
