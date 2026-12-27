import { h, ko, mixed, shuffle, sample } from '../dom.js';
import { HANGUL } from '../../content/index.js';
import { state, save, markDone } from '../store.js';
import { runSession, hearing } from '../player.js';
import { finishScreen } from './course.js';
import { romanize, pronounce } from '../lib/hangul.js';
import { playButton } from '../words.js';




function lettersQuiz(target, pool) {
  const wrong = sample(pool.filter((x) => x[0] !== target[0] && x[1] !== target[1]), 3);
  const byEar = hearing();
  return { type: 'choice', ask: byEar ? 'Which letter is this?' : `Which letter sounds like “${target[1]}”?`, listenTo: byEar ? target[0] : null, options: shuffle([target, ...wrong]).map((x) => ({ node: ko(x[0], 'display mid'), right: x === target, reveal: x === target && h('span', ko(x[0]), ' · ', x[1]) })) };
}
const nameQuiz = (target, pool) => ({ type: 'choice', ask: 'What does it sound like?', show: ko(target[0], 'display huge'), options: shuffle([target, ...sample(pool.filter((x) => x[1] !== target[1]), 3)]).map((x) => ({ node: x[1], right: x === target })) });
export const pairQuiz = ([a, b]) => { const right = Math.random() < 0.5 ? a : b; return { type: 'choice', ref: `${a}/${b}`, ask: 'Which one did you hear?', listenTo: right, options: [a, b].map((x) => ({ node: ko(x, 'display mid'), right: x === right })) }; };
const readQuiz = (word, words) => { const [k, en] = word; return { type: 'choice', ask: 'Read it, then pick how it sounds', show: ko(k, 'display'), options: shuffle([word, ...sample(words.filter((x) => x[0] !== k), 3)]).map((x) => ({ node: romanize(x[0]), right: x === word, reveal: x === word && h('span', ko(k), ` · ${en}`) })) }; };

export function hangulView(id) {
  const i = HANGUL.findIndex((x) => x.id === id), x = HANGUL[i];
  if (!x) return null;
  const words = x.words.map((w) => w.split('|')), pool = HANGUL.slice(0, 6).slice(0, i + 1).flatMap((q) => q.letters), final = id === 'h7';
  const quizPool = pool.length >= 4 ? pool : HANGUL[0].letters;
  const items = [{ type: 'note', title: x.title, body: h('div.prose', x.intro.map((p) => h('p.lead', mixed(p)))) }];
  if (x.changes) items.push({ type: 'note', title: 'Spelled one way, said another', body: h('ul.changes', x.changes.map((w) => h('li', ko(w), '→', ko(pronounce(w), 'said'), playButton(w, { size: 18 })))) });
  for (let k = 0; k < x.letters.length; k += 3) {
    const chunk = x.letters.slice(k, k + 3);
    items.push(...chunk.map((letter) => ({ type: 'letter', letter, final })));
    if (!final) items.push(...shuffle(chunk).flatMap((t, n) => (n % 2 ? [lettersQuiz(t, quizPool)] : [nameQuiz(t, quizPool)])));
  }
  if (!final) items.push(...sample(x.letters, 4).map((t) => lettersQuiz(t, quizPool)));
  if (hearing()) items.push(...sample(x.pairs, 4).map(pairQuiz));
  const syllables = [...new Set(words.flatMap(([k]) => [...k]))].filter((s) => !/[ㅘ-ㅙ]/.test(s));
  items.push(...sample(syllables, id === 'h8' ? 0 : 4).map((syllable) => ({ type: 'assemble', syllable })));
  items.push(...sample(words, 5).map((w) => readQuiz(w, words)));
  items.push({ type: 'match', words: sample(words, 5).map(([k, en]) => ({ ko: k, en, id: k })) });
  return runSession({ title: x.title, items, exitTo: '#/course', onDone: ({ right, total }) => {
    state.hangul[id] = Date.now(); save(); markDone('hangul');
    const next = HANGUL[i + 1];
    return finishScreen({ title: next ? x.title : 'You can read Korean', sub: next ? `You can now ${x.can[0].toLowerCase()}${x.can.slice(1)}.` : 'Slowly at first, and that’s fine. Every lesson from here is reading practice.', stats: [[`${Math.round((right / total) * 100)}%`, 'right first time']], extra: h('div.chips.center', words.slice(0, 6).map(([k, en]) => h('span.chip', ko(k), ` ${en}`))), next: next ? [`#/hangul/${next.id}`, `Next: ${next.title}`] : ['#/lesson/1', 'Start lesson 1'], back: ['#/today', 'Done for now'] });
  } });
}
