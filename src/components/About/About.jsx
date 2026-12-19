import { profile } from "../../data/profile"
import Section from "../ui/Section"

function About() {
  return (
    <Section id="about" title="Sobre mí" subtitle="Perfil profesional" className="bg-slate-900/35">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-slate-300">
        {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  )
}

export default About
