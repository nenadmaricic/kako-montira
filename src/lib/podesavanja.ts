import podaci from '../content/podesavanja.json';

// Admin izostavlja prazna polja, zato su sva opciona.
export const podesavanja: {
  naslov?: string;
  opis?: string;
  naslovEn?: string;
  opisEn?: string;
  email?: string;
  telefon?: string;
  instagram?: string;
  youtube?: string;
  probniPodaci?: boolean;
} = podaci;
