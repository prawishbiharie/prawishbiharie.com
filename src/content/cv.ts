// Single source of truth for the CV content shown on the site.

// Path of the CV PDF in public/ (e.g. "/Prawish-Biharie-CV.pdf"). While empty, the "Download CV" button stays hidden.
export const cvUrl = ""

export type Experience = {
  role: string
  company: string
  note?: string
  period: string
  highlights: string[]
}

// TODO: swap the general lines below for specifics (tools, scale, outcomes) as they apply.
export const experience: Experience[] = [
  {
    role: "Enterprise Systems Engineer",
    company: "GISsat",
    note: "Esri distributor, Suriname",
    period: "Feb 2026 – present",
    highlights: [
      "Deploy, host and operate enterprise applications for clients in energy, utilities and government.",
      "Own the platform underneath: a segmented FortiGate network, reverse proxies in Docker and identity synced to Entra ID.",
      "Moving delivery toward GitOps, CI/CD and Kubernetes, so deployments are declarative and repeatable.",
    ],
  },
  {
    role: "Junior Solutions Engineer",
    company: "GISsat",
    note: "Esri distributor, Suriname",
    period: "Sept 2024 – Feb 2026",
    highlights: [
      "Installed, configured and supported ArcGIS Enterprise deployments for clients.",
      "Administered networks and advised clients directly.",
    ],
  },
  {
    role: "Web Administrator",
    company: "Lybra Training, Coaching & Consulting",
    period: "Jun 2024 – Sept 2024",
    highlights: [],
  },
  {
    role: "Application Developer",
    company: "Natuurtechnisch Instituut (MBO)",
    note: "internship",
    period: "May 2021 – Aug 2021",
    highlights: [],
  },
]

export type Focus = { title: string; description: string }

export const focus: Focus[] = [
  {
    title: "GitOps",
    description:
      "Git as the source of truth for infrastructure and application config: every change reviewed, versioned and reconciled automatically.",
  },
  {
    title: "CI/CD",
    description:
      "Pipelines that build, test and ship on every merge, with fast feedback and an easy way back when a release goes wrong.",
  },
  {
    title: "Kubernetes",
    description:
      "Running containerised workloads on clusters: ingress, configuration and secrets, scaling and observability.",
  },
  {
    title: "Hosting & deployment",
    description:
      "Getting applications onto real infrastructure, behind the right networks, proxies and identity, and keeping them running.",
  },
]

// TODO: add the specific tools you use (e.g. your GitOps controller, pipeline runner, ingress) to "Platform & delivery".
export const skills: [string, string[]][] = [
  [
    "Platform & delivery",
    ["Kubernetes", "GitOps", "CI/CD", "Docker", "Coolify", "Linux"],
  ],
  [
    "Cloud & network",
    ["Azure", "AWS", "FortiGate", "Nginx Proxy Manager", "Entra ID"],
  ],
  [
    "Frontend",
    ["TypeScript", "JavaScript", "React", "Next.js", "Vite", "Tailwind CSS"],
  ],
  [
    "Backend & data",
    ["Node.js", "PHP", "Python", "PostgreSQL", "MariaDB", "MySQL", "REST APIs", "GraphQL"],
  ],
  [
    "Also",
    ["Git", "Bun", "ESLint", "Prettier", "ArcGIS Enterprise", "IoT & embedded systems"],
  ],
]

export type Education = { degree: string; school: string; focus: string }

export const education: Education[] = [
  {
    degree: "Electrical Engineering",
    school: "Natuurtechnisch Instituut (MBO)",
    focus: "Low Voltage, IoT and Embedded Systems",
  },
]

export const languages = ["Dutch", "English"]
