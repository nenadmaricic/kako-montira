import { brojSnimaka } from '../lib/jezik.ts';

const forma = document.querySelector<HTMLFormElement>('#filter-snimaka')!;
const lista = document.querySelector<HTMLElement>('.mreza-snimaka')!;
const kartice = [...lista.querySelectorAll<HTMLElement>('.snimak')];
const broj = document.querySelector('#broj-snimaka')!;
const prazno = document.querySelector<HTMLElement>('#nema-snimaka')!;
const POLJA = ['tip', 'sport', 'red'] as const;

// "Aktuelno" su snimci iz poslednjih šest meseci, računato na dan posete.
const granica = new Date();
granica.setMonth(granica.getMonth() - 6);
const odDatuma = granica.toISOString().slice(0, 10);
const jeAktuelan = (k: HTMLElement) => k.dataset.datum! >= odDatuma;

function primeni() {
  const izbor = new FormData(forma);
  const [tip, sport, red] = POLJA.map((p) => String(izbor.get(p) ?? ''));
  let vidljivih = 0;
  for (const k of kartice) {
    const poTipu = !tip || (tip === 'aktuelno' ? jeAktuelan(k) : k.dataset.tip === tip);
    k.hidden = !(poTipu && (!sport || k.dataset.sport === sport));
    if (!k.hidden) vidljivih++;
  }
  // Kartice sa servera već stoje od najnovije ka najstarijoj.
  lista.append(...(red === 'najstarije' ? kartice.toReversed() : kartice));
  broj.textContent = brojSnimaka(vidljivih, document.documentElement.lang === 'en' ? 'en' : 'sr');
  prazno.hidden = vidljivih > 0;

  const upit = new URLSearchParams();
  for (const p of POLJA) if (izbor.get(p)) upit.set(p, String(izbor.get(p)));
  history.replaceState(null, '', location.pathname + (upit.size ? `?${upit}` : ''));
}

const aktuelno = forma.querySelector<HTMLInputElement>('[value="aktuelno"]')!;
aktuelno.closest('label')!.hidden = !kartice.some(jeAktuelan);

const pocetno = new URLSearchParams(location.search);
for (const p of POLJA) {
  const vrednost = pocetno.get(p) ?? '';
  for (const el of forma.querySelectorAll<HTMLInputElement | HTMLOptionElement>(`[name="${p}"], [name="${p}"] option`)) {
    if (el instanceof HTMLOptionElement) el.selected = el.value === vrednost;
    else if (el instanceof HTMLInputElement) el.checked = el.value === vrednost;
  }
  // Nepoznata vrednost u adresi ne sme da ostavi prazan izbor.
  const polje = forma.elements.namedItem(p);
  if (polje instanceof RadioNodeList && !new FormData(forma).has(p)) (polje[0] as HTMLInputElement).checked = true;
  if (polje instanceof HTMLSelectElement && polje.selectedIndex < 0) polje.selectedIndex = 0;
}
forma.hidden = false;
forma.addEventListener('change', primeni);
forma.addEventListener('submit', (e) => e.preventDefault());
prazno.querySelector('button')!.addEventListener('click', () => {
  forma.reset();
  primeni();
  forma.querySelector('input')!.focus();
});
primeni();
