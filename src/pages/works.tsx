import AppShell from "@/components/app-shell"
import { Screenshot, Section } from "@/components/page"

type Item = {
  title: string
  context: string
  description: string
  // Drop an image in public/work/ and set this (e.g. "/work/cart-widget.png") to replace the placeholder.
  image?: string
}

// From the CV's experience at GISsat.
const work: Item[] = [
  {
    title: "Experience Builder cart widget",
    context: "GISsat · React, jimu-core, jimu-ui",
    description:
      "A custom ArcGIS Experience Builder widget: a portaled side-drawer cart integrated with the map’s tools.",
  },
  {
    title: "Segmented enterprise network",
    context: "GISsat · FortiGate, Nginx Proxy Manager, Entra ID",
    description:
      "The company’s network on FortiGate, with a DMZ, internal and external reverse proxies (Nginx Proxy Manager in Docker) and Active Directory synced to Entra ID.",
  },
]

const projects: Item[] = [
  {
    title: "prawishbiharie.com",
    context: "Personal · React, TypeScript, Tailwind CSS, Vite",
    description:
      "This site: a small React app with its own page components and light and dark themes.",
  },
  {
    title: "typetocode",
    context: "React, TypeScript, Tailwind CSS, Codemirror",
    description:
      "A keyboard/typing tester, with a twist of learning code.",
  },
]

const Grid = ({ items }: { items: Item[] }) => (
  <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
    {items.map(({ title, context, description, image }) => (
      <figure key={title} className="text-center">
        <Screenshot src={image} alt={title} />
        <figcaption className="mt-3">
          <p className="font-heading text-xl font-semibold tracking-tight">
            {title}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">{context}</p>
          <p className="mt-2 text-[0.9375rem]/relaxed text-pretty">
            {description}
          </p>
        </figcaption>
      </figure>
    ))}
  </div>
)

const Works = () => (
  <AppShell>
    <Section title="Works" as="h1">
      <Grid items={work} />
    </Section>

    <Section title="Projects">
      <Grid items={projects} />
    </Section>
  </AppShell>
)

export default Works
