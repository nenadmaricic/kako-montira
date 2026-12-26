import podaci from '../content/podesavanja.json';

// Admin izostavlja prazna polja, zato su sva opciona.
export const podesavanja: {
  naslov?: string;
  opis?: string;
  email?: string;
  instagram?: string;
  probniPodaci?: boolean;
} = podaci;
