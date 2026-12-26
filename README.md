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

Esta parte es opcional. El proyecto se creó localmente y aún no tiene repositorio Git. Para conservar las fotografías originales en privado, crea un repositorio privado vacío en GitHub, sin inicializar archivos. Instala Git e inicia sesión cuando GitHub lo solicite. Desde la raíz del proyecto, ejecuta lo siguiente.

```bash
git init -b main
git add .gitignore README.md package.json package-lock.json tsconfig.json src img
git status
```

Revisa la lista antes de continuar. Se incluyen las imágenes originales y se dejan fuera las capturas y la maqueta HTML. Sustituye USUARIO y REPOSITORIO por los datos reales.

```bash
git commit -m "Crear sitio de La Voluntad de Vencer con Astro"
git remote add origin https://github.com/USUARIO/REPOSITORIO.git
git push -u origin main
```

Subir el código a GitHub y publicar la web son pasos independientes.

## 7. Compatibilidad con GitHub Pages

La salida estática es compatible técnicamente. GitHub limita el uso de Pages como alojamiento gratuito para operar negocios en línea o sitios cuya finalidad principal sea facilitar transacciones comerciales. Para esta web de captación de clientes recomiendo guardar el código en GitHub y elegir un alojamiento que admita el uso comercial previsto.

Si se utiliza Pages para una presentación de proyecto permitida, sigue la [guía oficial de Astro](https://docs.astro.build/en/guides/deploy/github/) y las [condiciones de GitHub Pages](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages). Estos pasos no se han aplicado al proyecto local.

1. Para una URL del tipo `https://USUARIO.github.io/REPOSITORIO/`, crea `astro.config.mjs` en la raíz con el ejemplo siguiente. Sustituye ambos marcadores y conserva la capitalización del repositorio.

   ```js
   import { defineConfig } from 'astro/config';

   export default defineConfig({
     site: 'https://USUARIO.github.io',
     base: '/REPOSITORIO',
   });
   ```

2. Si el sitio se sirve en la raíz de un dominio propio o en `https://USUARIO.github.io/`, usa esa dirección en `site` y omite `base`.
3. Crea `.github/workflows/deploy.yml` con el flujo oficial enlazado arriba. Comprueba que la rama sea `main`. En GitHub abre **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. Añade ambos archivos con `git add astro.config.mjs .github/workflows/deploy.yml`, crea un commit y ejecuta `git push`. Revisa el resultado en **Actions** y comprueba las imágenes y los estilos en la URL publicada.

## 8. Problemas frecuentes

- **No se encuentra package.json.** Comprueba la carpeta actual con `pwd` y repite el comando `cd` del primer apartado.
- **No se encuentra npm.** Instala Node.js y vuelve a abrir la terminal.
- **No se encuentra astro.** Ejecuta `npm ci` en la raíz y vuelve a arrancar el servidor.
- **El puerto 4321 está ocupado.** Usa la URL alternativa que indica Astro o ejecuta `npm run dev -- --port 4322`.
- **Se ve la maqueta antigua.** Abre la dirección del servidor local y comprueba que estás editando los componentes de `src/`.

## 9. WhatsApp

El número predeterminado es +56 9 4232 4435. Para cambiarlo, configura `PUBLIC_WHATSAPP` en un archivo `.env` en la raíz o en las variables del alojamiento. Usa el número completo con código de país y solo dígitos. Reinicia Astro o vuelve a compilar después de cambiarlo. El número será público en el enlace. Con la variable definida pero vacía, el botón queda desactivado. El texto inicial se edita en `src/components/Contacto.astro`. Cada visitante decide si envía el mensaje desde WhatsApp.
