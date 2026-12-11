import { Link } from "react-router"

import AppShell from "@/components/app-shell"
import { buttonVariants } from "@/components/ui/button"
import { usePageMeta } from "@/lib/use-page-meta"
import { cn } from "@/lib/utils"

const NotFound = () => {
  usePageMeta("Page not found", "This page doesn’t exist.")

  return (
    <AppShell>
      <div className="text-center">
        <p className="font-heading text-6xl font-bold tracking-tight">404</p>
        <h1 className="mt-3 font-heading text-2xl font-semibold tracking-tight">
          This page doesn’t exist
        </h1>
        <p className="mt-2 text-muted-foreground">
          The link may be mistyped or the page may have moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className={cn(buttonVariants({ variant: "highlight", size: "pill" }))}
          >
            Back to home
          </Link>
        </div>
      </div>
    </AppShell>
  )
}

export default NotFound
