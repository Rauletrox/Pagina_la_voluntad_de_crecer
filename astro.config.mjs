import { defineConfig } from 'astro/config';

const demo = process.env.PAGES_DEMO === 'true';

export default defineConfig({
  site: demo ? 'https://rauletrox.github.io' : undefined,
  base: demo ? '/Pagina_la_voluntad_de_crecer/' : '/',
});
