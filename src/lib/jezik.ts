import type { Tip } from './liste.ts';
import { mnozina } from './tekst.ts';

export const JEZICI = ['sr', 'en'] as const;
export type Jezik = (typeof JEZICI)[number];

const sr = {
  snimci: 'Snimci',
  igraci: 'Igrači',
  kontakt: 'Kontakt',
  glavniMeni: 'Glavni meni',
  preskoci: 'Preskoči na sadržaj',
  drugiJezik: 'English',
  probno: 'Probna verzija: igrači, klubovi i snimci su izmišljeni.',
  verzija: 'Verzija',
  kopiraj: 'Kopiraj link',
  kopirano: 'Link je kopiran',
  kopirajRucno: 'Kopiraj iz adrese',
  zatvori: 'Zatvori',
  najnoviji: 'Najnoviji snimci',
  pusti: 'Pusti snimak',
  izdvojeno: 'Izdvojeni snimci',
  pauza: 'Zaustavi smenjivanje',
  nastavi: 'Nastavi smenjivanje',
  nazad: 'Nazad',
  napred: 'Napred',
  sviSnimci: 'Svi snimci',
  sviIgraci: 'Svi igrači',
  ime: 'Ime',
  sport: 'Sport',
  pozicija: 'Pozicija',
  klub: 'Klub',
  visina: 'Visina',
  godiste: 'Godište',
  broj: 'Broj',
  sviSportovi: 'Svi sportovi',
  svePozicije: 'Sve pozicije',
  sviKlubovi: 'Svi klubovi',
  nemaIgraca: 'Nema igrača za ovaj izbor.',
  ponisti: 'Poništi filtere',
  nemaSnimaka: 'Još nema snimaka.',
  nemaZaIzbor: 'Nema snimaka za ovaj izbor.',
  sve: 'Sve',
  aktuelno: 'Aktuelno',
  vrsta: 'Vrsta snimka',
  redosled: 'Redosled',
  najnovije: 'Najnovije prvo',
  najstarije: 'Najstarije prvo',
  josSnimaka: 'Još snimaka',
  opisIgraca: 'svi snimci na jednom mestu.',
  mejl: 'Mejl',
  kontaktUskoro: 'Kontakt podaci uskoro stižu.',
};

const en: typeof sr = {
  snimci: 'Videos',
  igraci: 'Players',
  kontakt: 'Contact',
  glavniMeni: 'Main menu',
  preskoci: 'Skip to content',
  drugiJezik: 'Srpski',
  probno: 'Demo version: players, clubs and videos are made up.',
  verzija: 'Version',
  kopiraj: 'Copy link',
  kopirano: 'Link copied',
  kopirajRucno: 'Copy it from the address bar',
  zatvori: 'Close',
  najnoviji: 'Latest videos',
  pusti: 'Play video',
  izdvojeno: 'Featured videos',
  pauza: 'Pause slideshow',
  nastavi: 'Resume slideshow',
  nazad: 'Back',
  napred: 'Forward',
  sviSnimci: 'All videos',
  sviIgraci: 'All players',
  ime: 'Name',
  sport: 'Sport',
  pozicija: 'Position',
  klub: 'Club',
  visina: 'Height',
  godiste: 'Born',
  broj: 'Number',
  sviSportovi: 'All sports',
  svePozicije: 'All positions',
  sviKlubovi: 'All clubs',
  nemaIgraca: 'No players match these filters.',
  ponisti: 'Clear filters',
  nemaSnimaka: 'No videos yet.',
  nemaZaIzbor: 'No videos match these filters.',
  sve: 'All',
  aktuelno: 'Recent',
  vrsta: 'Type',
  redosled: 'Order',
  najnovije: 'Newest first',
  najstarije: 'Oldest first',
  josSnimaka: 'More videos',
  opisIgraca: 'all videos in one place.',
  mejl: 'Email',
  kontaktUskoro: 'Contact details are coming soon.',
};

export const TEKST = { sr, en };

// Sport, pozicija i tip se u podacima čuvaju na srpskom. Test proverava da svaka vrednost ima prevod.
export const PREVOD: Record<string, string> = {
  Košarka: 'Basketball',
  Fudbal: 'Football',
  Rukomet: 'Handball',
  Vaterpolo: 'Water polo',
  Odbojka: 'Volleyball',
  Tenis: 'Tennis',
  Boks: 'Boxing',
  Drugo: 'Other',
  Plejmejker: 'Point guard',
  'Bek šuter': 'Shooting guard',
  Krilo: 'Small forward',
  'Krilni centar': 'Power forward',
  Centar: 'Center',
  Golman: 'Goalkeeper',
  Odbrana: 'Defender',
  'Vezni red': 'Midfielder',
  Napad: 'Forward',
  Highlights: 'Highlights',
  'Najbolji trenuci': 'Best moments',
  Mixtape: 'Mixtape',
  Utakmica: 'Game',
  Sezona: 'Season',
};

/** Natpisi na dugmadima filtera, u množini. */
export const NAZIV_GRUPE: Record<Jezik, Record<Tip, string>> = {
  sr: { Highlights: 'Highlights', 'Najbolji trenuci': 'Najbolji trenuci', Mixtape: 'Mixtape', Utakmica: 'Cele utakmice', Sezona: 'Sezone' },
  en: { Highlights: 'Highlights', 'Najbolji trenuci': 'Best moments', Mixtape: 'Mixtapes', Utakmica: 'Full games', Sezona: 'Seasons' },
};

export const prevedi = (vrednost: string, jezik: Jezik): string => (jezik === 'en' ? (PREVOD[vrednost] ?? vrednost) : vrednost);

export const brojIgraca = (n: number, jezik: Jezik): string =>
  jezik === 'en' ? `${n} ${n === 1 ? 'player' : 'players'}` : mnozina(n, 'igrač', 'igrača', 'igrača');

export const brojSnimaka = (n: number, jezik: Jezik): string =>
  jezik === 'en' ? `${n} ${n === 1 ? 'video' : 'videos'}` : mnozina(n, 'snimak', 'snimka', 'snimaka');
