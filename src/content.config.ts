import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { POZICIJE, SPORTOVI, TIPOVI } from './lib/liste.ts';
import { procitajVideo } from './lib/video.ts';

// Admin prazna polja čuva kao "" ili null.
const opciono = <T extends z.ZodType>(polje: T) =>
  z.preprocess((v) => (v === '' || v === null ? undefined : v), polje.optional());

const igraci = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/igraci' }),
  schema: z.object({
    ime: z.string().min(1),
    sport: z.enum(SPORTOVI).default('Košarka'),
    broj: opciono(z.number().int().min(0).max(99)),
    klub: opciono(z.string()),
    pozicija: opciono(z.enum(POZICIJE)),
    visina: opciono(z.number().int().min(100).max(250)),
    godiste: opciono(z.number().int().min(1940).max(2030)),
    slika: opciono(z.string()),
  }),
});

const snimci = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/snimci' }),
  schema: z.object({
    naslov: z.string().min(1),
    naslovEn: opciono(z.string()),
    igrac: z.string().min(1),
    link: z.string().refine((v) => procitajVideo(v) !== null, {
      message: 'Link nije podržan. Nalepi YouTube, Bunny Stream ili .mp4 link.',
    }),
    datum: z.coerce.date(),
    tip: z.enum(TIPOVI),
    trajanje: opciono(z.string().regex(/^(\d+:)?\d{1,2}:\d{2}$/)),
    kadar: opciono(z.number().min(0).max(100)),
    izdvojen: z.boolean().default(false),
    vertikalan: z.boolean().default(false),
    slika: opciono(z.string()),
  }),
});

export const collections = { igraci, snimci };
