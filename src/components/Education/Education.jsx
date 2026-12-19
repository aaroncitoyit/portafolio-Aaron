import { education } from "../../data/education"
import Card from "../ui/Card"
import Section from "../ui/Section"

function Education() {
  return (
    <Section id="education" title="Educación" subtitle="Formación y cursos">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="space-y-2 p-5 sm:p-6">
          <p className="text-sm font-semibold text-sky-300">{education.period}</p>
          <h3 className="text-xl font-bold text-white">{education.degree}</h3>
          <p className="text-slate-300">{education.institution}</p>
        </Card>
        <Card className="space-y-4 p-5 sm:p-6">
          <h3 className="text-xl font-bold text-white">Cursos</h3>
          <ul className="space-y-3 text-slate-300">
            {education.courses.map((course) => (
              <li key={course.name}>
                <span className="block font-medium text-slate-100">{course.name}</span>
                <span className="text-sm">{course.institution} · {course.year}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <p className="mt-5 text-slate-300">Idiomas · {education.languages.join(" · ")}</p>
    </Section>
  )
}

export default Education
