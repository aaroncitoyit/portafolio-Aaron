import { projects } from "../../data/projects"
import Section from "../ui/Section"
import ProjectCard from "./ProjectCard"

function Projects() {
  return (
    <Section id="projects" title="Proyectos destacados" subtitle="Proyectos personales y comerciales">
      <div className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
      </div>
    </Section>
  )
}

export default Projects
