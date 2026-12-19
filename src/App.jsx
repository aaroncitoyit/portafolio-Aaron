import { useRef } from "react"
import { useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Projects from "./components/Projects"
import Experience from "./components/Experience/Experience"
import Skills from "./components/Skills"
import About from "./components/About"
import Education from "./components/Education"
import GitHub from "./components/Github"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ActionLink from "./components/ui/ActionLink"
import { getSectionId, routes } from "./data/navigation"
import { useSectionNavigation } from "./lib/useSectionNavigation"

function App() {
  const { pathname } = useLocation()
  const sectionId = getSectionId(pathname)
  const mainRef = useRef(null)
  useSectionNavigation(sectionId)

  return (
    <>
      <button
        type="button"
        onClick={() => mainRef.current?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-sky-300 focus:px-4 focus:py-3 focus:text-slate-950"
      >
        Ir al contenido
      </button>
      <Navbar />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {sectionId ? (
          <>
            <Hero />
            <Projects />
            <Experience />
            <Skills />
            <About />
            <Education />
            <GitHub />
            <Contact />
          </>
        ) : (
          <div className="mx-auto max-w-3xl space-y-5 px-6 py-24">
            <h1 tabIndex={-1} className="text-3xl font-bold text-white">Página no encontrada</h1>
            <ActionLink to={routes.home}>Volver al inicio</ActionLink>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
