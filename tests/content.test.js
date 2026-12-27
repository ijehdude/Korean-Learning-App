import test from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, UNITS, WORDS, TAUGHT, STORIES, PHRASES, PACKS, HANGUL, POS, analyzer, lessonById } from '../content/index.js';
import { hasHangul } from '../js/lib/hangul.js';

const allText = [
  ...LESSONS.flatMap((l) => [...l.sentences, ...l.dialogue.lines, ...l.grammar.ex, l.say, { ko: l.ko }].map((x) => [`lesson ${l.id}`, x.ko])),
  ...STORIES.flatMap((s) => s.lines.map((x) => [s.id, x.ko])),
  ...PHRASES.flatMap((c) => c.phrases.map((x) => [c.id, x.ko])),
];

test('course is complete and well-formed', () => {
  assert.equal(LESSONS.length, 48);
  assert.equal(UNITS.length, 16);
  assert.ok(UNITS.every((u) => u.lessons.length === 3));
  LESSONS.forEach((l, i) => {
    assert.equal(l.id, String(i + 1));
    assert.ok(l.words.length >= 10, `lesson ${l.id} words`);
    assert.ok(l.sentences.length >= 6, `lesson ${l.id} sentences`);
    assert.ok(l.dialogue.lines.length >= 6 && l.dialogue.lines.some((x) => x.you), `lesson ${l.id} dialogue`);
    for (const k of ['title', 'can', 'tip']) assert.ok(l[k], `lesson ${l.id} ${k}`);
    assert.ok(l.say.prompt && l.say.ko && l.say.en);
  });
});

test('every practice sentence has one answer and two distinct wrong options', () => {
  for (const l of LESSONS) for (const s of l.sentences) {
    assert.ok(s.answer, s.ko);
    assert.equal(s.wrong.length, 2, s.ko);
    assert.equal(new Set([s.answer, ...s.wrong]).size, 3, s.ko);
    assert.equal(s.before + s.answer + s.after, s.ko);
  }
});

test('every text has a translation in the right script', () => {
  for (const l of LESSONS) for (const x of [...l.sentences, ...l.dialogue.lines, ...l.grammar.ex, l.say]) { assert.ok(hasHangul(x.ko), x.ko); assert.ok(x.en && !hasHangul(x.en), x.ko); }
  for (const s of STORIES) for (const x of s.lines) assert.ok(x.en && !hasHangul(x.en), x.ko);
});

test('words have meanings and valid parts of speech; verbs are in dictionary form', () => {
  for (const w of WORDS.values()) {
    assert.ok(w.en, w.ko);
    assert.ok(POS[w.pos], `${w.ko}: ${w.pos}`);
    if (w.pos === 'v' || w.pos === 'adj') assert.ok(w.ko.endsWith('다'), w.ko);
  }
  assert.ok(TAUGHT.length > 900);
  assert.equal(new Set(LESSONS.flatMap((l) => l.words.map((w) => w.id))).size, LESSONS.reduce((n, l) => n + l.words.length, 0), 'a word is taught twice');
});

test('every Korean word in the app can be explained when tapped', () => {
  const missing = [];
  for (const [where, ko] of allText) for (const t of analyzer.tokenize(ko)) if (t.readings && !t.readings.length) missing.push(`${t.text} (${where})`);
  assert.deepEqual(missing, []);
});

test('particles in the course agree with their nouns', () => {
  const bad = [];
  for (const [where, ko] of allText) for (const t of analyzer.tokenize(ko)) if (t.readings && !t.readings.length && analyzer.particleIssue(t.text)) bad.push(`${t.text} (${where})`);
  assert.deepEqual(bad, []);
});

test('context picks the right reading', () => {
  const first = (s, w) => analyzer.tokenize(s).find((t) => t.text === w).readings[0].entry;
  assert.equal(first('안 가요', '안').pos, 'adv');
  assert.equal(first('가방 안에 있어요', '안에').pos, 'n');
  assert.equal(first('저 사람은 누구예요?', '저').pos, 'det');
  assert.equal(first('네 시에 만나요', '네').pos, 'num');
  assert.equal(first('뭐 해?', '해').ko, '하다');
  assert.equal(first('물은 저기 있어요', '물은').ko, '물');
});

test('stories, packs and Hangul lessons are well-formed', () => {
  for (const s of STORIES) { assert.ok(lessonById.has(s.after)); assert.ok(s.q.length >= 3 && s.q.every((q) => q.right && q.wrong.length === 2), s.id); }
  for (const p of PACKS) assert.ok(p.words.length >= 10, p.id);
  for (const h of HANGUL) for (const [a, b] of h.pairs) assert.notEqual(a, b);
});
