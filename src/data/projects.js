import espleyGroupImage from "../assets/projects/espley-group.png"

// Proyectos personales y comerciales. Añade imágenes y enlaces cuando estén disponibles.
export const projects = [
  {
    id: "espley-group",
    title: "Espley Group",
    category: "Landing page comercial",
    summary: "Landing page comercial desarrollada para Espley Group y publicada en línea.",
    image: espleyGroupImage,
    imageAlt: "Captura de la página de Espley Group sobre ventilación hospitalaria",
    demoUrl: "https://espleygroup.com/",
    demoLabel: "Ver sitio",
  },
  {
    id: "taskflow",
    title: "Taskflow",
    category: "Gestión de tareas",
    summary: "Aplicación de gestión de tareas con autenticación, asignación y seguimiento en tiempo real.",
    technologies: ["Java", "Spring Boot", "React", "MySQL"],
    features: ["Autenticación de usuarios", "Asignación de tareas", "Seguimiento en tiempo real"],
  },
  {
    id: "ecommerce",
    title: "Ecommerce App",
    category: "Comercio electrónico",
    summary: "Tienda de cotización con carrito y presentación de productos.",
    technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    features: ["Presentación de productos", "Carrito", "Cotización"],
  },
]
