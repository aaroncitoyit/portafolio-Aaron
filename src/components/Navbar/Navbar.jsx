import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { FaBars, FaTimes } from "react-icons/fa"
import { navigation, routes } from "../../data/navigation"
import { profile } from "../../data/profile"
import ActionLink from "../ui/ActionLink"
import Container from "../ui/Container"

function NavigationLinks({ mobile = false, onNavigate, hidden = false }) {
  return (
    <nav
      id={mobile ? "mobile-navigation" : undefined}
      aria-label={mobile ? "Navegación móvil" : "Navegación principal"}
      hidden={hidden}
      className={mobile ? "lg:hidden" : "hidden lg:block"}
    >
      <ul className={mobile ? "space-y-1" : "flex items-center gap-5 xl:gap-8"}>
        {navigation.map(({ label, to }) => (
          <li key={to}>
            <Link
              to={to}
              onClick={onNavigate}
              className="block rounded-lg px-2 py-2 font-medium text-slate-300 transition-colors hover:text-sky-300"
            >
              {label}
            </Link>
          </li>
        ))}
        {mobile && (
          <li>
            <Link
              to={routes.contact}
              onClick={onNavigate}
              className="block rounded-lg px-2 py-2 font-medium text-sky-300 hover:text-sky-200"
            >
              Contactar
            </Link>
          </li>
        )}
      </ul>
    </nav>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const toggleRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    const desktop = window.matchMedia("(min-width: 64rem)")
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false)
    }
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        toggleRef.current?.focus()
      }
    }
    const closeOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false)
    }

    desktop.addEventListener("change", closeOnDesktop)
    document.addEventListener("keydown", closeOnEscape)
    document.addEventListener("pointerdown", closeOutside)
    return () => {
      desktop.removeEventListener("change", closeOnDesktop)
      document.removeEventListener("keydown", closeOnEscape)
      document.removeEventListener("pointerdown", closeOutside)
    }
  }, [menuOpen])

  return (
    <header
      ref={headerRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
      className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur"
    >
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-3">
          <Link
            to={routes.home}
            onClick={() => setMenuOpen(false)}
            className="shrink-0 text-xl font-bold tracking-tight text-white"
          >
            {profile.name.split(" ")[0]}<span className="text-sky-400">.</span>
          </Link>
          <NavigationLinks />
          <div className="hidden lg:block">
            <ActionLink to={routes.contact}>Contactar</ActionLink>
          </div>
          <button
            ref={toggleRef}
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 items-center justify-center rounded-lg border border-slate-700 text-xl text-white hover:border-sky-400 lg:hidden"
          >
            {menuOpen ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </Container>
      <div
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-slate-700 bg-slate-950 shadow-xl lg:hidden"
      >
        <Container className="py-3">
          <NavigationLinks mobile hidden={!menuOpen} onNavigate={() => setMenuOpen(false)} />
        </Container>
      </div>
    </header>
  )
}

export default Navbar
