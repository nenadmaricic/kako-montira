import { IME_SAJTA } from '../lib/jezik.ts';
import { saPustanjem } from '../lib/video.ts';

// Klik na snimak otvara plejer preko stranice, a adresa postaje link tog snimka.
// Bez JavaScript-a isti link vodi na zasebnu stranicu snimka.
const dialog = document.querySelector<HTMLDialogElement>('#plejer')!;
const ekran = dialog.querySelector<HTMLElement>('.plejer-ekran')!;
const stranica = location.pathname;
const naslovStranice = document.title;

function otvori(link: HTMLAnchorElement) {
  const { snimak, src = '', naslov = '', igrac = '', vertikalan } = link.dataset;
  let plejer: HTMLIFrameElement | HTMLVideoElement;
  if (snimak === 'iframe') {
    plejer = document.createElement('iframe');
    plejer.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    plejer.allowFullscreen = true;
    plejer.referrerPolicy = 'strict-origin-when-cross-origin';
    plejer.title = naslov;
    plejer.src = saPustanjem(src);
  } else {
    plejer = document.createElement('video');
    plejer.controls = plejer.autoplay = plejer.playsInline = true;
    plejer.src = src;
  }
  ekran.replaceChildren(plejer);
  ekran.classList.toggle('vertikalan', vertikalan !== undefined);
  dialog.querySelector('#plejer-naslov')!.textContent = naslov;
  dialog.querySelector('#plejer-igrac')!.textContent = igrac;
  document.title = `${naslov}, ${igrac} | ${IME_SAJTA}`;
  if (!dialog.open) dialog.showModal();
}

document.addEventListener('click', (e) => {
  const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-snimak]');
  if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  history.pushState(null, '', link.href);
  otvori(link);
});

dialog.querySelector('[data-zatvori]')!.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  ekran.replaceChildren();
  document.title = naslovStranice;
  // Zatvoreno dugmetom ili tasterom Esc: vrati adresu stranice. Kod dugmeta "nazad" adresa je već vraćena.
  if (location.pathname !== stranica) history.back();
});

addEventListener('popstate', () => {
  if (location.pathname === stranica) {
    if (dialog.open) dialog.close();
    return;
  }
  const link = [...document.querySelectorAll<HTMLAnchorElement>('a[data-snimak]')].find((a) => a.pathname === location.pathname);
  if (link) otvori(link);
  else location.reload();
});

document.addEventListener('click', async (e) => {
  const dugme = (e.target as Element).closest<HTMLButtonElement>('[data-kopiraj]');
  if (!dugme || dugme.dataset.tekst) return;
  const { uspeh = '', greska = '' } = dugme.dataset;
  dugme.dataset.tekst = dugme.textContent;
  try {
    await navigator.clipboard.writeText(location.origin + location.pathname);
    dugme.textContent = uspeh;
  } catch {
    dugme.textContent = greska;
  }
  setTimeout(() => {
    dugme.textContent = dugme.dataset.tekst!;
    delete dugme.dataset.tekst;
  }, 2000);
});
