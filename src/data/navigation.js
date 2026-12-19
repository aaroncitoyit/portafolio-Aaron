export const routes = {
  home: "/",
  projects: "/proyectos",
  experience: "/experiencia",
  skills: "/habilidades",
  about: "/sobre-mi",
  education: "/educacion",
  github: "/github",
  contact: "/contacto",
}

export const navigation = [
  { label: "Proyectos", to: routes.projects },
  { label: "Experiencia", to: routes.experience },
  { label: "Habilidades", to: routes.skills },
  { label: "Sobre mí", to: routes.about },
  { label: "Educación", to: routes.education },
]

export function getSectionId(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/"
  return Object.keys(routes).find((key) => routes[key] === path)
}
