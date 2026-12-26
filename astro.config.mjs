import { defineConfig } from 'astro/config';

// Za sopstveni domen: promeni `site` i postavi `base` na '/'.
export default defineConfig({
  site: 'https://nenadmaricic.github.io',
  base: '/kako-montira',
  trailingSlash: 'always',
});
