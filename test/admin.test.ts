import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { POZICIJE, SPORTOVI, TIPOVI } from '../src/lib/liste.ts';

test('admin nudi iste sportove, pozicije i tipove koje sajt prihvata', () => {
  const config = readFileSync(new URL('../public/admin/config.yml', import.meta.url), 'utf8');
  for (const lista of [SPORTOVI, POZICIJE, TIPOVI]) {
    assert.ok(config.includes(`options: [${lista.join(', ')}]`), lista.join(', '));
  }
});
