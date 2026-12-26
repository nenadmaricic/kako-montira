import { getCollection, type CollectionEntry } from 'astro:content';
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

const format = new Intl.DateTimeFormat('sr-Latn-RS', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const datum = (d: Date): string => format.format(d);
