import { h, ko, icon, mixed, shuffle, sample } from '../dom.js';
import { STAGES, UNITS, PACKS, HANGUL, LESSONS, lessonById, packById, WORDS } from '../../content/index.js';
import { state, partsDone, lessonDone, unitDone, nextUp, finishPart, passUnit, PARTS, wordCard, learn, markDone, showRoman } from '../store.js';
import { runSession, make, grammarCard, hearing, speakingOn } from '../player.js';
import { sentence, playButton, soundLine } from '../words.js';
import { dialogueView } from '../dialogue.js';
import { romanize } from '../lib/hangul.js';

const dots = (n) => h('span.dots', { 'aria-label': `${n} of 3 parts done` }, [0, 1, 2].map((i) => h('i', { class: i < n ? 'on' : '' })));

export function courseView() {
  const next = nextUp();
  const nextId = next?.item.id;
  const hangulCount = HANGUL.filter((x) => state.hangul[x.id]).length;
  const el = h('div.page.course',
    h('header.page-head', h('h1', 'Course'), h('p.lead', 'From your first letter to real conversation. Nothing is locked: if a unit looks easy, test out of it.')),
    h('section.stage-block', h('div.stage-head', h('span.stage-ko.k.display', { lang: 'ko' }, '한글'), h('div', h('h2', 'Hangul'), h('p.muted', `Learn to read. ${hangulCount} of ${HANGUL.length} done.`))),
      h('ul.lessons', HANGUL.map((x) => h('li', h('a.lesson-row', { href: `#/hangul/${x.id}`, class: nextId === x.id ? 'next' : state.hangul[x.id] ? 'done' : '' }, h('span.lesson-ko.k.display', { lang: 'ko' }, x.ko), h('span.lesson-en', x.title), state.hangul[x.id] ? icon('check', 20) : h('span')))))),
    STAGES.map((s) => h('section.stage-block', { id: `stage-${s.n}` },
      h('div.stage-head', h('span.stage-ko.k.display', { lang: 'ko' }, s.ko), h('div', h('h2', `Stage ${s.n}. ${s.name}`), h('p.muted', `${s.level} · ${s.blurb}`))),
      UNITS.filter((u) => u.stage === s.n).map((u) => h('div.unit',
        h('div.unit-head', h('h3', u.name), unitDone(u) ? h('span.chip.ok', icon('check', 16), 'Done') : h('a.text-btn', { href: `#/test/${u.n}` }, 'Test out')),
        h('ul.lessons', u.lessons.map((l) => h('li', h('a.lesson-row', { href: `#/lesson/${l.id}`, class: nextId === l.id ? 'next' : lessonDone(l.id) ? 'done' : '' }, h('span.lesson-ko.k.display', { lang: 'ko' }, l.ko), h('span.lesson-en', l.title, h('small', mixed(l.grammar.name))), dots(partsDone(l.id)))))))),
      h('div.unit', h('div.unit-head', h('h3', 'Word packs')), h('div.packs', PACKS.filter((p) => p.stage === s.n).map((p) => { const n = p.words.filter(wordCard).length; return h('a.pack', { href: `#/pack/${p.id}` }, h('span.k.display', { lang: 'ko' }, p.ko), h('strong', p.title), h('span.muted', n === p.words.length ? 'All in review' : n ? `${n} of ${p.words.length} words` : `${p.words.length} words`)); }))))));
  requestAnimationFrame(() => { const row = el.querySelector('.lesson-row.next'); if (row && (next.kind !== 'hangul' || nextId !== 'h1')) row.scrollIntoView({ block: 'center' }); });
  return el;
}

// ---------------------------------------------------------------- lesson overview

const PART_INFO = { words: ['Words', (l) => `${l.words.length} new words`], pattern: ['The pattern', (l) => l.grammar.name], talk: ['The conversation', () => 'Listen, then play your part'] };

export function wordTable(words) {
  return h('ul.word-list', words.map((w) => h('li', playButton(w.ko, { size: 18 }), h('a.k', { lang: 'ko', href: `#/word/${encodeURIComponent(w.id)}` }, w.ko), showRoman() && h('span.roman', romanize(w.ko)), h('span', w.en))));
}

export function lessonView(id) {
  const l = lessonById.get(id);
  if (!l) return null;
  const rec = state.lessons[id] || {}, upNext = PARTS.find((p) => !rec[p]) || 'words';
  const talk = dialogueView(l.dialogue);
  const el = h('div.page.lesson',
    h('a.crumb', { href: '#/course' }, icon('back', 18), 'Course'),
    h('header.lesson-top', h('p.eyebrow', `Lesson ${l.id}`), h('div.hero-ko.k.display', { lang: 'ko' }, l.ko), h('h1', l.title), h('p.lead', l.can, '.')),
    h('ol.parts', PARTS.map((p, i) => h('li', h('a.part', { href: `#/lesson/${id}/${p}`, class: `${rec[p] ? 'done' : ''} ${p === upNext && !rec[p] ? 'next' : ''}` }, h('span.part-n', rec[p] ? icon('check', 20) : String(i + 1)), h('span', h('strong', PART_INFO[p][0]), h('span.muted', mixed(PART_INFO[p][1](l)))), h('span.part-go', rec[p] ? 'Again' : 'Start'))))),
    h('h2', 'Look it over'),
    h('details.fold', h('summary', `Words (${l.words.length})`), wordTable(l.words)),
    h('details.fold', h('summary', 'Grammar'), grammarCard(l.grammar)),
    h('details.fold', h('summary', 'Sentences'), h('ul.examples', l.sentences.map((s) => h('li', h('div', sentence(s.ko), playButton(s.ko, { size: 18 })), h('p.en', s.en))))),
    h('details.fold', h('summary', 'Conversation'), talk.el),
    h('aside.tip', h('p.eyebrow', 'Good to know'), h('p', mixed(l.tip))),
    h('nav.pager', LESSONS[l.n - 2] && h('a.text-btn', { href: `#/lesson/${l.n - 1}` }, `← ${LESSONS[l.n - 2].title}`), LESSONS[l.n] && h('a.text-btn', { href: `#/lesson/${l.n + 1}` }, `${LESSONS[l.n].title} →`)));
  el.cleanup = talk.cleanup;
  return el;
}

// ---------------------------------------------------------------- lesson parts

const pool = (l) => LESSONS.slice(Math.max(0, l.n - 5), l.n).flatMap((x) => x.words);

function wordItems(words, choices, sentences) {
  const items = [];
  for (let i = 0; i < words.length; i += 4) {
    const chunk = words.slice(i, i + 4);
    items.push(...chunk.map((word) => ({ type: 'intro', word, pool: sentences })), ...shuffle(chunk).map((w, j) => make.koToEn(w, choices, hearing() && j % 2 === 1)));
  }
  const typed = shuffle(words.filter((w) => w.ko.length <= 5 && !w.ko.includes(' '))).slice(0, 5);
  items.push({ type: 'match', words: sample(words, 5) }, ...shuffle(words.filter((w) => !typed.includes(w))).slice(0, 5).map((w) => make.enToKo(w, choices)), ...typed.map(make.type));
  return items;
}
function patternItems(l) {
  const s = shuffle(l.sentences);
  return [{ type: 'grammar', g: l.grammar }, ...s.slice(0, 3).map((x) => make.cloze(x)), ...s.slice(3, 5).map((x) => make.build(x, l)), hearing() && make.dictation(s[1]), make.cloze(s[3], true), make.build(s[5], l), make.cloze(s[5], true), speakingOn() && make.speak(s[2])].filter(Boolean);
}
function talkItems(l) {
  const lines = l.dialogue.lines.filter((x) => x.ko.length > 6);
  const asks = sample(lines, 3).map((line) => ({ type: 'choice', ask: `What did ${line.who === '알렉스' ? '알렉스 (you)' : line.who} say?`, listenTo: line.ko, show: sentence(line.ko, { cls: 'large' }), options: shuffle([line, ...sample(l.dialogue.lines.filter((x) => x.en !== line.en), 2)]).map((x) => ({ node: x.en, right: x === line })) }));
  return [{ type: 'dialogue', d: l.dialogue }, ...asks, { type: 'roleplay', d: l.dialogue }, { type: 'say', say: l.say }, { type: 'note', title: 'Good to know', body: h('p.lead', mixed(l.tip)) }];
}

export function finishScreen({ title, sub, stats = [], next, back, extra }) {
  return h('div.finish', h('div.gate.k.display', { lang: 'ko', 'aria-hidden': 'true' }, '문'), h('h1', title), sub && h('p.lead', sub), stats.length > 0 && h('div.finish-stats', stats.map(([n, t]) => h('div', h('p.figure', n), h('p.muted', t)))), extra, h('div.row.center', next && h('a.btn.primary.big', { href: next[0] }, next[1]), h('a.btn', { href: back[0] }, back[1])));
}
const missedWords = (misses, all) => { const list = all.filter((w) => misses.has(w.id)); return list.length > 0 && h('div', h('p.muted', 'Look at these once more:'), h('div.chips.center', list.map((w) => h('span.chip', ko(w.ko), ` ${w.en}`)))); };

export const partItems = (l, part) => (part === 'words' ? wordItems(l.words, pool(l), l.sentences) : part === 'pattern' ? patternItems(l) : talkItems(l));

export function lessonPartView(id, part) {
  const rec = () => state.lessons[id] || {};
  const l = lessonById.get(id);
  if (!l || !PARTS.includes(part)) return null;
  const items = partItems(l, part);
  return runSession({ title: `${l.title}: ${PART_INFO[part][0]}`, items, exitTo: `#/lesson/${id}`, onDone: ({ misses, right, total }) => {
    finishPart(l, part, misses);
    const nextPart = PARTS.find((p) => !state.lessons[id][p]), all = !nextPart, following = LESSONS[l.n];
    return finishScreen({
      title: all ? `Lesson ${id} complete` : { words: 'New words, in your head', pattern: 'You’ve got the pattern', talk: 'You held a conversation' }[part],
      sub: all ? `You can now ${l.can[0].toLowerCase()}${l.can.slice(1)}.` : { words: 'They’re scheduled to come back tomorrow, then at growing gaps.', pattern: rec().talk ? 'It gets easier every time you reuse it.' : 'Next: hear it used in a real conversation.', talk: 'Fill in the parts you skipped and this one’s yours.' }[part],
      stats: total ? [[`${Math.round((right / total) * 100)}%`, 'right first time'], part === 'words' && [String(l.words.length), 'words added to reviews']].filter(Boolean) : [],
      extra: missedWords(misses, l.words),
      next: nextPart ? [`#/lesson/${id}/${nextPart}`, `Next: ${PART_INFO[nextPart][0].toLowerCase()}`] : following ? [`#/lesson/${following.id}`, `On to lesson ${following.id}`] : ['#/read', 'Read a story'],
      back: ['#/today', 'Done for now'] });
  } });
}

export function packView(id) {
  const p = packById.get(id);
  if (!p) return null;
  const fresh = p.words.filter((w) => !wordCard(w));
  return h('div.page', h('a.crumb', { href: '#/course' }, icon('back', 18), 'Course'), h('header.page-head', h('h1', p.title), h('p.lead', fresh.length ? `${p.words.length} words, learned eight at a time.` : 'Every word here is in your reviews.')),
    fresh.length > 0 && h('a.btn.primary.big', { href: `#/pack/${id}/learn` }, fresh.length > 8 ? 'Learn the next 8' : `Learn ${fresh.length} words`), wordTable(p.words));
}
export function packLearnView(id) {
  const p = packById.get(id), words = p?.words.filter((w) => !wordCard(w)).slice(0, 8) || [];
  if (!words.length) return packView(id);
  return runSession({ title: p.title, items: wordItems(words, p.words, LESSONS.flatMap((l) => l.sentences)), exitTo: `#/pack/${id}`, onDone: ({ misses, right, total }) => {
    for (const w of words) learn(`w:${w.id}|r`, misses.has(w.id) ? 2 : 3);
    markDone('pack');
    return finishScreen({ title: `${words.length} more words`, sub: 'First review tomorrow.', stats: [[`${Math.round((right / total) * 100)}%`, 'right first time']], extra: missedWords(misses, words), next: p.words.some((w) => !wordCard(w)) ? [`#/pack/${id}`, 'Keep going'] : null, back: ['#/today', 'Done for now'] });
  } });
}

/** Mixed test for a set of lessons. */
export function testItems(lessons, n = 16) {
  const words = sample(lessons.flatMap((l) => l.words), Math.round(n / 2)), sents = sample(lessons.flatMap((l) => l.sentences), n - words.length), choices = lessons.flatMap((l) => l.words);
  return shuffle([...words.map((w, i) => (i % 3 === 2 && w.ko.length <= 5 ? make.type(w) : i % 3 ? make.enToKo(w, choices) : make.koToEn(w, choices))), ...sents.map((s, i) => (i % 2 ? make.build(s) : make.cloze(s, i % 4 === 0)))]).map((x) => ({ ...x, tries: 9, unsure: true }));
}
export function testView(n) {
  const u = UNITS[Number(n) - 1];
  if (!u) return null;
  return runSession({ title: `Test: ${u.name}`, items: testItems(u.lessons), exitTo: '#/course', onDone: ({ right, total }) => {
    const pct = Math.round((right / total) * 100), pass = pct >= 80;
    if (pass) passUnit(u);
    return finishScreen({ title: pass ? `${u.name}: passed` : 'Not quite yet', sub: pass ? 'All three lessons are marked done. Their words will drop into your reviews over the next two weeks, so nothing slips.' : 'You need 80% to skip this unit. The lessons will fill the gaps quickly.', stats: [[`${pct}%`, 'correct']], next: pass ? (UNITS[u.n] ? [`#/lesson/${UNITS[u.n].lessons[0].id}`, 'Next unit'] : ['#/today', 'Today']) : [`#/lesson/${u.lessons[0].id}`, `Start lesson ${u.lessons[0].id}`], back: ['#/course', 'Back to course'] });
  } });
}
