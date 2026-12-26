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

// Prvi ekran: izdvojeni radovi se smenjuju u pozadini
const klizac = document.querySelector<HTMLElement>('.klizac');
const pauza = klizac?.querySelector<HTMLButtonElement>('.pauza');
const stavke = [...(klizac?.querySelectorAll<HTMLElement>('.stavka') ?? [])];
const kadrovi = [...(klizac?.querySelectorAll<HTMLElement>('.kadar') ?? [])];
if (klizac && pauza && stavke.length > 1 && kadrovi.length === stavke.length) {
  const program = klizac.querySelector<HTMLElement>('.program')!;
  const plejer = document.querySelector<HTMLDialogElement>('#plejer')!;
  const TRAJE = 7000;
  let trenutni = 0;
  let proslo = 0;
  let ranije = performance.now();
  let stoji = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const prikazi = (novi: number) => {
    trenutni = novi % stavke.length;
    proslo = 0;
    for (const red of [kadrovi, stavke]) red.forEach((el, i) => el.classList.toggle('aktivan', i === trenutni));
    stavke.forEach((s) => s.style.setProperty('--napredak', '0'));
  };
  const oznaciPauzu = () => {
    program.classList.toggle('stoji', stoji);
    pauza.setAttribute('aria-label', (stoji ? pauza.dataset.nastavi : pauza.dataset.pauza)!);
  };
  const korak = (sada: number) => {
    // Ne smenjuje dok neko bira ili gleda snimak.
    if (!stoji && !plejer.open && !program.matches(':hover') && !program.querySelector(':focus-visible')) {
      proslo += Math.min(sada - ranije, 100);
      if (proslo >= TRAJE) prikazi(trenutni + 1);
      stavke[trenutni].style.setProperty('--napredak', String(proslo / TRAJE));
    }
    ranije = sada;
    requestAnimationFrame(korak);
  };
  stavke.forEach((s, i) => {
    s.addEventListener('pointerenter', () => prikazi(i));
    s.addEventListener('focus', () => prikazi(i));
  });
  pauza.addEventListener('click', () => {
    stoji = !stoji;
    oznaciPauzu();
  });
  pauza.hidden = false;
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
