import { useEffect, useRef, useState, type SyntheticEvent } from "react"
import { Monitor, Moon, Sun } from "lucide-react"

import LogoMark from "@/components/logo-mark"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/works", label: "Works" },
  { href: "/contact", label: "Contact" },
]

// Clicking the toggle walks through light → dark → system.
const themes = {
  light: {
    label: "Light",
    next: "dark",
    icon: Sun,
    className: "bg-amber-300 text-amber-950 hover:bg-amber-200",
  },
  dark: {
    label: "Dark",
    next: "system",
    icon: Moon,
    className: "bg-violet-400 text-violet-950 hover:bg-violet-300",
  },
  system: {
    label: "System",
    next: "light",
    icon: Monitor,
    className: "bg-foreground/8 text-foreground hover:bg-foreground/12",
  },
} as const

function isActive(href: string) {
  const { pathname } = window.location
  return pathname === href || pathname.startsWith(`${href}/`)
}

function useScrolled(threshold = 8) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > threshold)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > threshold)

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [threshold])

  return scrolled
}

const Logo = () => (
  <a
    href="/"
    className="group flex items-center gap-2.5 rounded-lg font-semibold tracking-tight outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
  >
    <span
      aria-hidden
      className={cn(
        "grid size-8 place-items-center rounded-[10px] bg-foreground text-background transition-all duration-500 ease-spring group-hover:scale-110 group-hover:-rotate-12 group-hover:bg-highlight group-hover:text-highlight-foreground motion-reduce:transition-none"
      )}
    >
      <LogoMark className="size-full" />
    </span>
    <span>Prawish Biharie</span>
  </a>
)

const DesktopLinks = () => {
  // A soft pill that glides to whichever link is hovered or focused.
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false })

  const showPill = (event: SyntheticEvent<HTMLAnchorElement>) => {
    const { offsetLeft, offsetWidth } = event.currentTarget
    setPill({ left: offsetLeft, width: offsetWidth, visible: true })
  }
  const hidePill = () => setPill((pill) => ({ ...pill, visible: false }))

  return (
    <div className="relative hidden md:block" onPointerLeave={hidePill}>
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-0 left-0 rounded-full bg-foreground/6 transition-[translate,width,opacity] duration-300 ease-smooth motion-reduce:transition-none",
          !pill.visible && "opacity-0"
        )}
        style={{ width: pill.width, translate: `${pill.left}px 0` }}
      />
      <ul className="flex items-center gap-1">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              onPointerEnter={showPill}
              onFocus={showPill}
              onBlur={hidePill}
              className="relative block rounded-full px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-highlight aria-[current=page]:text-highlight-foreground"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme()
  const { label, next, icon: Icon, className } = themes[theme]

  return (
    <Button
      size="icon-lg"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${label}. Switch to ${themes[next].label.toLowerCase()}`}
      title={`${label} theme (press D to flip light/dark)`}
      className={cn("rounded-full", className)}
    >
      <Icon
        key={theme}
        className={cn(
          "size-4.5 animate-in duration-500 ease-spring zoom-in-50 fade-in spin-in-90 motion-reduce:animate-none"
        )}
      />
    </Button>
  )
}

const Navbar = () => {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  // Once the page scrolls (or the menu opens) the bar lifts into a floating island.
  const floating = scrolled || open

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      menuButtonRef.current?.focus()
    }
    const desktop = window.matchMedia("(min-width: 48rem)")
    const handleBreakpoint = () => {
      if (desktop.matches) setOpen(false)
    }

    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    desktop.addEventListener("change", handleBreakpoint)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
      desktop.removeEventListener("change", handleBreakpoint)
    }
  }, [open])

  return (
    // Fixed height (pt-3 + h-14) so the open mobile menu overlays the page
    // instead of pushing it down. The island uses ring, not border, to keep that exact.
    <header className="sticky top-0 z-50 h-17 px-3 pt-3 sm:px-4">
      <nav
        ref={navRef}
        aria-label="Main"
        className={cn(
          "mx-auto max-w-3xl rounded-2xl ring-1 ring-transparent transition-all duration-500 ease-smooth motion-reduce:transition-none",
          floating &&
            "max-w-2xl bg-background/75 shadow-[0_12px_32px_-16px_rgb(0_0_0/0.35)] ring-border backdrop-blur-lg"
        )}
      >
        <div className="flex h-14 items-center justify-between gap-4 pr-2.5 pl-4">
          <Logo />

          <div className="flex items-center gap-2">
            <DesktopLinks />
            <ThemeToggle />
            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="icon-lg"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((open) => !open)}
              className="rounded-full md:hidden"
            >
              <span aria-hidden className="relative h-2.5 w-4.5">
                <span
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform duration-300",
                    open && "translate-y-1 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current transition-transform duration-300",
                    open && "-translate-y-1 -rotate-45"
                  )}
                />
              </span>
            </Button>
          </div>
        </div>

        <div
          id="mobile-menu"
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows] duration-500 ease-smooth motion-reduce:transition-none md:hidden",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="flex flex-col gap-1 border-t border-border p-2">
              {links.map(({ href, label }, index) => (
                <li
                  key={href}
                  style={{ transitionDelay: open ? `${index * 60}ms` : "0ms" }}
                  className={cn(
                    "transition-all duration-500 ease-smooth motion-reduce:transition-none",
                    !open && "-translate-y-2 opacity-0"
                  )}
                >
                  <a
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className="block rounded-xl px-3 py-2.5 text-base font-medium text-muted-foreground transition-colors outline-none hover:bg-foreground/6 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:bg-highlight aria-[current=page]:text-highlight-foreground"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
