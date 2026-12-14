export type Item = {
  title: string
  context: string
  description: string
  // Drop an image in public/work/ and set this (e.g. "/work/ptm.webp") to show a screenshot. With none, no image is shown.
  image?: string
  // An internal page (e.g. "/works/ptm") or an external URL. Without one, the card is not a link.
  href?: string
  // Shown full width, with the image beside the text.
  featured?: boolean
}

// Client names stay out of the descriptions on purpose.
export const work: Item[] = [
  {
    title: "ArcGIS Enterprise deployments",
    context: "GISsat · ArcGIS Enterprise, Windows & Linux, networking",
    description:
      "Planning, installing, configuring and supporting multi-component ArcGIS Enterprise deployments for clients in energy, utilities and government.",
  },
  {
    title: "Segmented enterprise network",
    context: "GISsat · FortiGate, Nginx Proxy Manager, Entra ID",
    description:
      "The company’s network on FortiGate, with a DMZ, internal and external reverse proxies (Nginx Proxy Manager in Docker) and Active Directory synced to Entra ID.",
  },
]

export const ptm: Item = {
  title: "PTM",
  context: "Personal · Next.js, TypeScript, Tailwind CSS, PostgreSQL",
  description:
    "Project & Task Management for teams, and just as good for one person: workspaces, projects with phases and templates, list, board and calendar views, quick-add, two-factor sign-in and real-time updates. Ships as a single container.",
  href: "/works/ptm",
  image: "/work/ptm.webp",
}

// The project shown on the Home page and across the full width of Works.
export const cloudHosting: Item = {
  title: "Cloud Hosting",
  context: "Personal · Coolify, NetBird, Docker, Linux",
  description:
    "My own hosting platform: Coolify managing three VPS, with a private control plane behind NetBird ZTNA, a public worker for public apps and a private worker for private apps.",
  href: "/works/cloud-hosting",
  image: "/work/cloud-hosting-card.svg",
  featured: true,
}

export const projects: Item[] = [
  cloudHosting,
  ptm,
  {
    title: "prawishbiharie.com",
    context: "Personal · React, TypeScript, Tailwind CSS, Vite",
    description:
      "This site: a small React app with light and dark themes, built and deployed with Coolify.",
    href: "/works/site",
    image: "/work/site-card.svg",
  },
  {
    title: "typetocode",
    context: "Personal · React, TypeScript, Tailwind CSS, Codemirror",
    description: "A keyboard/typing tester, with a twist of learning code.",
    href: "/works/typetocode",
    image: "/work/typetocode-card.svg",
  },
]
