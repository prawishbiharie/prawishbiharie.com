import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter, Routes, Route, Navigate } from "react-router"

import "./index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import Home from "./pages/home.tsx"
import Works from "./pages/works.tsx"
import Contact from "./pages/contact.tsx"
import Experience from "./pages/experience.tsx"
import CloudHosting from "./pages/cloud-hosting.tsx"
import Ptm from "./pages/ptm.tsx"
import Site from "./pages/site.tsx"
import Typetocode from "./pages/typetocode.tsx"
import NotFound from "./pages/not-found.tsx"
import Background from "@/components/background.tsx"
import ScrollToTop from "@/components/scroll-to-top.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <Background />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/about" element={<Navigate to="/experience" replace />} />
        <Route path="/works" element={<Works />} />
          <Route path="/works/ptm" element={<Ptm />} />
          <Route path="/works/cloud-hosting" element={<CloudHosting />} />
          <Route path="/works/site" element={<Site />} />
          <Route path="/works/typetocode" element={<Typetocode />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
)
