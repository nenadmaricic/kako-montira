// Iste vrednosti moraju da stoje i u public/admin/config.yml (proverava test/admin.test.ts).
export const SPORTOVI = ['Košarka', 'Fudbal', 'Rukomet', 'Vaterpolo', 'Odbojka', 'Tenis', 'Boks', 'Drugo'] as const;
// Prvih pet je za košarku, ostale za fudbal i druge sportove.
export const POZICIJE = ['Plejmejker', 'Bek šuter', 'Krilo', 'Krilni centar', 'Centar', 'Golman', 'Odbrana', 'Vezni red', 'Napad'] as const;
export const TIPOVI = ['Highlights', 'Najbolji trenuci', 'Mixtape', 'Utakmica', 'Sezona'] as const;
export type Tip = (typeof TIPOVI)[number];
export type Pozicija = (typeof POZICIJE)[number];
