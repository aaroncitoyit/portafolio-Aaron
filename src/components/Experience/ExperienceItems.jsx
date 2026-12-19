import Card from "../ui/Card"
import TagList from "../ui/TagList"

function ExperienceItems({ entry }) {
  return (
    <Card className="flex flex-col gap-4 p-5 sm:p-6">
      <div>
        <p className="text-sm font-semibold text-sky-300">{entry.period}</p>
        <h3 className="mt-1 text-xl font-bold text-white">{entry.role}</h3>
        <p className="font-medium text-slate-300">{entry.company}</p>
      </div>
      <p className="leading-relaxed text-slate-300">{entry.description}</p>
      <TagList items={entry.technologies} />
      <details className="mt-auto border-t border-slate-700 pt-3">
        <summary className="cursor-pointer rounded-lg py-2 font-semibold text-sky-300">
          Ver responsabilidades<span className="sr-only"> en {entry.company}</span>
        </summary>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300">
          {entry.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ul>
      </details>
    </Card>
  )
}

export default ExperienceItems
