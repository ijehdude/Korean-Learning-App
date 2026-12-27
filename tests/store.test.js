import test from 'node:test';
import assert from 'node:assert/strict';

const box = new Map();
globalThis.localStorage = { getItem: (k) => box.get(k) ?? null, setItem: (k, v) => box.set(k, String(v)), removeItem: (k) => box.delete(k) };
const S = await import('../js/store.js');
const { LESSONS, UNITS, HANGUL } = await import('../content/index.js');
const { addDays } = await import('../js/lib/fsrs.js');
const now = Date.now();
const day = (n) => S.dayKey(addDays(now, -n));
const active = { ms: 600000, rev: 0, ok: 0, done: [] };

test('a finished words part schedules every word for tomorrow, never today', () => {
  S.resetAll();
  S.finishPart(LESSONS[0], 'words');
  assert.equal(Object.keys(S.state.cards).length, LESSONS[0].words.length);
  assert.equal(S.dueCards().length, 0);
  assert.equal(S.dueCards(addDays(now, 1) + 1000).length, LESSONS[0].words.length);
  S.finishPart(LESSONS[0], 'words');
  assert.equal(Object.keys(S.state.cards).length, LESSONS[0].words.length, 'repeating a part must not reset or duplicate cards');
});

test('the course moves Hangul → lesson parts → next lesson, and ends', () => {
  S.resetAll(); S.state.start = 'hangul';
  assert.equal(S.nextUp().item.id, 'h1');
  for (const x of HANGUL) S.state.hangul[x.id] = 1;
  assert.deepEqual([S.nextUp().item.id, S.nextUp().part], [LESSONS[0].id, 'words']);
  S.finishPart(LESSONS[0], 'words'); assert.equal(S.nextUp().part, 'pattern');
  S.finishPart(LESSONS[0], 'pattern'); S.finishPart(LESSONS[0], 'talk');
  assert.equal(S.nextUp().item.id, LESSONS[1].id);
  UNITS.forEach(S.passUnit);
  assert.equal(S.nextUp(), null);
  assert.equal(S.currentStage(), 4);
});

test('testing out spreads reviews out instead of dumping them on one day', () => {
  S.resetAll(); S.passUnit(UNITS[0]);
  assert.ok(S.unitDone(UNITS[0]));
  assert.equal(S.forecast(3).reduce((a, b) => a + b, 0), 0);
  assert.ok(Math.max(...S.forecast(20)) < Object.keys(S.state.cards).length / 2);
});

test('producing a word unlocks only once it is well recognised, up to a daily cap', () => {
  S.resetAll(); S.finishPart(LESSONS[0], 'words'); S.finishPart(LESSONS[1], 'words');
  const ids = Object.keys(S.state.cards);
  S.grade(ids[0], 3, addDays(now, 1));
  assert.ok(!S.state.cards[ids[0].replace('|r', '|p')], 'too early');
  for (const id of ids) { S.state.cards[id].s = 30; S.grade(id, 3, addDays(now, 1)); }
  const made = Object.keys(S.state.cards).filter((x) => x.endsWith('|p')).length;
  assert.ok(made > 0 && made <= 8, `${made} unlocked`);
});

test('undo restores the card, the counters and any card the grade unlocked', () => {
  S.resetAll(); S.finishPart(LESSONS[0], 'words');
  const id = Object.keys(S.state.cards).find((x) => x.endsWith('|r') && S.subjectOf(x).word.pos !== 'name');
  S.state.cards[id].s = 30;
  const before = structuredClone({ c: S.state.cards, d: S.state.days });
  const back = S.undoPoint(id);
  S.grade(id, 3, addDays(now, 1));
  assert.ok(S.state.cards[id.replace('|r', '|p')]);
  back();
  assert.deepEqual({ c: S.state.cards, d: S.state.days }, before);
});

test('a review batch is capped and never holds both sides of a word', () => {
  S.resetAll(); LESSONS.slice(0, 4).forEach((l) => S.finishPart(l, 'words'));
  for (const id of Object.keys(S.state.cards)) S.learn(id.replace('|r', '|p'));
  const batch = S.reviewBatch(25, addDays(now, 2));
  assert.equal(batch.length, 25);
  assert.equal(new Set(batch.map((x) => x.split('|')[0])).size, 25);
});

test('streak: today is not required yet, one miss a week is forgiven, two are not', () => {
  const run = (...days) => { S.resetAll(); for (const d of days) S.state.days[day(d)] = { ...active }; return S.streak(now); };
  assert.equal(run(), 0);
  assert.equal(run(0, 1, 2), 3);
  assert.equal(run(1, 2), 2);
  assert.equal(run(0, 1, 3, 4), 4);
  assert.equal(run(0, 1, 4, 5), 2);
  assert.equal(run(0, 2, 4), 2);
});

test('backups round-trip, and files that are not backups are refused without losing anything', () => {
  S.resetAll(); S.finishPart(LESSONS[0], 'words'); S.set('goal', 40);
  const saved = S.exportData(), n = Object.keys(S.state.cards).length;
  for (const junk of ['{}', '[]', 'null', '{"v":1,"cards":null,"settings":{},"lessons":{},"days":{}}', '{"v":1,"cards":[],"settings":{},"lessons":{},"days":{}}', 'nope']) assert.throws(() => S.importData(junk));
  assert.equal(Object.keys(S.state.cards).length, n);
  S.resetAll(); S.importData(saved);
  assert.equal(Object.keys(S.state.cards).length, n); assert.equal(S.state.settings.goal, 40);
});

test('a card whose content no longer exists is ignored, not fatal', () => {
  S.resetAll(); S.state.cards['w:없는말:n|r'] = { s: 1, d: 5, due: 1, last: 1, reps: 1, lapses: 9 };
  assert.equal(S.dueCards().length, 0); assert.deepEqual(S.reviewBatch(), []); assert.deepEqual(S.tricky(), []); assert.equal(S.wordStats().total, 0);
});
