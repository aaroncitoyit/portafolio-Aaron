import { FaDownload } from "react-icons/fa"
import profileImage from "../../assets/Images/profile.png"
import { profile } from "../../data/profile"
import { routes } from "../../data/navigation"
import ActionLink from "../ui/ActionLink"
import Container from "../ui/Container"
import TagList from "../ui/TagList"

function Hero() {
  const cvUrl = `${import.meta.env.BASE_URL}${profile.cv}`

  return (
    <section
      id="home"
      className="overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.15),transparent_55%)] pt-12 pb-8 sm:pt-16 sm:pb-10 lg:pt-24 lg:pb-12"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.55fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="mb-3 font-semibold tracking-wide text-sky-300">{profile.location}</p>
            <h1 tabIndex={-1} className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-3 text-xl font-semibold text-slate-200 sm:text-2xl">{profile.role}</p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">{profile.headline}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionLink to={routes.projects}>Ver proyectos</ActionLink>
              <ActionLink to={routes.contact} variant="secondary">Contactar</ActionLink>
              <ActionLink href={cvUrl} variant="secondary" download>
                <FaDownload aria-hidden="true" /> Descargar CV
              </ActionLink>
            </div>
            <div className="mt-7">
              <p className="mb-3 text-sm font-medium text-slate-400">Tecnologías destacadas</p>
              <TagList items={profile.highlights} />
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img
              src={profileImage}
              alt={`Foto de ${profile.name}`}
              width="320"
              height="320"
              className="aspect-square w-44 rounded-full border-2 border-sky-400/40 object-cover shadow-xl shadow-sky-950/50 sm:w-56 lg:w-full lg:max-w-80"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
