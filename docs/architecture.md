# Arquitectura

## Flujo

`index.html` carga `src/main.jsx`, que monta `App`. La aplicación ordena las secciones dentro de un elemento principal y mantiene la navegación y el pie de página fuera de él.

## Organización

- `src/data/` contiene el perfil, la trayectoria, la educación, las habilidades y la navegación.
- `src/components/` agrupa las secciones por responsabilidad.
- `src/components/ui/` contiene piezas visuales compartidas como tarjetas, enlaces y etiquetas.
- `src/lib/github.js` realiza la consulta al perfil público de GitHub.
- `src/data/navigation.js` reúne las rutas y los enlaces internos.
- `src/lib/useSectionNavigation.js` desplaza y enfoca la sección correspondiente a cada ruta.
- `src/index.css` carga Tailwind y define los estilos globales de accesibilidad.
- `public/cv/` contiene el PDF descargable.

Los proyectos personales y comerciales se definen en `src/data/projects.js`. La trayectoria laboral se mantiene en `src/data/experience.js` y se muestra en su propia sección.

React Router gestiona las rutas del navegador. La página conserva todas las secciones y utiliza rutas limpias para navegar entre ellas. `vercel.json` permite abrir las rutas directamente en Vercel.

Consulta el [plan de mejora](./auditoria-portafolio-ux.md) para conocer las tareas pendientes.
