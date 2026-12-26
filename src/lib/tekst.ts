/** "Đorđe Šabić" i "djordje sabic" daju isti rezultat, da pretraga radi i bez naših slova. */
export function zaPretragu(tekst: string): string {
  return tekst
    .toLowerCase()
    .replaceAll('đ', 'dj')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 1 snimak, 2 snimka, 5 snimaka, 21 snimak... */
export function mnozina(broj: number, jedan: string, dva: string, pet: string): string {
  const j = broj % 10;
  const d = broj % 100;
  if (j === 1 && d !== 11) return `${broj} ${jedan}`;
  if (j >= 2 && j <= 4 && (d < 12 || d > 14)) return `${broj} ${dva}`;
  return `${broj} ${pet}`;
}
