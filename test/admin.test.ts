import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { JEZICI, PREVOD, TEKST } from '../src/lib/jezik.ts';
import { POZICIJE, SPORTOVI, TIPOVI } from '../src/lib/liste.ts';

test('admin nudi iste sportove, pozicije i tipove koje sajt prihvata', () => {
  const config = readFileSync(new URL('../public/admin/config.yml', import.meta.url), 'utf8');
  for (const lista of [SPORTOVI, POZICIJE, TIPOVI]) {
    assert.ok(config.includes(`options: [${lista.join(', ')}]`), lista.join(', '));
  }
});

test('svaki sport, pozicija i tip ima engleski prevod', () => {
  for (const vrednost of [...SPORTOVI, ...POZICIJE, ...TIPOVI]) assert.ok(PREVOD[vrednost], vrednost);
});

test('nijedan tekst interfejsa nije prazan', () => {
  const proveri = (vrednost: unknown, putanja: string): void => {
    if (typeof vrednost === 'string') assert.ok(vrednost.trim(), putanja);
    else for (const [kljuc, v] of Object.entries(vrednost as object)) proveri(v, `${putanja}.${kljuc}`);
  };
  for (const jezik of JEZICI) proveri(TEKST[jezik], jezik);
});
