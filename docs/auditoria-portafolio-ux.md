# Plan de mejora del portafolio

## Objetivo

Mostrar la experiencia de Aaron Macedo a quienes contratan para puestos de desarrollo. El visitante debe encontrar los proyectos, comprender el aporte personal y poder contactar o descargar el CV.

El CV actualizado proporcionado por Aaron sirve como referencia para cargos, periodos y formación. Proyectos presenta los desarrollos personales y comerciales definidos en `src/data/projects.js`.

## Estado del contenido

| Área | Decisión |
| --- | --- |
| Perfil | Presentar el rol de desarrollador de software y la experiencia en frontend, backend y soporte TI. |
| Experiencia | Incluir las seis etapas laborales del CV, comenzando por Arthromeds. |
| Proyectos | Mostrar Espley Group como landing comercial publicada, junto con Taskflow y Ecommerce App. |
| Educación | Usar SENATI ETI, Desarrollo de Software, 2022 a 2025. Incluir los cursos del CV. |
| Habilidades | Agrupar tecnologías sin porcentajes. Java, C# y Python quedan como otros conocimientos. |
| Contacto | Abrir la redacción de Gmail, otra aplicación de correo o LinkedIn. El CV se descarga desde el sitio. |
| GitHub | Mostrar repositorios públicos y seguidores con una consulta pública. El enlace sigue disponible si la consulta falla. |

Los proyectos personales conservan los datos originales del portafolio. Queda pendiente confirmar su estado, alcance y enlaces disponibles. La experiencia laboral se presenta en su sección.

## Tareas de esta actualización

### Contenido y orden

- [x] Corregir la formación y completar los periodos y cargos según el CV.
- [x] Incorporar la experiencia de Arthromeds y el segundo periodo de Printer M&D.
- [x] Priorizar proyectos y experiencia en la navegación y en la página.
- [x] Reemplazar cifras y porcentajes sin respaldo por categorías de habilidades.
- [x] Separar los proyectos destacados de la experiencia laboral.
- [x] Añadir la landing comercial de Espley Group con su enlace público.

### Acciones y navegación

- [x] Conectar «Ver proyectos» y «Contactar» con sus secciones.
- [x] Añadir el CV proporcionado y conectar su descarga.
- [x] Habilitar correo y LinkedIn con destinos reales.
- [x] Abrir Gmail con el destinatario y el asunto preparados, con una opción para otra aplicación de correo.
- [x] Permitir abrir y cerrar las funcionalidades de proyectos y las responsabilidades laborales.
- [x] Compartir los enlaces de navegación entre escritorio, móvil y pie de página.
- [x] Permitir cerrar el menú móvil con Escape, al navegar o al pulsar fuera.
- [x] Reemplazar los enlaces internos con fragmentos por rutas limpias como `/proyectos` y `/contacto`.
- [x] Mantener el desplazamiento a cada sección al abrir su ruta y al usar atrás o adelante.
- [x] Configurar la recarga de rutas en Vercel y conservar el acceso por teclado al contenido.
- [x] Añadir pruebas para las rutas y sus enlaces con `npm test`.

### Diseño y adaptación

- [x] Limitar el contenido a 75 rem y ajustar márgenes según el ancho.
- [x] Usar una columna en móvil y ampliar las cuadrículas cuando hay espacio.
- [x] Permitir que las tarjetas crezcan con el texto y que las etiquetas se acomoden en varias líneas.
- [x] Reservar una proporción 16:9 para capturas opcionales.
- [x] Añadir foco visible, acceso por teclado al contenido y respeto al movimiento reducido.
- [x] Configurar el idioma de la página en español.

### Código y mantenimiento

- [x] Separar datos, componentes y consulta de GitHub.
- [x] Compartir tarjetas, etiquetas, enlaces y estructura de sección.
- [x] Eliminar componentes sin uso y estilos de plantilla.
- [x] Retirar la dependencia de animaciones que no se utilizaba.
- [x] Eliminar el uso de tokens de GitHub en el navegador.
- [x] Revisar presentación y proyectos en 320, 390, 768, 1024 y 1440 px.
- [x] Revisar visualmente el menú móvil.
- [x] Completar el análisis de ESLint y la compilación de producción.

## Criterios de código

- **Responsabilidad única.** Los datos viven en `src/data`, la consulta a GitHub en `src/lib` y la presentación en `src/components`.
- **Abierto y cerrado.** Los componentes compartidos admiten contenido y variantes acotadas sin conocer cada sección.
- **Sustitución de Liskov.** Los componentes mantienen contratos claros. Los enlaces de acción siempre navegan a un destino.
- **Segregación de interfaces.** Cada componente recibe los datos que utiliza.
- **Inversión de dependencias.** La vista de GitHub consume una función de acceso separada. Si cambia el servicio, la consulta se ajusta en esa capa.
- **Evitar duplicación.** Reutilizar estructuras cuando exista una necesidad compartida. Mantener simples los componentes pequeños.

## Parámetros de interfaz

| Elemento | Configuración actual |
| --- | --- |
| Contenedor | Máximo de 75 rem, con márgenes de 16, 24 o 32 px según el ancho. |
| Secciones | Espaciado vertical adaptable de 56 a 96 px. |
| Proyectos | Una columna en móvil, dos desde 48 rem y tres desde 80 rem. |
| Experiencia | Una columna en móvil y dos desde 48 rem. |
| Tarjetas | Altura flexible, etiquetas que se ajustan y acciones al pie. |
| Acciones | Altura mínima de 44 px y foco visible. |
| Menú | Desplegable bajo 64 rem, con desplazamiento si falta altura. |
| Movimiento | Desplazamiento suave con preferencia de movimiento reducido. |

## Rutas internas

Los enlaces del portafolio usan rutas sin fragmentos. La página conserva sus secciones y cada ruta desplaza al visitante a la sección correspondiente.

| Sección | Ruta |
| --- | --- |
| Inicio | `/` |
| Proyectos | `/proyectos` |
| Experiencia | `/experiencia` |
| Habilidades | `/habilidades` |
| Sobre mí | `/sobre-mi` |
| Educación | `/educacion` |
| GitHub | `/github` |
| Contacto | `/contacto` |

Las rutas se definen en `src/data/navigation.js`. La navegación y el foco se coordinan en `src/lib/useSectionNavigation.js`. El servidor debe entregar `index.html` al abrir una ruta de la aplicación directamente. `vercel.json` configura esta respuesta en Vercel. Consulta [despliegue](./deployment.md) para comprobarla.

## Próximas tareas

- [ ] Revisar el resto de las secciones en pantallas pequeñas y grandes.
- [ ] Revisar navegación con teclado, zoom al 200 % y orientación horizontal.
- [ ] Confirmar las funcionalidades y el estado de los proyectos personales.
- [ ] Añadir capturas, repositorios y demos a los proyectos que los tengan.
- [ ] Incorporar resultados medibles cuando existan datos que los respalden.
- [ ] Revisar si se desean publicar todos los datos de contacto incluidos en el CV.
- [ ] Mantener actualizado el CV descargable cuando cambie la trayectoria.

## Cómo ampliar un proyecto

En `src/data/projects.js`, añade el nombre, el resumen, las tecnologías y las funcionalidades disponibles. Los campos opcionales `image`, `repositoryUrl` y `demoUrl` permiten añadir una captura, un repositorio y un enlace de demostración o sitio publicado. `demoLabel` permite personalizar el texto del enlace. Las acciones aparecen cuando se configura su dirección.

`imageAlt` permite describir la captura para lectores de pantalla. La tarjeta conserva la imagen completa dentro de una vista de proporción 16:9.
