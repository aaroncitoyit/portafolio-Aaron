import { FaCode, FaShoppingCart, FaTasks, FaWindowMaximize } from "react-icons/fa"
import ActionLink from "../ui/ActionLink"
import Card from "../ui/Card"
import TagList from "../ui/TagList"

const categoryIcons = {
  "Landing page comercial": FaWindowMaximize,
  "Gestión de tareas": FaTasks,
  "Comercio electrónico": FaShoppingCart,
}

function ProjectCard({ project }) {
  const Icon = categoryIcons[project.category] || FaCode

  return (
    <Card className="flex flex-col overflow-hidden">
      {project.image ? (
        <img src={project.image} alt={project.imageAlt || project.title} loading="lazy" className="aspect-video w-full bg-slate-100 object-contain" />
      ) : (
        <div className="flex min-h-24 items-center justify-between gap-3 bg-gradient-to-br from-sky-950 to-indigo-950 px-5 py-4">
          <span className="text-sm font-semibold text-sky-200">{project.category}</span>
          <Icon aria-hidden="true" className="text-3xl text-sky-300/80" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div>
          {project.image && <p className="text-sm font-semibold text-sky-300">{project.category}</p>}
          <h3 className="mt-1 text-xl font-bold text-white">{project.title}</h3>
        </div>
        <p className="leading-relaxed text-slate-300">{project.summary}</p>
        <TagList items={project.technologies} />
        <div className="mt-auto space-y-3 border-t border-slate-700 pt-4">
          {!!project.features?.length && <details className="group">
            <summary className="cursor-pointer rounded-lg py-2 font-semibold text-sky-300 hover:text-sky-200">
              <span className="group-open:hidden">Ver funcionalidades</span>
              <span className="hidden group-open:inline">Ocultar funcionalidades</span>
              <span className="sr-only"> de {project.title}</span>
            </summary>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </details>}
          {(project.repositoryUrl || project.demoUrl) && (
            <div className="flex flex-wrap gap-2">
              {project.repositoryUrl && <ActionLink href={project.repositoryUrl} variant="secondary" external>Ver código</ActionLink>}
              {project.demoUrl && <ActionLink href={project.demoUrl} variant="secondary" external>{project.demoLabel || "Ver demo"}</ActionLink>}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}

export default ProjectCard
