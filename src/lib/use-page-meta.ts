import { useEffect } from "react"

const SITE = "Prawish Biharie"

// Sets the tab title and meta description for the current page.
export function usePageMeta(title: string | null, description: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : `${SITE} · GitOps, CI/CD & Kubernetes`
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description)
  }, [title, description])
}
