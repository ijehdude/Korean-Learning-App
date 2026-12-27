// Korean text you can tap: every word opens a sheet with its meaning and how it's built.
import { h, fill, ko, icon, mixed, toast } from './dom.js';
import { romanize, pronounce, hasHangul } from './lib/hangul.js';
import { speak } from './lib/speech.js';
import { analyzer, POS, WORDS } from '../content/index.js';
import { state, showRoman, wordCard, addWord, addOwn, isKnown } from './store.js';

export function playButton(text, { size = 22, cls = '', label = 'Listen', rate = 1, second = false, name = 'play' } = {}) {
  const b = h('button.icon-btn.play', { type: 'button', class: cls, 'aria-label': label, title: label, onclick: async (e) => {
    e.stopPropagation();
    b.classList.add('on'); await speak(text, { rate, second }); b.classList.remove('on');
  } }, icon(name, size));
  return b;
}
export const slowButton = (text) => h('button.text-btn', { type: 'button', onclick: () => speak(text, { rate: 0.65 }) }, 'Slower');

/** A Korean sentence whose words can each be tapped. mark = highlight words not yet learned. */
export function sentence(text, { cls = '', roman = showRoman(), mark = false } = {}) {
  const line = h('span', { class: `sentence k ${cls}`.trim(), lang: 'ko' });
  for (const t of analyzer.tokenize(text)) {
    if (!t.readings) { line.append(t.text); continue; }
    const w = t.readings[0]?.entry;
    const fresh = mark && w && w.pos !== 'name' && !isKnown(w);
    line.append(h('button.tok', { type: 'button', class: fresh ? 'fresh' : mark && !w ? 'unknown' : '', onclick: (e) => { e.stopPropagation(); openWord(t); } }, t.text));
  }
  return roman ? h('span.with-roman', line, h('span.roman', romanize(text))) : line;
}

let sheet;
export function openSheet(...content) {
  if (!sheet) {
    sheet = h('dialog.sheet', { onclick: (e) => { if (e.target === sheet) sheet.close(); } });
    document.body.append(sheet);
  }
  fill(sheet, h('div.sheet-body', h('button.icon-btn.sheet-close', { type: 'button', 'aria-label': 'Close', onclick: () => sheet.close() }, icon('close')), ...content));
  if (!sheet.open) sheet.showModal();
}
export const closeSheet = () => sheet?.open && sheet.close();

/** [맞는 발음] and romanization */
export function soundLine(text) {
  const said = pronounce(text);
  return h('div.sound', said !== text && h('span', 'said ', ko(`[${said}]`)), h('span.roman', romanize(text)));
}

export function reviewToggle(w) {
  if (!w.id) return null;
  if (wordCard(w)) return h('span.chip.ok', icon('check', 16), 'In your reviews');
  const b = h('button.btn.small', { type: 'button', onclick: () => { addWord(w); b.replaceWith(h('span.chip.ok', icon('check', 16), 'In your reviews')); toast(`${w.ko} added. First review tomorrow.`); } }, icon('plus', 18), 'Add to reviews');
  return b;
}

function readingBlock(r, surface) {
  const w = r.entry;
  const changed = w.ko !== surface;
  return h('div.reading',
    h('div.reading-head', h('strong.k', { lang: 'ko' }, w.ko), h('span.pos', POS[w.pos] || '')),
    h('p.gloss', w.en),
    changed && h('p.build', ko(r.particle ? `${r.stem} + ${r.particle}` : `${surface} ← ${w.ko}`), r.notes.length > 0 && h('span', r.notes.join(' · '))),
    w.note && h('p.muted', mixed(w.note)),
    h('div.row', reviewToggle(w), w.id && !w.id.startsWith('m:') && h('a.text-btn', { href: `#/word/${encodeURIComponent(w.id)}`, onclick: closeSheet }, 'Full entry')));
}

export function openWord(t) {
  const head = [h('div.sheet-word', h('span.k.display', { lang: 'ko' }, t.text), playButton(t.text, { size: 26 })), soundLine(t.text)];
  if (t.readings.length) {
    openSheet(...head, readingBlock(t.readings[0], t.text), t.readings.length > 1 && h('details.more', h('summary', 'Could also be'), t.readings.slice(1, 4).map((r) => readingBlock(r, t.text))));
    return;
  }
  const input = h('input.field', { type: 'text', placeholder: 'What does it mean?', 'aria-label': 'Meaning', maxlength: 80 });
  openSheet(...head, h('p', 'This word isn’t in the app’s dictionary.'),
    h('a.text-btn', { href: `https://korean.dict.naver.com/koendict/#/search?query=${encodeURIComponent(t.text)}`, target: '_blank', rel: 'noopener noreferrer' }, 'Look it up in Naver Dictionary'),
    h('form.row', { onsubmit: (e) => { e.preventDefault(); if (!input.value.trim()) return; addOwn(t.text, input.value.trim()); closeSheet(); toast('Saved to your reviews.'); } }, input, h('button.btn.small', 'Save')));
}

/** First course sentence that uses a word. */
const exampleCache = new Map();
export function exampleFor(w, sentences) {
  if (!exampleCache.has(w.id)) exampleCache.set(w.id, sentences.find((s) => analyzer.tokenize(s.ko).some((t) => t.readings?.[0]?.entry === w)) || null);
  return exampleCache.get(w.id);
}

/** Meanings overlap enough to call two words synonyms. */
export function sameMeaning(a, b) {
  const parts = (w) => w.en.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;]/).map((x) => x.trim().replace(/^to (be )?/, '')).filter(Boolean);
  const pb = parts(b);
  return a.pos === b.pos && parts(a).some((x) => pb.includes(x));
}

/** Search by Korean (any inflected form), English or romanization. */
export function searchWords(q) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const all = [...WORDS.values()];
  if (hasHangul(s)) {
    const exact = analyzer.lookup(s).map((r) => r.entry).filter((w) => w.id);
    return [...new Set([...exact, ...all.filter((w) => w.ko.startsWith(s)), ...all.filter((w) => w.ko.includes(s))])].slice(0, 40);
  }
  const word = new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
  const roman = s.replace(/[\s-]/g, '');
  const rank = (w) => { const en = w.en.toLowerCase().replace(/^to (be )?/, ''); return en === s || en.split(/[,;(]/)[0].trim() === s ? 0 : en.startsWith(s) ? 1 : word.test(en) ? 2 : roman.length > 1 && romanize(w.ko).startsWith(roman) ? 3 : 9; };
  return all.map((w) => [rank(w), w]).filter(([r]) => r < 9).sort((a, b) => a[0] - b[0]).map(([, w]) => w).slice(0, 40);
}
