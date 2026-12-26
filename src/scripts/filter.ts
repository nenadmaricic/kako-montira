import { brojIgraca } from '../lib/jezik.ts';
import { zaPretragu } from '../lib/tekst.ts';

const forma = document.querySelector<HTMLFormElement>('#filter')!;
const kartice = [...document.querySelectorAll<HTMLElement>('.igrac')];
const strane = [...document.querySelectorAll<HTMLElement>('.strana')];
const broj = document.querySelector('#broj-igraca')!;
const prazno = document.querySelector<HTMLElement>('#nema-igraca')!;
const POLJA = ['ime', 'sport', 'pozicija', 'klub'] as const;
const polje = (ime: string) => forma.elements.namedItem(ime) as HTMLInputElement | HTMLSelectElement;

function primeni() {
  const ime = zaPretragu(polje('ime').value);
  const sport = polje('sport').value;
  const pozicija = polje('pozicija').value;
  const klub = polje('klub').value;
  let vidljivih = 0;
  for (const k of kartice) {
    const d = k.dataset;
    k.hidden = !(d.ime!.includes(ime) && (!sport || d.sport === sport) && (!pozicija || d.pozicija === pozicija) && (!klub || d.klub === klub));
    if (!k.hidden) vidljivih++;
  }
  for (const s of strane) s.hidden = !s.querySelector('.igrac:not([hidden])');
  broj.textContent = brojIgraca(vidljivih, document.documentElement.lang === 'en' ? 'en' : 'sr');
  prazno.hidden = vidljivih > 0;

  // Filter ostaje u adresi, pa se vraća posle povratka sa profila i može da se podeli.
  const upit = new URLSearchParams();
  for (const p of POLJA) if (polje(p).value) upit.set(p, polje(p).value);
  history.replaceState(null, '', location.pathname + (upit.size ? `?${upit}` : ''));
}

const pocetno = new URLSearchParams(location.search);
for (const p of POLJA) {
  polje(p).value = pocetno.get(p) ?? '';
  if ((polje(p) as HTMLSelectElement).selectedIndex === -1) polje(p).value = '';
}
forma.hidden = false;
forma.addEventListener('input', primeni);
forma.addEventListener('submit', (e) => e.preventDefault());
prazno.querySelector('button')!.addEventListener('click', () => {
  forma.reset();
  primeni();
  polje('ime').focus();
});
primeni();
