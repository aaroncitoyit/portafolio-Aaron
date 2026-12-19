import { experience } from "../../data/experience"
import Section from "../ui/Section"
import ExperienceItems from "./ExperienceItems"

function Experience() {
  return (
    <Section id="experience" title="Experiencia laboral" subtitle="Trayectoria profesional" className="bg-slate-900/35">
      <div className="grid gap-4 md:grid-cols-2">
        {experience.map((entry) => <ExperienceItems key={entry.id} entry={entry} />)}
      </div>
    </Section>
  )
}

export default Experience
