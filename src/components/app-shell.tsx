import type { ReactNode } from 'react'
import Navbar from './navbar'
import Footer from './footer'

interface AppShellProps {
  children: ReactNode
}

const AppShell = ({ children }: AppShellProps) => {
  return (
    <div className="flex min-h-svh flex-col">
      <Navbar />

      {/* Matches the floating navbar's max-w-2xl once the viewport fits it with the header's gutter (44rem);
          below that, a gutter in line with the logo. */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-7 pt-12 pb-24 sm:px-8 sm:pt-20 min-[44rem]:px-0">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default AppShell