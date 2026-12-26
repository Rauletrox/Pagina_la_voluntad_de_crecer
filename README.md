# La Voluntad de Vencer

Sitio de Marti Sepúlveda Olivares sobre Combat Mindset, liderazgo y gestión del estrés. Astro genera una página estática con estilos, imágenes y JavaScript. El proyecto está en la carpeta `La_voluntad_de_crecer`, aunque la marca se llama **La Voluntad de Vencer**.

## 1. Levantar el sitio en este Mac

Abre Terminal y comprueba que el volumen Compartido esté montado. El proyecto ya tiene las dependencias instaladas. Ejecuta estas dos líneas juntas.

```bash
cd "/Volumes/Compartido/Proyectos/paginas web/La_voluntad_de_crecer"
npm run dev
```

1. Espera a que Astro muestre la dirección local. Abre [http://localhost:4321/](http://localhost:4321/) o la dirección exacta de la terminal si eligió otro puerto.
2. Deja la terminal abierta mientras trabajas. Al guardar cambios en `src/`, el navegador se actualiza.
3. Para detener el servidor, pulsa **Control + C** en la terminal. Para iniciarlo otra vez, repite los comandos anteriores.

El archivo `index.html` de la raíz conserva la maqueta anterior. Si lo abres directamente, no verás los cambios de Astro.

## 2. Primera instalación en otro equipo

Instala [Node.js](https://nodejs.org/) con npm. La versión probada es Node 22.23.1 con npm 10.9.8. Copia o clona el proyecto, abre una terminal en la carpeta que contiene `package.json` y ejecuta lo siguiente.

```bash
node --version
npm --version
npm ci
npm run dev
```

`npm ci` instala las versiones registradas en `package-lock.json` y reemplaza cualquier instalación previa de `node_modules/`. Úsalo al instalar desde cero o al cambiar de equipo. No hace falta repetirlo cada vez que inicias el servidor.

## 3. Cómo se creó el proyecto

1. Se preparó una maqueta en HTML, CSS y JavaScript con los dos logotipos originales. Se revisó la portada en escritorio y móvil.
2. Se incorporaron las fotografías de Marti y de la capacitación de Technosteel a `img/`. Se adaptó el programa presencial del PDF a seis sesiones de una hora, tres individuales y tres grupales. Se omitieron los importes y el PDF.
3. Se creó `package.json` con el nombre interno `la-voluntad-de-vencer`, módulos ES y los scripts de desarrollo, compilación y previsualización. El comando original de instalación fue `npm install astro@6 gsap typescript@5 --no-audit --no-fund`. npm generó el archivo de bloqueo de versiones.
4. Se configuró TypeScript en modo estricto mediante `astro/tsconfigs/strict` y se excluyeron archivos generados, locales y de entorno en `.gitignore`.
5. Se trasladó la página a `src/pages/index.astro`, se dividió en siete componentes y se extrajeron los estilos adaptables a `src/styles/global.css`.
6. Se importaron las imágenes originales con `getImage` de `astro:assets`. Astro genera seis versiones WebP al compilar. El blanco y negro de las fotografías se aplica con CSS.
7. Se añadieron animaciones con GSAP y ScrollTrigger para la palabra Vencer y los títulos. Se respeta la preferencia de movimiento reducido del dispositivo.
8. Se incorporaron apartados desplegables y una vista previa local de la consulta. Se compiló el proyecto y se comprobaron los recursos generados, los enlaces internos y la respuesta del servidor local.

## 4. Dónde editar

| Archivo o carpeta | Contenido |
| --- | --- |
| `src/pages/index.astro` | Título, descripción, orden de las secciones y animaciones |
| `src/components/Cabecera.astro` | Logotipo circular, navegación y botón de contacto |
| `src/components/Portada.astro` | Ilustración, titular y llamada a la acción |
| `src/components/Metodo.astro` | Combat Mindset y sus cuatro pilares |
| `src/components/Programa.astro` | Sesiones, confidencialidad y fotografía de Technosteel |
| `src/components/Perfil.astro` | Trayectoria y fotografía de Marti |
| `src/components/Contacto.astro` | Campos, validación y vista previa del mensaje |
| `src/components/Pie.astro` | Pie de página y enlace al inicio |
| `src/styles/global.css` | Colores, tipografías, distribución y ajustes móviles |
| `img/` | Dos logotipos PNG y cuatro fotografías JPEG originales |
| `node_modules/`, `.astro/` y `dist/` | Dependencias, datos generados y compilación respectivamente |

Para cambiar una foto, reemplaza el archivo en `img/` o actualiza su importación en el componente. Respeta las mayúsculas y minúsculas. Los recortes de portada dependen de las proporciones del logotipo rectangular.

## 5. Probar la versión de producción

Desde la carpeta del proyecto, ejecuta lo siguiente.

```bash
npm run build
npm run preview
```

El primer comando genera `dist/`. El segundo sirve esa compilación en la dirección que indica la terminal. Revisa la navegación, las imágenes, los desplegables y el formulario en escritorio y móvil. Detén la vista previa con **Control + C**. Si editas el código, vuelve a compilar para ver los cambios en la vista previa.

Para un alojamiento estático con integración de GitHub, usa la raíz del repositorio, el comando de compilación `npm run build` y el directorio de salida `dist`. Para una carga manual, publica únicamente el contenido de `dist/`.

**Antes de publicar**, configura la recepción de consultas y prueba el envío. Actualmente el formulario muestra el texto en el navegador, sin guardarlo ni enviarlo. Necesita un servicio de formularios o un backend. Mantén las claves privadas fuera del código del navegador.

## 6. Guardar el código en GitHub

El proyecto ya está vinculado a [Rauletrox/Pagina_la_voluntad_de_crecer](https://github.com/Rauletrox/Pagina_la_voluntad_de_crecer) en la rama `main`. Para subir la configuración inicial de la demo, revisa primero los cambios.

```bash
git status
git add astro.config.mjs .github/workflows/deploy.yml README.md
git diff --cached
git commit -m "Preparar demo de Astro en GitHub Pages"
git push origin main
```

## 7. Mostrar la demo en GitHub Pages

1. Antes de hacer público el repositorio, revisa el historial, las fotografías originales y los datos de contacto. Cualquier persona podrá copiarlos. Volver a privado no elimina las copias externas.
2. En [Settings → General](https://github.com/Rauletrox/Pagina_la_voluntad_de_crecer/settings), abre **Danger Zone → Change repository visibility** y selecciona público si decides compartirlo.
3. En [Settings → Pages](https://github.com/Rauletrox/Pagina_la_voluntad_de_crecer/settings/pages), elige **GitHub Actions** como origen. El flujo ya existe en el proyecto.
4. En [Actions](https://github.com/Rauletrox/Pagina_la_voluntad_de_crecer/actions), selecciona **Demo en GitHub Pages → Run workflow → main** y confirma. Usa este paso cada vez que vuelvas a habilitar Pages. Los nuevos pushes a main mientras el repositorio sea público también activan el flujo.
5. Cuando terminen build y deploy, abre [la demo](https://rauletrox.github.io/Pagina_la_voluntad_de_crecer/). Comprueba las fotos, los desplegables y WhatsApp.
6. Al terminar, vuelve a **Settings → General → Danger Zone** y cambia la visibilidad a privada. En GitHub Free esto retira el sitio. Comprueba la URL en una ventana privada.

El flujo publica únicamente `dist/`. Para simular sus rutas en macOS ejecuta `PAGES_DEMO=true npm run build` y luego `PAGES_DEMO=true npm run preview`. El desarrollo habitual sigue en la raíz. Si renombras el repositorio, actualiza `base` en `astro.config.mjs`.

Reserva Pages para la demostración y revisa las [condiciones de uso](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages) antes de elegir el alojamiento comercial.

## 8. Problemas frecuentes

- **No se encuentra package.json.** Comprueba la carpeta actual con `pwd` y repite el comando `cd` del primer apartado.
- **No se encuentra npm.** Instala Node.js y vuelve a abrir la terminal.
- **No se encuentra astro.** Ejecuta `npm ci` en la raíz y vuelve a arrancar el servidor.
- **El puerto 4321 está ocupado.** Usa la URL alternativa que indica Astro o ejecuta `npm run dev -- --port 4322`.
- **Se ve la maqueta antigua.** Abre la dirección del servidor local y comprueba que estás editando los componentes de `src/`.

## 9. WhatsApp

El número predeterminado es +56 9 4232 4435. Para cambiarlo, configura `PUBLIC_WHATSAPP` en un archivo `.env` en la raíz o en las variables del alojamiento. Usa el número completo con código de país y solo dígitos. Reinicia Astro o vuelve a compilar después de cambiarlo. El número será público en el enlace. Con la variable definida pero vacía, el botón queda desactivado. El texto inicial se edita en `src/components/Contacto.astro`. Cada visitante decide si envía el mensaje desde WhatsApp.
