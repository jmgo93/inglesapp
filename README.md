# Inglés: verbos y vocabulario

App web instalable (PWA) para aprender los tiempos verbales y el vocabulario inglés. Funciona sin conexión y guarda el progreso en el dispositivo.

## Publicarla en GitHub Pages

1. Crea un repositorio **público** en GitHub, por ejemplo `ingles`.
2. En el repositorio, pulsa **Add file › Upload files** y sube todos estos archivos sueltos, no el ZIP ni la carpeta. Pulsa **Commit changes**.
3. Entra en **Settings › Pages**. En **Source** elige *Deploy from a branch*; en **Branch**, `main` y `/ (root)`. Pulsa **Save**.
4. Espera uno o dos minutos. La dirección será `https://TU-USUARIO.github.io/ingles/`.

## Instalarla en el móvil

- **Android (Chrome):** abre la dirección y pulsa *Instalar en el móvil* en la pantalla de inicio de la app, o menú ⋮ › *Añadir a pantalla de inicio* › *Instalar*.
- **iPhone (Safari):** Compartir › *Añadir a pantalla de inicio*.

Ábrela una vez con conexión. Después funciona sin ella.

## Progreso

- Se guarda en el dispositivo; GitHub no lo recibe.
- Actualizar los archivos del repositorio no lo borra.
- Se pierde si borras los datos del sitio en el navegador. En **Ajustes › Copia de seguridad** puedes guardarlo en un archivo y cargarlo en otro móvil.
- No cambies el nombre de usuario ni pases a otro dominio sin hacer antes una copia.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Toda la app: contenido, ejercicios y diseño |
| `manifest.json` | Nombre, iconos y modo app |
| `sw.js` | Uso sin conexión y actualizaciones |
| `*.png` | Iconos |
