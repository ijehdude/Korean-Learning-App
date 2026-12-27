import { h, fill, ko, icon, mixed, shuffle, plural, toast } from '../dom.js';
import { STORIES, STAGES, PHRASES, GRAMMAR, WORDS, POS, LESSONS, storyById, lessonById, analyzer } from '../../content/index.js';
import { state, save, markDone, isKnown, touch, addWord, wordCard } from '../store.js';
import { sentence, playButton, slowButton, soundLine, searchWords, reviewToggle, exampleFor } from '../words.js';
import { speak, stop, hasVoice } from '../lib/speech.js';
import { hasHangul, romanize } from '../lib/hangul.js';
import { FORMS, conjugate, classOf, CLASS_NOTE } from '../lib/conjugate.js';
import { grammarCard, runSession, make } from '../player.js';
import { finishScreen } from './course.js';

/** Share of running words the learner already knows, and the ones they don't. */
export function coverage(text) {
  let all = 0, ok = 0; const fresh = new Map();
  for (const t of analyzer.tokenize(text)) {
    if (!t.readings) continue;
    all++;
    const w = t.readings[0]?.entry;
    if (!w) continue;
    if (w.pos === 'name' || !w.id || isKnown(w) || (!w.lesson && !w.pack && ['part', 'pron', 'exp', 'intj', 'num'].includes(w.pos))) ok++; else fresh.set(w.id, w);
  }
  return { pct: all ? Math.round((ok / all) * 100) : 0, fresh: [...fresh.values()], all };
}

export function readView() {
  return h('div.page', h('header.page-head', h('h1', 'Read'), h('p.lead', 'Reading things you mostly understand is how vocabulary turns into feeling. Tap any word for its meaning.')),
    h('div.drills', h('a.drill.wide', { href: '#/text' }, h('span.k.display', { lang: 'ko' }, '내 글'), h('strong', 'Your own text'), h('span.muted', 'Paste lyrics, messages or news. Every word becomes tappable.')), h('a.drill.wide', { href: '#/phrases' }, h('span.k.display', { lang: 'ko' }, '여행'), h('strong', 'Travel phrasebook'), h('span.muted', 'Big, clear phrases to say or show'))),
    STAGES.map((s) => h('section', h('h2', `Stage ${s.n} stories`), h('ul.stories', STORIES.filter((x) => x.stage === s.n).map((x) => { const c = coverage(x.lines.map((l) => l.ko).join(' ')); return h('li', h('a.story-row', { href: `#/story/${x.id}` }, h('span.k.display', { lang: 'ko' }, x.title), h('span', h('strong', x.en), h('span.muted', x.blurb)), h('span.cover', state.stories[x.id] ? icon('check', 20) : `${c.pct}% known`))); })))));
}

function reader(lines, { translated, mark }) {
  let run = 0, showEn = false;
  const rows = lines.map((l) => { const en = h('p.en', { hidden: true }, l.en || ''); const row = h('div.read-line', h('button.icon-btn.line-play', { type: 'button', 'aria-label': 'Play this line', onclick: () => speak(l.ko) }, icon('play', 18)), h('div', sentence(l.ko, { mark, roman: false }), translated && en), translated && h('button.icon-btn.line-en', { type: 'button', 'aria-label': 'Translate this line', onclick: () => { en.hidden = !en.hidden; } }, icon('eye', 18))); row.en = en; return row; });
  const halt = () => { run = 0; stop(); rows.forEach((r) => r.classList.remove('live')); paint(); };
  const btn = h('button.btn.primary', { type: 'button', onclick: async () => {
    if (run) { halt(); return; }
    const mine = (run = Date.now()); paint();
    for (let i = 0; i < lines.length; i++) { rows.forEach((r, j) => r.classList.toggle('live', i === j)); rows[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (!(await speak(lines[i].ko)) || run !== mine) break; }
    if (run === mine) halt();
  } });
  const paint = () => fill(btn, icon(run ? 'stop' : 'play'), run ? 'Stop' : 'Listen to it all');
  paint();
  const all = translated && h('button.btn', { type: 'button', onclick: (e) => { showEn = !showEn; rows.forEach((r) => { r.en.hidden = !showEn; }); e.currentTarget.textContent = showEn ? 'Hide English' : 'Show English'; } }, 'Show English');
  return { el: h('div', h('div.row.reader-bar', hasVoice() && btn, all), h('div.reader', rows)), cleanup: halt };
}
const freshWords = (list) => { const b = list.length > 0 && h('button.btn.small', { type: 'button', onclick: () => { list.filter((w) => !wordCard(w)).forEach(addWord); b.replaceWith(h('span.chip.ok', icon('check', 16), 'Added to reviews')); } }, `Add all ${list.length} to reviews`); return list.length > 0 && h('details.fold', h('summary', `${plural(list.length, 'word')} you haven’t learned`), h('ul.word-list', list.map((w) => h('li', playButton(w.ko, { size: 18 }), h('a.k', { lang: 'ko', href: `#/word/${encodeURIComponent(w.id)}` }, w.ko), h('span', w.en)))), b); };

export function storyView(id) {
  const s = storyById.get(id);
  if (!s) return null;
  const c = coverage(s.lines.map((l) => l.ko).join(' ')), r = reader(s.lines, { translated: true, mark: c.pct >= 40 });
  const quiz = h('div');
  const el = h('div.page.story', h('a.crumb', { href: '#/read' }, icon('back', 18), 'Read'), h('header.lesson-top', h('div.hero-ko.k.display', { lang: 'ko' }, s.title), h('h1', s.en), h('p.lead', s.blurb), h('p.muted', `You know about ${c.pct}% of these words.`, c.pct < 80 ? ' Listen once, then read line by line.' : ' A comfortable read.')), freshWords(c.fresh), r.el,
    h('section', h('h2', 'Did you get it?'), quiz));
  let left = s.q.length;
  quiz.append(...s.q.map((q) => { const box = h('div.quick', h('p', h('strong', q.q)), h('div.pills', shuffle([q.right, ...q.wrong]).map((o) => h('button.pill', { type: 'button', onclick: (e) => { if (box.dataset.done) return; const ok = o === q.right; e.currentTarget.classList.add(ok ? 'right' : 'wrong'); if (ok) { box.dataset.done = '1'; if (--left === 0) { state.stories[id] ||= Date.now(); save(); markDone('story'); touch(); quiz.append(h('p.lead', ko('다 맞았어요!'), ' You understood a whole story in Korean.')); } } } }, o)))); return box; }));
  el.cleanup = r.cleanup;
  return el;
}

export function textView() {
  const area = h('textarea.field.k', { lang: 'ko', rows: 6, 'aria-label': 'Korean text', placeholder: '여기에 한국어를 붙여 넣으세요' });
  const out = h('div'); let r = null;
  const go = () => {
    const text = area.value.trim();
    if (!hasHangul(text)) { toast('Paste some Korean first.'); return; }
    r?.cleanup();
    const lines = (text.match(/[^.!?\n]+[.!?…”"]*\n?/g) || [text]).map((x) => x.trim()).filter(Boolean).map((k) => ({ ko: k }));
    const c = coverage(text); r = reader(lines, { translated: false, mark: c.pct >= 40 }); touch();
    fill(out, h('p.lead', `You know about ${c.pct}% of the words here. `, c.pct >= 90 ? 'Perfect for reading.' : c.pct >= 70 ? 'A good stretch.' : 'Tough going for now, but great for mining a few words.'), h('p.muted', 'Tap any word. ', c.pct >= 40 && 'Dotted ones are new to you. ', 'Red ones aren’t in the dictionary, so you can save your own meaning.'), freshWords(c.fresh), r.el);
  };
  const el = h('div.page', h('a.crumb', { href: '#/read' }, icon('back', 18), 'Read'), h('header.page-head', h('h1', 'Your own text'), h('p.lead', 'Anything in Korean: song lyrics, a friend’s message, a recipe. The text stays on this device.')), area, h('div.row', h('button.btn.primary', { type: 'button', onclick: go }, 'Make it readable')), out);
  el.cleanup = () => r?.cleanup();
  return el;
}

export function phrasesView(cat) {
  const c = PHRASES.find((x) => x.id === cat);
  if (!c) return h('div.page', h('a.crumb', { href: '#/read' }, icon('back', 18), 'Read'), h('header.page-head', h('h1', 'Travel phrasebook'), h('p.lead', 'For when you need it now. Works offline.')), h('div.drills', PHRASES.map((x) => h('a.drill', { href: `#/phrases/${x.id}` }, h('span.k.display', { lang: 'ko' }, x.phrases[0].ko.replace(/[?!]/g, '')), h('strong', x.title), h('span.muted', plural(x.phrases.length, 'phrase'))))));
  return h('div.page', h('a.crumb', { href: '#/phrases' }, icon('back', 18), 'Phrasebook'), h('h1', c.title), h('ul.phrases', c.phrases.map((p) => h('li', h('div', h('p.phrase-en', p.en), sentence(p.ko, { cls: 'large', roman: true }), p.note && h('p.muted', mixed(p.note))), h('div.phrase-actions', playButton(p.ko, { size: 26 }), h('button.text-btn', { type: 'button', onclick: () => bigCard(p) }, 'Show'))))));
}
/** Full-screen phrase to hold up to someone. */
function bigCard(p) {
  const d = h('dialog.big-card', { onclick: () => d.close(), onclose: () => d.remove() }, h('p.k.display', { lang: 'ko' }, p.ko), h('p.en', p.en), h('p.muted', 'Tap anywhere to close'));
  document.body.append(d); d.showModal();
}

// ---------------------------------------------------------------- dictionary and grammar

export function searchView(q = '') {
  const results = h('div'), input = h('input.field.search', { type: 'search', value: q, placeholder: 'Korean, English or romanized', 'aria-label': 'Search words', autocomplete: 'off', oninput: () => show(input.value) });
  const show = (s) => {
    const list = searchWords(s), g = s.trim().length > 1 ? GRAMMAR.filter((x) => `${x.name} ${x.gist}`.toLowerCase().includes(s.trim().toLowerCase())).slice(0, 4) : [];
    fill(results, ...(s.trim() ? [list.length ? h('ul.word-list.results', list.map((w) => h('li', playButton(w.ko, { size: 18 }), h('a.k', { lang: 'ko', href: `#/word/${encodeURIComponent(w.id)}` }, w.ko), h('span', w.en)))) : h('p.muted', 'Nothing matches. Try the English meaning, or part of the word.'), g.length > 0 && h('h2', 'Grammar'), g.length > 0 && h('ul.plain', g.map((x) => h('li', h('a', { href: `#/grammar/${x.id}` }, mixed(x.name)), ` ${x.gist}`)))].filter(Boolean) : [h('p.muted', `${WORDS.size.toLocaleString('en-US')} entries. You can search for conjugated forms too: try `, ko('갔어요'), '.'), h('a.btn', { href: '#/grammar' }, 'Browse grammar')]));
  };
  show(q);
  requestAnimationFrame(() => { if (!matchMedia('(hover: none)').matches) input.focus(); });
  return h('div.page', h('h1', 'Dictionary'), input, results);
}

export function wordView(id) {
  const w = WORDS.get(decodeURIComponent(id));
  if (!w) return null;
  const verb = (w.pos === 'v' || w.pos === 'adj') && !w.ko.includes(' '), cls = verb && classOf(w.ko), c = wordCard(w);
  const uses = LESSONS.flatMap((l) => [...l.sentences, ...l.dialogue.lines]).filter((s) => analyzer.tokenize(s.ko).some((t) => t.readings?.[0]?.entry === w)).slice(0, 6);
  const note = h('textarea.field', { rows: 2, maxlength: 300, placeholder: 'A silly picture, a sound-alike, a person you know…', 'aria-label': 'Your memory hook', onchange: () => { state.notes[w.id] = note.value.trim(); if (!note.value.trim()) delete state.notes[w.id]; save(); toast('Saved. You’ll see it on review.'); } });
  note.value = state.notes[w.id] || '';
  return h('div.page.word', h('a.crumb', { href: '#/search' }, icon('back', 18), 'Dictionary'),
    h('header.lesson-top', h('div.big-word', h('h1', ko(w.ko, 'display')), playButton(w.ko, { size: 28 }), slowButton(w.ko)), soundLine(w.ko), h('p.meaning', w.en), h('p.muted', POS[w.pos], w.lesson && [' · ', h('a', { href: `#/lesson/${w.lesson}` }, `Lesson ${w.lesson}`)]), w.note && h('p', mixed(w.note)), reviewToggle(w), c && h('p.muted', `Next review ${new Date(c.due).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}. Memory strength: about ${Math.max(1, Math.round(c.s))} days.`)),
    h('section', h('h2', 'Memory hook'), note),
    verb && h('section', h('h2', 'Forms'), cls !== 'regular' && h('p.muted', mixed(CLASS_NOTE[cls])), h('table.forms', h('tbody', Object.entries(FORMS).filter(([, f]) => !f.v || w.pos === 'v').map(([k, f]) => { const x = conjugate(w.ko, k, w.pos); return h('tr', h('th', { scope: 'row' }, f.label), h('td', ko(x)), h('td', playButton(x, { size: 16 }))); })))),
    uses.length > 0 && h('section', h('h2', 'In context'), h('ul.examples', uses.map((s) => h('li', h('div', sentence(s.ko), playButton(s.ko, { size: 18 })), h('p.en', s.en))))));
}

export function grammarView(id) {
  const g = GRAMMAR.find((x) => x.id === id);
  if (!g) return h('div.page', h('a.crumb', { href: '#/search' }, icon('back', 18), 'Dictionary'), h('header.page-head', h('h1', 'Grammar'), h('p.lead', 'All 48 patterns, in the order they build on each other.')), STAGES.map((s) => h('section', h('h2', `Stage ${s.n}`), h('ul.grammar-list', GRAMMAR.filter((x) => x.stage === s.n).map((x) => h('li', h('a', { href: `#/grammar/${x.id}` }, h('strong', mixed(x.name)), h('span.muted', mixed(x.gist)))))))));
  const l = lessonById.get(g.lesson);
  return h('div.page', h('a.crumb', { href: '#/grammar' }, icon('back', 18), 'Grammar'), h('h1.sr', g.name), grammarCard(g), h('h2', 'More examples'), h('ul.examples', l.sentences.map((s) => h('li', h('div', sentence(s.ko), playButton(s.ko, { size: 18 })), h('p.en', s.en)))), h('div.row', h('a.btn.primary', { href: `#/grammar/${id}/drill` }, 'Drill this'), h('a.text-btn', { href: `#/lesson/${l.id}` }, `Lesson ${l.id}`)));
}
export function grammarDrillView(id) {
  const g = GRAMMAR.find((x) => x.id === id), l = g && lessonById.get(g.lesson);
  if (!l) return null;
  const s = shuffle(l.sentences);
  return runSession({ title: g.name, exitTo: `#/grammar/${id}`, items: [...s.slice(0, 3).map((x) => make.cloze(x)), ...s.slice(3).map((x, i) => (i % 2 ? make.cloze(x, true) : make.build(x, l)))], onDone: ({ right, total }) => { markDone('grammar'); return finishScreen({ title: 'Pattern drilled', stats: [[`${right}/${total}`, 'right first time']], next: [`#/grammar/${id}/drill?more`, 'Go again'], back: ['#/grammar', 'All grammar'] }); } });
}
