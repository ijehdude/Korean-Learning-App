import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(root + p, 'utf8');
const list = (dir) => readdirSync(root + dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? list(`${dir}/${e.name}`) : `${dir}/${e.name}`));
const saved = [...read('sw.js').match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);

test('everything the app loads is saved for offline use', () => {
  for (const f of saved) if (f !== './') assert.ok(existsSync(root + f), `${f} is listed in sw.js but missing`);
  for (const f of [...list('js'), ...list('content')].filter((x) => x.endsWith('.js'))) assert.ok(saved.includes(f), `${f} is not listed in sw.js`);
});
test('the page and manifest only point at files that exist', () => {
  for (const [, f] of read('index.html').matchAll(/(?:href|src)="([^"#]+)"/g)) assert.ok(existsSync(root + f), f);
  for (const i of JSON.parse(read('manifest.webmanifest')).icons) assert.ok(existsSync(root + i.src), i.src);
  for (const [, f] of read('css/fonts.css').matchAll(/url\(\.\.\/([^)]+)\)/g)) assert.ok(existsSync(root + f), f);
});
test('no element content is set in a way that prints "undefined" or runs markup', () => {
  for (const f of list('js')) { const s = read(f); assert.ok(!/innerHTML|insertAdjacentHTML/.test(s), f); if (f !== 'js/dom.js') assert.ok(!s.includes('replaceChildren'), `${f}: use fill()`); }
});
