import podaci from '../content/podesavanja.json';

// Admin izostavlja prazna polja, zato su sva opciona.
export const podesavanja: {
  glavnaSlika?: string;
  naslov?: string;
  opis?: string;
  naslovIstaknut?: string;
  naslovEn?: string;
  naslovIstaknutEn?: string;
  brojGodina?: string;
  brojProjekata?: string;
  brojSportista?: string;
  opisEn?: string;
  email?: string;
  telefon?: string;
  instagram?: string;
  viber?: string;
  youtube?: string;
  probniPodaci?: boolean;
} = podaci;
