import { execFileSync } from "node:child_process"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

import { ptmMeta } from "./src/content/seo.ts"

const ORIGIN = "https://prawishbiharie.com"
const root = import.meta.dirname

// Every page, with the files its content comes from (used for the sitemap's lastmod).
const pages: { path: string; sources: string[] }[] = [
  { path: "/", sources: ["src/pages/home.tsx", "src/content/cv.ts", "src/content/projects.ts"] },
  { path: "/experience", sources: ["src/pages/experience.tsx", "src/content/cv.ts"] },
  { path: "/works", sources: ["src/pages/works.tsx", "src/content/projects.ts"] },
  { path: "/works/ptm", sources: ["src/pages/ptm.tsx", "src/components/architecture.tsx", "src/content/seo.ts"] },
  { path: "/works/cloud-hosting", sources: ["src/pages/cloud-hosting.tsx", "src/content/seo.ts"] },
  { path: "/works/site", sources: ["src/pages/site.tsx"] },
  { path: "/works/typetocode", sources: ["src/pages/typetocode.tsx"] },
  { path: "/contact", sources: ["src/pages/contact.tsx", "src/content/links.ts"] },
]

// Pages that get their own link preview. Social crawlers do not run JavaScript, so these need their own static HTML.
const previews: { path: string; title: string; description: string; image: string }[] = [
  { path: "/works/ptm", ...ptmMeta, image: "/og-ptm.jpg" },
]

// The date of the newest commit touching the files, or null when git history is not available (then no lastmod is written).
function lastModified(files: string[]): string | null {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim()
    return out || null
  } catch {
    return null
  }
}

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

// Replaces the content of one meta tag, whatever the whitespace inside the tag.
function setMeta(html: string, attr: "name" | "property", key: string, value: string) {
  const re = new RegExp(`(<meta\\s+${attr}="${key}"\\s+content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`meta ${key} not found in index.html`)
  return html.replace(re, (_, a: string, b: string) => `${a}${escapeAttr(value)}${b}`)
}

// After the build: a sitemap with lastmod, and a static copy of index.html for each page that has its own link preview.
function seoFiles(): Plugin {
  let outDir = "dist"
  return {
    name: "seo-files",
    apply: "build",
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const urls = pages.map(({ path, sources }) => {
        const lastmod = lastModified(sources)
        return `  <url><loc>${ORIGIN}${path}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`
      })
      writeFileSync(
        resolve(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
      )

      const indexPath = resolve(outDir, "index.html")
      if (!existsSync(indexPath)) return
      const base = readFileSync(indexPath, "utf8")
      for (const { path, title, description, image } of previews) {
        const url = `${ORIGIN}${path}`
        const full = `${title} · Prawish Biharie`
        let html = base.replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(full)}</title>`)
        html = setMeta(html, "name", "description", description)
        html = setMeta(html, "property", "og:title", full)
        html = setMeta(html, "property", "og:description", description)
        html = setMeta(html, "property", "og:url", url)
        html = setMeta(html, "property", "og:image", `${ORIGIN}${image}`)
        html = html.replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
        const file = resolve(outDir, `.${path}`, "index.html")
        mkdirSync(dirname(file), { recursive: true })
        writeFileSync(file, html)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoFiles()],
  resolve: {
    alias: {
      "@": resolve(root, "./src"),
    },
  },
})
