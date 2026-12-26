// Iste vrednosti moraju da stoje i u public/admin/config.yml (proverava test/admin.test.ts).
export const POZICIJE = ['Plejmejker', 'Bek šuter', 'Krilo', 'Krilni centar', 'Centar'] as const;
export const TIPOVI = ['Mixtape', 'Utakmica', 'Sezona'] as const;
export type Pozicija = (typeof POZICIJE)[number];
