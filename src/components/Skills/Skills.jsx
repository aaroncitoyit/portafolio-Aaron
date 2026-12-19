import { skills } from "../../data/skills"
import Card from "../ui/Card"
import Section from "../ui/Section"
import TagList from "../ui/TagList"

function Skills() {
  return (
    <Section id="skills" title="Habilidades" subtitle="Tecnologías y herramientas">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => (
          <Card key={category.id} className="space-y-4 p-5">
            <h3 className="text-lg font-bold text-white">{category.title}</h3>
            <TagList items={category.items} label={category.title} />
          </Card>
        ))}
      </div>
    </Section>
  )
}

export default Skills
