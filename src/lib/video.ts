export type Video =
  | { vrsta: 'iframe'; src: string; slika?: string; velika?: string; vertikalan: boolean }
  | { vrsta: 'fajl'; src: string; slika?: string; velika?: string; vertikalan: boolean };

const YT_ID = /^[\w-]{11}$/;

/** Pretvara nalepljen link (YouTube, Bunny ili .mp4) u podatke za plejer. Vraća null ako link nije podržan. */
export function procitajVideo(link: string): Video | null {
  // Fajl iz foldera public/, npr. /probni/zeleni.mp4
  if (/^\/(?!\/)[^?#]+\.(mp4|webm)$/i.test(link)) {
    return { vrsta: 'fajl', src: link, vertikalan: false };
  }

  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:') return null;

  const host = url.hostname.replace(/^(www|m|music)\./, '');
  const delovi = url.pathname.split('/').filter(Boolean);

  if (host === 'youtu.be' || host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const kratak = delovi[0] === 'shorts';
    let id: string | null | undefined;
    if (host === 'youtu.be') id = delovi[0];
    else if (delovi[0] === 'watch') id = url.searchParams.get('v');
    else if (['shorts', 'embed', 'live'].includes(delovi[0])) id = delovi[1];
    if (!id || !YT_ID.test(id)) return null;
    return {
      vrsta: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${id}?rel=0`,
      slika: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      velika: `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`,
      vertikalan: kratak,
    };
  }

  if (host === 'iframe.mediadelivery.net' || host === 'player.mediadelivery.net') {
    const [vrsta, biblioteka, id] = delovi;
    if (!['embed', 'play'].includes(vrsta) || !/^\d+$/.test(biblioteka ?? '') || !/^[\w-]+$/.test(id ?? '')) return null;
    return { vrsta: 'iframe', src: `https://${host}/embed/${biblioteka}/${id}`, vertikalan: false };
  }

  if (/\.(mp4|webm)$/i.test(url.pathname)) return { vrsta: 'fajl', src: url.href, vertikalan: false };
  return null;
}

/** Isti link, sa automatskim puštanjem kad posetilac klikne na snimak. */
export function saPustanjem(src: string): string {
  const url = new URL(src);
  url.searchParams.set('autoplay', '1');
  return url.href;
}
