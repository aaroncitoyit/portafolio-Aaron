import { useLayoutEffect } from "react"
import { useLocation, useNavigationType } from "react-router-dom"

export function useSectionNavigation(sectionId) {
  const { key } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"
    return () => { window.history.scrollRestoration = previousRestoration }
  }, [])

  useLayoutEffect(() => {
    const section = sectionId ? document.getElementById(sectionId) : null
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const behavior = navigationType === "POP" || reducedMotion ? "auto" : "smooth"

    if (key !== "default") {
      const heading = section?.querySelector("h1, h2") || document.querySelector("main h1")
      heading?.focus({ preventScroll: true })
    }

    if (!section || sectionId === "home") {
      window.scrollTo({ top: 0, behavior })
    } else {
      section.scrollIntoView({ block: "start", behavior })
    }
  }, [sectionId, key, navigationType])
}
