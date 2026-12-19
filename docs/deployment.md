# Despliegue

El proyecto genera un sitio estático con Vite.

## Preparación local

~~~powershell
npm ci
npm run lint
npm run build
npm run preview
~~~

La compilación se guarda en `dist/`. Revisa el contenido del CV y los permisos de las capturas antes de publicar.

## Rutas de la aplicación

La navegación utiliza rutas como `/proyectos` y `/contacto`. El servidor debe entregar `index.html` para las rutas de la aplicación y servir los archivos estáticos existentes desde `dist/`.

En desarrollo y con `npm run preview`, Vite proporciona esta respuesta. En otros proveedores, configura la reescritura de las rutas de la aplicación hacia `index.html`. Comprueba que abrir y recargar `/proyectos` funcione desde una pestaña nueva y que los archivos del CV y las imágenes se descarguen correctamente.

## Vercel

Al importar el repositorio, selecciona el entorno Vite, usa `npm run build` como comando de compilación y `dist` como directorio de salida.

El archivo `vercel.json` incluido en la raíz configura la reescritura necesaria para abrir directamente las rutas del portafolio.

Consulta la [guía de Vite en Vercel](https://vercel.com/docs/frameworks/frontend/vite) para la configuración de aplicaciones de una sola página.

La versión actual no necesita variables de entorno para GitHub o contacto. Las credenciales privadas no deben incluirse en el cliente.

Para un dominio propio, sigue las instrucciones de DNS que indique el proveedor de despliegue.
