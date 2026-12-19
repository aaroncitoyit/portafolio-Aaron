import { Link } from "react-router-dom"
import { navigation, routes } from "../../data/navigation"
import { profile } from "../../data/profile"
import Container from "../ui/Container"

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-8">
      <Container>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} {profile.name}</p>
          <nav aria-label="Enlaces del pie de página">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
              {navigation.map(({ label, to }) => (
                <li key={to}><Link to={to} className="hover:text-sky-300">{label}</Link></li>
              ))}
              <li><Link to={routes.contact} className="hover:text-sky-300">Contacto</Link></li>
              <li><Link to={routes.home} className="hover:text-sky-300">Volver arriba</Link></li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
