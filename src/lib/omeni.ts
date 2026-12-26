import podaci from '../content/omeni.json';
import type { Jezik } from './jezik.ts';

// Admin izostavlja prazna polja, zato su sva opciona. Polje sa nastavkom En je engleski prevod.
interface Stavka { naziv?: string; nazivEn?: string }
interface Film extends Stavka { nagrada?: string; nagradaEn?: string; opis?: string; opisEn?: string; imdb?: string; vest?: string }
const izvor: {
  ime?: string;
  slika?: string;
  iskustvo?: string;
  iskustvoEn?: string;
  uvod?: string;
  uvodEn?: string;
  filmovi?: Film[];
  oblasti?: Stavka[];
  saradnja?: Stavka[];
} = podaci;

/** Podaci o montažeru na datom jeziku. Bez engleskog prevoda ostaje srpski tekst. */
export const oMeni = (jezik: Jezik) => {
  const biraj = (sr?: string, en?: string): string | undefined => (jezik === 'en' && en) || sr || undefined;
  const nazivi = (lista: Stavka[] = []) => lista.map((s) => biraj(s.naziv, s.nazivEn)).filter((n) => n !== undefined);
  return {
    ime: izvor.ime || undefined,
    slika: izvor.slika || undefined,
    iskustvo: biraj(izvor.iskustvo, izvor.iskustvoEn),
    uvod: biraj(izvor.uvod, izvor.uvodEn),
    filmovi: (izvor.filmovi ?? []).map((f) => ({
      naziv: biraj(f.naziv, f.nazivEn),
      nagrada: biraj(f.nagrada, f.nagradaEn),
      opis: biraj(f.opis, f.opisEn),
      imdb: f.imdb || undefined,
      vest: f.vest || undefined,
    })),
    oblasti: nazivi(izvor.oblasti),
    saradnja: nazivi(izvor.saradnja),
  };
};
