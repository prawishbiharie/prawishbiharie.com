import CaseStudy from "@/components/case-study"
import { usePageMeta } from "@/lib/use-page-meta"

const Site = () => {
  usePageMeta(
    "prawishbiharie.com case study",
    "How this site is built: a small React and Vite app with typed content files, deployed to Coolify as a static build served by Caddy."
  )

  return (
    <CaseStudy
      title="prawishbiharie.com"
      banner={{ src: "/work/site-banner.svg", alt: "prawishbiharie.com" }}
      intro={
        <>
          This site. It is my portfolio, and also a small project I use to
          practise the path I work on: a commit becomes a build, the build
          becomes a deployment, and the deployment serves real traffic.
        </>
      }
      action={{
        href: "https://github.com/prawishbiharie/prawishbiharie.com",
        label: "View on GitHub",
      }}
      sections={[
        {
          title: "What it does",
          body: (
            <ul className="list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
              <li>
                A handful of pages: home, experience, works with a case study
                per personal project, and contact, plus a 404.
              </li>
              <li>
                Light, dark and system themes, and a background that respects
                reduced-motion settings.
              </li>
              <li>
                Per-page titles and descriptions, Open Graph tags, a sitemap and
                a skip-to-content link.
              </li>
              <li>
                The CV, projects and links live in typed data files, so adding a
                role or a project means editing data, not components.
              </li>
            </ul>
          ),
        },
        {
          title: "Deployment",
          body: (
            <>
              <p className="leading-relaxed text-pretty">
                The site is a static build. Coolify builds it with Railpack and
                Caddy serves the files, with a fallback to{" "}
                <code>index.html</code> so client-side routes work on refresh.
              </p>
              <p className="mt-3 leading-relaxed text-pretty">
                The type-check is part of the build, so a commit that does not
                compile fails the deployment instead of reaching the site.
              </p>
            </>
          ),
        },
      ]}
      stack={[
        ["Framework", "React 19 and TypeScript"],
        ["Build", "Vite"],
        ["UI", "Tailwind CSS v4, shadcn/ui-style components, lucide icons"],
        ["Routing", "React Router (client-side)"],
        ["Content", "Typed data files, no CMS or backend"],
        ["Hosting", "Coolify, built with Railpack, served by Caddy"],
      ]}
      chips={["React", "TypeScript", "Vite", "Tailwind CSS", "Coolify", "Caddy"]}
    />
  )
}

export default Site
