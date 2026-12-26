// Kopira Sveltia CMS u public/admin/cms, da admin ne zavisi od spoljnog CDN-a.
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const izvor = fileURLToPath(new URL('../node_modules/@sveltia/cms/dist', import.meta.url));
const cilj = fileURLToPath(new URL('../public/admin/cms', import.meta.url));

rmSync(cilj, { recursive: true, force: true });
cpSync(izvor, cilj, { recursive: true, filter: (putanja) => !/\.(map|mjs)$/.test(putanja) });
