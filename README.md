# SSportHighlights

Album sportskih video montaža, složen po igraču. Sajt: https://nenadmaricic.github.io/ssporthighlights/

## Pokretanje na računaru

Potreban je Node 22.18 ili noviji.

```sh
npm install
npm run dev      # http://localhost:4321/ssporthighlights/
npm test         # testovi
npm run check    # provera tipova
npm run build    # gotov sajt u folderu dist/
```

## Dodavanje igrača i snimaka

Admin je na `/admin/`: https://nenadmaricic.github.io/ssporthighlights/admin/

**Prijava.** Izaberi "Sign In Using Access Token". Token se pravi na https://github.com/settings/personal-access-tokens/new:
*Only select repositories* → `ssporthighlights`, a pod *Repository permissions* → *Contents: Read and write*.
Token je kao lozinka: ne šalji ga nikome i ne čuvaj ga u repozitorijumu.

**Rad na računaru.** Uz `npm run dev`, u Chrome-u otvori `http://localhost:4321/ssporthighlights/admin/index.html`
i izaberi "Work with Local Repository". Izmene ostaju lokalno dok ih ne pošalješ na GitHub.

**Snimak.** Otpremi video na YouTube ili Bunny Stream, pa u adminu nalepi link. Posle čuvanja sajt se osvežava za par minuta.

Podaci su u `src/content/`. Mejl, telefon, Instagram, naslov i napomena o probnim podacima su u adminu pod "Podešavanja sajta".
Tekst, fotografija, nagrade i saradnje sa stranice "O nama" su u adminu pod "O nama".

**Slike igrača.** Igrač bez slike dobija sličicu najnovijeg snimka; polje "Kadar slike" pomera isečak levo ili desno.

**Početna.** Glavna slika, naslov i brojevi (30+, 270+, 135+) su u adminu pod "Podešavanja sajta". Red "Najgledaniji snimci" ide po
pregledima sa YouTube-a iz `src/content/pregledi.json`; `npm run pregledi` ih osvežava.

**Jezici.** Srpski je na `/`, engleski na `/en/`. U adminu snimak ima i polje "Naslov na engleskom".
Tekstovi interfejsa i prevodi sportova i pozicija su u `src/lib/jezik.ts`.

## Bugovi i verzije

- **Bug:** [Issues → New issue](https://github.com/nenadmaricic/ssporthighlights/issues/new/choose). Ide i na projektnu tablu.
- **Ispravka:** nova grana, pa pull request sa oznakom `bug` ili `enhancement` i tekstom `Closes #broj`. Provera se pokreće sama.
- **Nova verzija:** [Actions → Nova verzija](https://github.com/nenadmaricic/ssporthighlights/actions/workflows/release.yml) → Run workflow.
- **Povratak na staru verziju:** [Actions → Objavi sajt](https://github.com/nenadmaricic/ssporthighlights/actions/workflows/objavi.yml) → Run workflow → upiši npr. `v0.1.0`.
  Vraćaju se i kod i sadržaj iz tog trenutka. Važi do sledeće izmene na `main` grani.

## Sopstveni domen

U `astro.config.mjs` promeni `site` i postavi `base: '/'`, u `public/admin/config.yml` promeni `site_url` i `display_url`,
pa domen unesi u Settings → Pages.
