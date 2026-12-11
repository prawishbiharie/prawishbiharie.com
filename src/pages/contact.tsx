import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"

import { Section } from "@/components/page"
import { Button, buttonVariants } from "@/components/ui/button"
import WebLinks from "@/components/web-links"
import { email } from "@/content/links"
import { cn } from "@/lib/utils"
import AppShell from "@/components/app-shell"
import { usePageMeta } from "@/lib/use-page-meta"

const pop =
  "animate-in duration-500 ease-spring zoom-in-50 fade-in motion-reduce:animate-none"

const EmailBlock = () => {
  const [copied, setCopied] = useState(false)
  const addressRef = useRef<HTMLAnchorElement>(null)
  const [user, domain] = email.split("@")

  useEffect(() => {
    if (!copied) return

    const timeout = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timeout)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Clipboard access can be blocked; select the address so it can still be copied by hand.
      if (addressRef.current) {
        window.getSelection()?.selectAllChildren(addressRef.current)
      }
    }
  }

  return (
    <div className="mt-8 text-center">
      <a
        ref={addressRef}
        href={`mailto:${email}`}
        className="font-heading text-[clamp(1.625rem,6vw,2.5rem)] leading-tight font-semibold tracking-[-0.015em] underline decoration-foreground/15 decoration-2 underline-offset-[0.2em] transition-colors outline-none hover:decoration-highlight focus-visible:decoration-highlight"
      >
        {user}@<wbr />
        {domain}
      </a>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        <a
          href={`mailto:${email}`}
          className={cn(
            buttonVariants({ variant: "highlight", size: "pill" }),
            "max-sm:w-full"
          )}
        >
          Write an email
          <ArrowUpRight className="transition-transform duration-500 ease-spring group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
        </a>
        <Button
          variant="outline"
          size="pill"
          onClick={copy}
          className="max-sm:w-full"
        >
          {copied ? (
            <Check key="check" className={pop} />
          ) : (
            <Copy key="copy" className={pop} />
          )}
          {copied ? "Copied" : "Copy address"}
        </Button>
        <span role="status" className="sr-only">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </div>
    </div>
  )
}

const Contact = () => {
  usePageMeta(
    "Contact",
    "Get in touch with Prawish Biharie about platform, GitOps, CI/CD, Kubernetes and deployment work."
  )

  return (
  <AppShell>
    {/* The navbar already says this is Contact, so the page opens with the question instead. */}
    <div className="text-center">
      <h1 className="mx-auto max-w-lg font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
        Hiring for a platform or DevOps role, or want to talk deployments?
      </h1>
      <p className="mt-3 text-pretty text-muted-foreground">
        My inbox is open, and email is the fastest way to reach me. I’m based in Suriname (UTC−3).
      </p>
      <EmailBlock />
    </div>

    <Section title="On the web">
      <WebLinks />
    </Section>
  </AppShell>
  )
}

export default Contact
