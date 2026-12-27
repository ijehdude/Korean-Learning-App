// Checks free writing without guessing: particle shape, mixed politeness, words it can't recognize.
import { h, ko, mixed } from './dom.js';
import { analyzer } from '../content/index.js';
import { hasHangul } from './lib/hangul.js';

export function analyseWriting(text) {
  const sentences = text.split(/[.!?\n]+/).map((s) => s.trim()).filter(hasHangul);
  const issues = [], unknown = [], words = [];
  for (const t of analyzer.tokenize(text)) {
    if (!t.readings) continue;
    words.push(t);
    if (t.readings.length) continue;
    const p = analyzer.particleIssue(t.text);
    if (p) issues.push(p); else if (!unknown.includes(t.text)) unknown.push(t.text);
  }
  const polite = sentences.filter((s) => /(요|니다|니까|시오)$/.test(s)).length;
  return { sentences: sentences.length, words: words.length, issues, unknown, mixed: polite > 0 && polite < sentences.length };
}

export function writingReport(text) {
  const r = analyseWriting(text);
  if (!r.words) return h('p.muted', 'Write something in Korean first.');
  const notes = [
    ...r.issues.map((i) => h('li', ko(i.word), ' → ', h('strong', ko(i.fix)), `. ${i.closed ? 'It ends in a consonant' : 'It ends in a vowel'}, so the particle changes shape.`)),
    r.mixed && h('li', ...mixed('Some sentences end politely (요 / 니다) and some don’t. Pick one style and keep it.')),
    r.unknown.length > 0 && h('li', 'Not in the app’s dictionary, so check the spelling: ', r.unknown.slice(0, 8).flatMap((w, i) => [i ? ', ' : '', ko(w)])),
  ].filter(Boolean);
  return h('div.report',
    h('p', h('strong', `${r.sentences} sentence${r.sentences === 1 ? '' : 's'}, ${r.words} words. `), notes.length ? 'Worth a look:' : 'Every word is recognized and every particle fits.'),
    notes.length > 0 && h('ul', notes),
    h('p.muted.small', 'This checks spelling of particles, consistency and vocabulary. It can’t judge meaning or style; a Korean speaker can.'));
}
