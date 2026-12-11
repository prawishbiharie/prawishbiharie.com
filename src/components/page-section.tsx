import type { ReactNode } from 'react'

interface PageSectionProps {
  title: string
  as?: "h1" | "h2"
  children: ReactNode
}

const PageSection = ({ title, as: Heading = "h2", children }: PageSectionProps) => {
  return (
    <section className="mt-12 first:mt-0">
      <Heading className="mb-4 font-heading text-xl font-semibold tracking-tight underline decoration-foreground/25 decoration-[3px] underline-offset-[6px]">
        {title}
      </Heading>
      {children}
    </section>
  )
}

export default PageSection