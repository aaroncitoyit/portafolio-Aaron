# Integraciones

## GitHub

`src/lib/github.js` consulta `GET https://api.github.com/users/{username}` con el nombre configurado en el perfil. La vista muestra repositorios públicos y seguidores.

La consulta es pública y no requiere token. Si falla por red o por límites de solicitudes, la página conserva el enlace directo al perfil. La solicitud se cancela al desmontar el componente.

## Contacto

El botón principal abre la redacción de Gmail con el destinatario del perfil y un asunto preparado. La opción alternativa usa `mailto:` para otra aplicación de correo. El visitante envía el mensaje desde su cuenta. El sitio no recibe ni envía mensajes desde un servidor.
