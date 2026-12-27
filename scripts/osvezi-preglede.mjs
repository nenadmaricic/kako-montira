// Upisuje broj pregleda YouTube snimaka u src/content/pregledi.json. Od toga zavisi red "Najgledaniji snimci".
// Pokretanje: npm run pregledi
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { procitajVideo } from '../src/lib/video.ts';

const folder = new URL('../src/content/snimci/', import.meta.url);
const izlaz = new URL('../src/content/pregledi.json', import.meta.url);
const pregledi = JSON.parse(readFileSync(izlaz, 'utf8'));
const red = readdirSync(folder).filter((f) => f.endsWith('.json'));
let neuspelih = 0;

await Promise.all(Array.from({ length: 6 }, async () => {
  for (let fajl = red.pop(); fajl; fajl = red.pop()) {
    const { link } = JSON.parse(readFileSync(new URL(fajl, folder), 'utf8'));
    const id = procitajVideo(link)?.src.match(/youtube-nocookie\.com\/embed\/([\w-]+)/)?.[1];
    if (!id) continue;
    const strana = await fetch(`https://www.youtube.com/watch?v=${id}`, { headers: { 'accept-language': 'en', cookie: 'SOCS=CAI' } }).then((o) => o.text()).catch(() => '');
    const broj = strana.match(/"viewCount":"(\d+)"/)?.[1];
    // Bez odgovora ostaje stari broj.
    if (broj) pregledi[fajl.replace('.json', '')] = Number(broj);
    else neuspelih++;
  }
}));

writeFileSync(izlaz, JSON.stringify(Object.fromEntries(Object.entries(pregledi).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
console.log(`Upisano: ${Object.keys(pregledi).length}, bez odgovora: ${neuspelih}`);
