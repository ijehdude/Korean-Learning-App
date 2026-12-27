// Parses the compact lesson files into linked objects used by the rest of the app.
import stage1 from './stage1.js';
import stage2 from './stage2.js';
import stage3 from './stage3.js';
import stage4 from './stage4.js';
import packs from './packs.js';
import stories from './stories.js';
import phrasebook from './phrasebook.js';
import glossary from './glossary.js';
import { HANGUL } from './hangul.js';
import { Analyzer } from '../js/lib/analyze.js';

export { HANGUL };

const rows = (text) => text.trim().split('\n').map((l) => l.split('|').map((x) => x.trim()));

export const STAGES = [
  { n: 1, name: 'First conversations', ko: '첫걸음', level: 'A1', blurb: 'Introduce yourself, order food, shop, tell the time and talk about your day.' },
  { n: 2, name: 'Everyday life', ko: '일상', level: 'A1–A2', blurb: 'Make plans, get around, ask favors, give reasons and meet the family.' },
  { n: 3, name: 'Telling your story', ko: '내 이야기', level: 'A2', blurb: 'Describe, compare, explain rules and symptoms, and drop into casual speech.' },
  { n: 4, name: 'Real conversation', ko: '진짜 대화', level: 'A2–B1', blurb: 'React naturally, report what people said, tell stories and handle an interview.' },
];

const UNIT_NAMES = [
  'Meeting people', 'Getting what you need', 'Your daily life', 'Time and money',
  'Yes, no, and what’s next', 'Out in the city', 'Longer sentences', 'People and plans',
  'Experiences', 'Rules and conditions', 'Choices and reasons', 'Life stories',
  'Sounding natural', 'Commitments', 'Reporting', 'Speaking your mind',
];

// ---------------------------------------------------------------- words

/** id → word. A word: {id, ko, en, pos, note, lesson, pack, stage} */
export const WORDS = new Map();
const byKo = new Map();

function addWord([ko, en, pos, note = ''], from, reuse) {
  const known = byKo.get(ko) || [];
  const same = known.find((w) => w.pos === pos && (reuse || w.en === en));
  if (same) return same;
  let id = `${ko}:${pos}`;
  for (let n = 2; WORDS.has(id); n++) id = `${ko}:${pos}:${n}`;
  const w = { id, ko, en, pos, note, lesson: null, pack: null, stage: 0, ...from };
  WORDS.set(id, w);
  byKo.set(ko, [...known, w]);
  return w;
}

// ---------------------------------------------------------------- lessons

const strip = (s) => s.replace(/[{}]/g, '');

export const LESSONS = [stage1, stage2, stage3, stage4].flatMap((list, si) => list.map((raw) => {
  const stage = si + 1;
  const words = rows(raw.words).map((r) => addWord(r, { lesson: raw.id, stage }));
  const sentences = rows(raw.s).map(([marked, en, wrong = ''], i) => {
    const [, before, answer, after] = marked.match(/^(.*?)\{(.+?)\}(.*)$/) || [];
    return { id: `s:${raw.id}:${i}`, ko: strip(marked), en, before, answer, after, wrong: wrong.split(',').filter(Boolean), lesson: raw.id, stage };
  });
  const [prompt, ko, en] = raw.say.split('|');
  return {
    ...raw, stage, n: Number(raw.id), words, sentences,
    unit: Math.ceil(Number(raw.id) / 3),
    grammar: { ...raw.g, lesson: raw.id, stage, ex: rows(raw.g.ex).map(([k, e]) => ({ ko: k, en: e })) },
    dialogue: { at: raw.d.at, lines: rows(raw.d.lines).map(([who, k, e]) => ({ who, ko: k, en: e, you: who === '알렉스' })) },
    say: { prompt, ko, en },
  };
}));

export const lessonById = new Map(LESSONS.map((l) => [l.id, l]));
export const UNITS = UNIT_NAMES.map((name, i) => ({ n: i + 1, name, stage: Math.floor(i / 4) + 1, lessons: LESSONS.filter((l) => l.unit === i + 1) }));
export const GRAMMAR = LESSONS.map((l) => l.grammar);
export const SENTENCES = new Map(LESSONS.flatMap((l) => l.sentences).map((s) => [s.id, s]));

export const PACKS = packs.map((p) => ({ ...p, words: rows(p.words).map((r) => addWord(r, { pack: p.id, stage: p.stage }, true)) }));
export const packById = new Map(PACKS.map((p) => [p.id, p]));

for (const r of rows(glossary)) addWord(r, {}, true);

export const STORIES = stories.map((s) => ({
  ...s,
  lines: rows(s.lines).map(([ko, en]) => ({ ko, en })),
  q: rows(s.q).map(([q, right, ...wrong]) => ({ q, right, wrong })),
}));
export const storyById = new Map(STORIES.map((s) => [s.id, s]));

export const PHRASES = phrasebook.map((c) => ({ ...c, phrases: rows(c.phrases).map(([ko, en, note = '']) => ({ ko, en, note })) }));

/** Words a learner is actually taught (lessons + packs), as opposed to lookup-only glossary entries. */
export const TAUGHT = [...WORDS.values()].filter((w) => w.lesson || w.pack);

export const analyzer = new Analyzer([...WORDS.values()]);

export const POS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', pron: 'pronoun', det: 'determiner', num: 'number', cnt: 'counter', exp: 'expression', intj: 'interjection', conj: 'connector', part: 'particle', name: 'name' };
