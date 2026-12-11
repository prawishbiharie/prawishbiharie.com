import type { ReactNode } from 'react'
import Navbar from './navbar'
import Footer from './footer'

interface AppShellProps {
  children: ReactNode
}

const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="relative z-10 flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <Navbar />

      {/* Matches the floating navbar's max-w-2xl once the viewport fits it with the header's gutter (44rem);
          below that, a gutter in line with the logo. */}
      <main
        id="main"
        className="mx-auto w-full max-w-2xl flex-1 px-7 pt-12 pb-24 sm:px-8 sm:pt-20 min-[44rem]:px-0"
      >
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default AppShell
