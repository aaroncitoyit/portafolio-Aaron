import { useEffect, useState } from "react"
import { profile } from "../../data/profile"
import { fetchGitHubProfile } from "../../lib/github"
import ActionLink from "../ui/ActionLink"
import Card from "../ui/Card"
import Section from "../ui/Section"

function Github() {
  const [state, setState] = useState({ status: "loading" })

  useEffect(() => {
    const controller = new AbortController()

    fetchGitHubProfile(profile.social.githubUsername, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setState({ status: "ready", data })
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" })
      })

    return () => controller.abort()
  }, [])

  return (
    <Section id="github" title="GitHub" subtitle="Actividad pública" className="bg-slate-900/35">
      <div aria-live="polite">
        {state.status === "loading" && <p className="text-slate-300">Cargando datos de GitHub…</p>}
        {state.status === "error" && <p className="text-slate-300">Los datos no están disponibles ahora. Puedes visitar el perfil directamente.</p>}
        {state.status === "ready" && (
          <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
            {[
              { label: "Repositorios públicos", value: state.data.publicRepos },
              { label: "Seguidores", value: state.data.followers },
            ].map(({ label, value }) => (
              <Card key={label} className="p-5">
                <p className="text-3xl font-bold text-white">{value}</p>
                <p className="text-slate-300">{label}</p>
              </Card>
            ))}
          </div>
        )}
      </div>
      <div className="mt-5">
        <ActionLink href={profile.social.github} variant="secondary" external>Ver perfil de GitHub</ActionLink>
      </div>
    </Section>
  )
}

export default Github
