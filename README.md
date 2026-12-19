# Portafolio de Aaron Macedo

Portafolio profesional construido con React, Vite y Tailwind CSS. Presenta proyectos personales y comerciales, experiencia laboral, habilidades y formación.

## Iniciar en local

Se recomienda Node.js 24 o superior y npm.

~~~powershell
cd E:\portafolio\portafolio-Aaron
npm ci
npm run dev
~~~

Abre la dirección que muestre Vite en la terminal.

## Comandos

| Comando | Función |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Generar la versión de producción en `dist/` |
| `npm run preview` | Previsualizar la compilación |
| `npm run lint` | Analizar el código con ESLint |
| `npm test` | Comprobar las rutas internas |

## Contenido

Los datos se editan en `src/data/`.

- `profile.js` contiene la presentación, las redes y la ruta del CV.
- `experience.js` contiene los cargos, periodos, tecnologías y aportes.
- `projects.js` contiene los proyectos destacados y sus tecnologías y funcionalidades disponibles.
- `skills.js` y `education.js` contienen habilidades y formación.
- `navigation.js` define las rutas y los enlaces compartidos de navegación.

Los enlaces internos usan rutas como `/proyectos` y `/contacto`. Para publicar en otro servidor, consulta la [configuración de rutas](./docs/deployment.md).

Para añadir una captura a un proyecto, agrega `image` con una ruta pública válida. Los enlaces opcionales `repositoryUrl` y `demoUrl` aparecen cuando tienen un destino.

El CV descargable está en `public/cv/Aaron_Macedo_CV.pdf`. El archivo incluye los datos de contacto del CV original y será público al desplegar el sitio.

La sección de GitHub consulta el perfil público sin token y conserva el enlace al perfil si la API falla.

## Plan de mejoras

Consulta la [auditoría y plan del portafolio](./docs/auditoria-portafolio-ux.md) para ver el alcance, los criterios de diseño y las tareas pendientes.

## Licencia

[MIT](./LICENSE)
