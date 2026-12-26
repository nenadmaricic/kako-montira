import { getCollection, type CollectionEntry } from 'astro:content';
import type { Jezik } from './jezik.ts';
import { procitajVideo, type Video } from './video.ts';

export type Igrac = CollectionEntry<'igraci'>;
export interface Snimak {
  id: string;
  podaci: CollectionEntry<'snimci'>['data'];
  igrac: Igrac;
  video: Video;
}

/** Dodaje osnovnu putanju sajta (npr. /kako-montira) na lokalne linkove. */
export const url = (putanja: string): string =>
  putanja.startsWith('/') ? import.meta.env.BASE_URL.replace(/\/$/, '') + putanja : putanja;

/** Putanja stranice na datom jeziku: srpski je na /, engleski na /en/. */
export const put = (putanja: string, jezik: Jezik): string => url((jezik === 'en' ? '/en' : '') + putanja);

const pocetakEn = url('/en/');
export const jezikStranice = (adresa: URL): Jezik => (adresa.pathname.startsWith(pocetakEn) ? 'en' : 'sr');

/** Za getStaticPaths: srpska verzija nema prefiks. */
export const PREFIKSI = [undefined, 'en'] as const;

export const naslovSnimka = (s: Snimak, jezik: Jezik): string => (jezik === 'en' && s.podaci.naslovEn) || s.podaci.naslov;

export async function sviIgraci(): Promise<Igrac[]> {
  const igraci = await getCollection('igraci');
  return igraci.sort((a, b) => a.data.ime.localeCompare(b.data.ime, 'sr-Latn'));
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
        vertikalan: video.vertikalan || data.vertikalan,
      },
    });
  }
  return rezultat.sort((a, b) => +b.podaci.datum - +a.podaci.datum || a.id.localeCompare(b.id));
}

const oblik = { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' } as const;
const format = { sr: new Intl.DateTimeFormat('sr-Latn-RS', oblik), en: new Intl.DateTimeFormat('en-GB', oblik) };
export const datum = (d: Date, jezik: Jezik): string => format[jezik].format(d);
