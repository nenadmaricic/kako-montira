// YouTube za starije snimke nema veliku sliku, već vraća sivu sličicu širine 120. Tada se uzima manja.
for (const slika of document.querySelectorAll<HTMLImageElement>('img[data-rezerva]')) {
  const proveri = () => {
    if (slika.naturalWidth > 120 || !slika.dataset.rezerva) return;
    slika.src = slika.dataset.rezerva;
    delete slika.dataset.rezerva;
    slika.classList.add('sa-snimka');
  };
  if (slika.complete) proveri();
  slika.addEventListener('load', proveri);
  slika.addEventListener('error', proveri);
}

// Trake sa strelicama
for (const red of document.querySelectorAll<HTMLElement>('.red')) {
  const traka = red.querySelector<HTMLElement>('.traka')!;
  const strelice = red.querySelector<HTMLElement>('.strelice')!;
  const dugmad = [...strelice.querySelectorAll('button')];
  const osvezi = () => {
    const kraj = traka.scrollWidth - traka.clientWidth;
    strelice.hidden = kraj < 8;
    dugmad[0].disabled = traka.scrollLeft < 8;
    dugmad[1].disabled = traka.scrollLeft > kraj - 8;
  };
  for (const d of dugmad) d.addEventListener('click', () => traka.scrollBy({ left: Number(d.dataset.smer) * traka.clientWidth * 0.8, behavior: 'smooth' }));
  traka.addEventListener('scroll', osvezi, { passive: true });
  new ResizeObserver(osvezi).observe(traka);
}

// Klizač na početnoj
const klizac = document.querySelector<HTMLElement>('.klizac');
const izbor = klizac?.querySelector<HTMLElement>('.klizac-izbor');
if (klizac && izbor) {
  const kadrovi = [...klizac.querySelectorAll<HTMLElement>('.kadar')];
  const dugmad = [...izbor.querySelectorAll<HTMLButtonElement>('[data-kadar]')];
  const pauza = izbor.querySelector<HTMLButtonElement>('.pauza')!;
  const plejer = document.querySelector<HTMLDialogElement>('#plejer')!;
  const TRAJE = 7000;
  let trenutni = 0;
  let proslo = 0;
  let ranije = performance.now();
  let stoji = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const prikazi = (novi: number) => {
    trenutni = (novi + kadrovi.length) % kadrovi.length;
    proslo = 0;
    kadrovi.forEach((k, i) => {
      k.classList.toggle('aktivan', i === trenutni);
      k.inert = i !== trenutni;
    });
    dugmad.forEach((d, i) => {
      if (i === trenutni) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
      d.style.setProperty('--napredak', '0');
    });
  };
  const oznaciPauzu = () => {
    izbor.classList.toggle('stoji', stoji);
    pauza.setAttribute('aria-label', (stoji ? pauza.dataset.nastavi : pauza.dataset.pauza)!);
  };
  const korak = (sada: number) => {
    // Ne smenjuje dok neko čita, bira tastaturom ili gleda snimak.
    if (!stoji && !plejer.open && !klizac.matches(':hover') && !klizac.querySelector(':focus-visible')) {
      proslo += Math.min(sada - ranije, 100);
      if (proslo >= TRAJE) prikazi(trenutni + 1);
      dugmad[trenutni].style.setProperty('--napredak', String(proslo / TRAJE));
    }
    ranije = sada;
    requestAnimationFrame(korak);
  };
  dugmad.forEach((d, i) => d.addEventListener('click', () => prikazi(i)));
  pauza.addEventListener('click', () => {
    stoji = !stoji;
    oznaciPauzu();
  });
  izbor.hidden = false;
  oznaciPauzu();
  requestAnimationFrame(korak);
}

// Sličice se naginju za mišem, a folija se preliva. Na dodir i uz smanjene animacije ostaju mirne.
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  for (const s of document.querySelectorAll<HTMLElement>('.slicica')) {
    const okvir = s.parentElement!;
    const postavi = (x: number, y: number) => {
      s.style.setProperty('--x', x.toFixed(3));
      s.style.setProperty('--y', y.toFixed(3));
    };
    okvir.addEventListener('pointermove', (e) => {
      const r = okvir.getBoundingClientRect();
      postavi(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    });
    okvir.addEventListener('pointerleave', () => postavi(0, 0));
  }
}
