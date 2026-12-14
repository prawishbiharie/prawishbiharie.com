<p align="center">
  <img src="public/og.png" alt="Prawish Biharie: platform engineer, GitOps, CI/CD and Kubernetes" width="100%">
</p>

**The personal site of Prawish Biharie.** A platform engineer focused on GitOps, CI/CD and Kubernetes: getting applications from commit to production and keeping them running. It covers what I do, where I've done it, and the projects I build on the side.

> **Status:** live at [prawishbiharie.com](https://prawishbiharie.com), deployed with Coolify.

## What's on it

**Pages**
- **Home** (`/`): a short introduction, what I focus on, and the featured project.
- **Experience** (`/experience`): roles with what I actually did in them, skills grouped by area, education and languages. The old `/about` address redirects here.
- **Works** (`/works`): professional work and personal projects as cards.
- **Case studies** (`/works/cloud-hosting`, `/works/ptm`, `/works/site`, `/works/typetocode`): one page per personal project. Cloud Hosting, my multi-server Coolify platform, is the featured project and has diagrams of the network, the request paths and deployments. PTM, my Project & Task Management app, has an architecture diagram and the deployment trade-offs. Professional work is listed on Works without detail.
- **Contact** (`/contact`) and a friendly 404 page.

**Details**
- Light, dark and system themes, with a theme toggle (and a `D` shortcut).
- A site-wide background of a faint grid, soft glows and small light streaks that travel along it like deploys. It stays behind the content and switches its motion off for visitors who prefer reduced motion.
- Responsive from phone to desktop, with a floating navbar and a mobile menu.
- Accessible basics: a skip-to-content link and semantic landmarks.
- Per-page titles and descriptions, Open Graph and Twitter tags, `sitemap.xml` and `robots.txt`.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | [React](https://react.dev) 19 and [TypeScript](https://www.typescriptlang.org) |
| Build | [Vite](https://vite.dev) |
| UI | [Tailwind CSS](https://tailwindcss.com) v4 (CSS-first config in `src/index.css`), shadcn/ui-style components, [lucide-react](https://lucide.dev) icons |
| Routing | [React Router](https://reactrouter.com) (client-side) |
| Content | Typed data files, no CMS or backend |
| Hosting | [Coolify](https://coolify.io): built with Railpack, served as static files by Caddy |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) 20.19 or newer (the Coolify build uses Node 24) and npm

### Run it locally

```bash
npm install
npm run dev                    # http://localhost:5173
```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint the code |
| `npm run typecheck` | Type-check without building |
| `npm run format` | Format `.ts` and `.tsx` files with Prettier |

`noUnusedLocals` is on, so an unused import or variable fails `npm run build`. Run it before pushing, or the deployment will fail.

## Editing the content

Most changes need no component work.

| File | What it holds |
|---|---|
| `src/content/cv.ts` | Roles, focus areas, skills, education and languages. Home and Experience both read from it. Set `cvUrl` to show a "Download CV" button. |
| `src/content/projects.ts` | The cards on Works and the featured project on Home. |
| `src/content/links.ts` | GitHub, LinkedIn and email. |
| `public/` | Favicons, `og.png` (social preview), `robots.txt`, `sitemap.xml`, and project images in `public/work/`. Add every new page to `sitemap.xml`. |

Page titles and descriptions are set per page with the `usePageMeta` hook (`src/lib/use-page-meta.ts`). Site-wide tags live in `index.html`.

## Project structure

```
src/
  components/   Shared UI: app shell, navbar, footer, project cards, architecture diagram, background
  content/      CV, projects and links as typed data
  lib/          Small helpers (class names, page meta)
  pages/        One file per route
public/         Static assets served as-is
```

## Deployment

The site is a static build, deployed on Coolify with the Railpack builder and served by Caddy.

- **Build:** `npm run build`, output in `dist/`.
- **Routing:** pages are routed in the browser, so the server must fall back to `index.html` for unknown paths. Caddy's `try_files` does this in the default Railpack static setup.
- **SEO files:** the build writes `sitemap.xml` (with `lastmod` taken from git history, left out when there is none) and a static `works/ptm/index.html` carrying the PTM link preview, because social crawlers do not run JavaScript. Both come from `vite.config.ts`. To give another page its own preview, add it to `previews` there.
- **Failures:** a failed type-check fails the Coolify build, which is why `npm run build` is worth running before you push.

## Notes

- Nothing is collected and there is no backend: no analytics and no forms. The theme choice is the only thing stored, in the browser.
- The contact page links to an email address rather than sending mail from the site.
