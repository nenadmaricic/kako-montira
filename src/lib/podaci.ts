import { getCollection, type CollectionEntry } from 'astro:content';
import type { Jezik } from './jezik.ts';
import { podesavanja } from './podesavanja.ts';
import { SPORTOVI } from './liste.ts';
import { procitajVideo, type Video } from './video.ts';

export type Igrac = CollectionEntry<'igraci'>;
export interface Snimak {
  id: string;
  podaci: CollectionEntry<'snimci'>['data'];
  igrac: Igrac;
  video: Video;
}

/** Dodaje osnovnu putanju sajta (npr. /ssporthighlights) na lokalne linkove. */
export const url = (putanja: string): string =>
  putanja.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + putanja : putanja;

/** Putanja stranice na datom jeziku: srpski je na /, engleski na /en/. */
export const put = (putanja: string, jezik: Jezik): string => url((jezik === 'en' ? '/en' : '') + putanja);

const pocetakEn = url('/en/');
export const jezikStranice = (adresa: URL): Jezik => (adresa.pathname.startsWith(pocetakEn) ? 'en' : 'sr');

export const instagramIme = (): string | undefined => podesavanja.instagram?.replace(/^@/, '') || undefined;

/** Za getStaticPaths: srpska verzija nema prefiks. */
export const PREFIKSI = [undefined, 'en'] as const;

export const naslovSnimka = (s: Snimak, jezik: Jezik): string => (jezik === 'en' && s.podaci.naslovEn) || s.podaci.naslov;

/** Atributi linka koji otvara plejer (vidi scripts/plejer.ts). */
export const vezaSnimka = (s: Snimak, jezik: Jezik) => ({
  href: put(`/snimci/${s.id}/`, jezik),
  'data-snimak': s.video.vrsta,
  'data-src': s.video.src,
  'data-naslov': naslovSnimka(s, jezik),
  'data-igrac': s.igrac.data.ime,
  'data-vertikalan': s.video.vertikalan ? '' : undefined,
});

/** "Vuk Krivokapić" -> ["Vuk", "Krivokapić"], za prikaz sa velikim prezimenom. */
export const deloviImena = (ime: string): [string, string] => {
  const i = ime.lastIndexOf(' ');
  return i < 0 ? ['', ime] : [ime.slice(0, i), ime.slice(i + 1)];
};

export async function sviIgraci(): Promise<Igrac[]> {
  const igraci = await getCollection('igraci');
  return igraci.sort((a, b) => a.data.ime.localeCompare(b.data.ime, 'sr-Latn'));
}

/** Redni broj sličice: album ide po sportovima, a unutar sporta po imenu. */
export async function brojeviUAlbumu(): Promise<Map<string, number>> {
  const igraci = await sviIgraci();
  return new Map(SPORTOVI.flatMap((sport) => igraci.filter((i) => i.data.sport === sport)).map((i, n) => [i.id, n + 1]));
}

/** Svi snimci, najnoviji prvi. */
export async function sviSnimci(): Promise<Snimak[]> {
  const igraci = new Map((await getCollection('igraci')).map((i) => [i.id, i]));
  const rezultat: Snimak[] = [];
  for (const { id, data } of await getCollection('snimci')) {
    const igrac = igraci.get(data.igrac);
    if (!igrac) {
      // Obrisan igrač ne sme da zaustavi objavljivanje ostatka sajta.
      console.warn(`Snimak "${id}" je preskočen: igrač "${data.igrac}" ne postoji.`);
      continue;
    }
    const video = procitajVideo(data.link)!;
    rezultat.push({
      id,
      podaci: data,
      igrac,
      video: {
        ...video,
        src: url(video.src),
        slika: data.slika ? url(data.slika) : video.slika,
        velika: data.slika ? undefined : video.velika,
        vertikalan: video.vertikalan || data.vertikalan,
      },
    });
  }
  return rezultat.sort((a, b) => +b.podaci.datum - +a.podaci.datum || a.id.localeCompare(b.id));
}

const oblik = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } as const;
const format = { sr: new Intl.DateTimeFormat('sr-Latn-RS', oblik), en: new Intl.DateTimeFormat('en-GB', oblik) };
export const datum = (d: Date, jezik: Jezik): string => format[jezik].format(d);
