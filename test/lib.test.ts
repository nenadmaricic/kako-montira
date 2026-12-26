import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mnozina, zaPretragu } from '../src/lib/tekst.ts';
import { procitajVideo, saPustanjem } from '../src/lib/video.ts';

const ID = 'aqz-KE-bpKQ';

test('prepoznaje sve oblike YouTube linka', () => {
  for (const link of [
    `https://www.youtube.com/watch?v=${ID}&t=10s`,
    `https://m.youtube.com/watch?app=desktop&v=${ID}`,
    `https://youtu.be/${ID}?si=abc`,
    `https://youtube.com/live/${ID}`,
    `https://www.youtube.com/embed/${ID}`,
  ]) {
    const video = procitajVideo(link);
    assert.equal(video?.src, `https://www.youtube-nocookie.com/embed/${ID}?rel=0`, link);
    assert.equal(video?.vertikalan, false);
  }
});

test('YouTube Shorts je vertikalan', () => {
  assert.equal(procitajVideo(`https://www.youtube.com/shorts/${ID}`)?.vertikalan, true);
});

test('prepoznaje Bunny linkove i uvek vraća embed', () => {
  assert.equal(
    procitajVideo('https://iframe.mediadelivery.net/play/123/ab-cd')?.src,
    'https://iframe.mediadelivery.net/embed/123/ab-cd',
  );
  assert.equal(
    procitajVideo('https://player.mediadelivery.net/embed/123/ab-cd?autoplay=false')?.src,
    'https://player.mediadelivery.net/embed/123/ab-cd',
  );
});

test('prepoznaje video fajl', () => {
  assert.equal(procitajVideo('/probni/zeleni.mp4')?.vrsta, 'fajl');
  assert.equal(procitajVideo('https://primer.rs/a.mp4')?.vrsta, 'fajl');
});

test('odbija nepodržane i opasne linkove', () => {
  for (const link of [
    '',
    'nije link',
    'javascript:alert(1)//a.mp4',
    'http://www.youtube.com/watch?v=' + ID,
    '//zlo.rs/a.mp4',
    'https://youtube.com.zlo.rs/watch?v=' + ID,
    'https://www.youtube.com/@kanal',
    'https://www.instagram.com/reel/abc/',
  ]) {
    assert.equal(procitajVideo(link), null, link);
  }
});

test('dodaje autoplay bez gubitka ostalih parametara', () => {
  assert.equal(saPustanjem('https://a.rs/embed/1?rel=0'), 'https://a.rs/embed/1?rel=0&autoplay=1');
});

test('pretraga ne razlikuje naša slova', () => {
  assert.equal(zaPretragu('  Đorđe  ŠABIĆ '), 'djordje sabic');
  assert.equal(zaPretragu('Djordje Sabic'), 'djordje sabic');
});

test('množina', () => {
  const s = (n: number) => mnozina(n, 'snimak', 'snimka', 'snimaka');
  assert.deepEqual([0, 1, 2, 4, 5, 11, 12, 21, 22, 111].map(s), [
    '0 snimaka', '1 snimak', '2 snimka', '4 snimka', '5 snimaka',
    '11 snimaka', '12 snimaka', '21 snimak', '22 snimka', '111 snimaka',
  ]);
});
