// Learner state: saved in this browser only. Everything that schedules reviews goes through here.
import { newCard, review, retrievability, startOfDay, addDays, DAY, AGAIN, HARD, GOOD, EASY } from './lib/fsrs.js';
import { WORDS, SENTENCES, LESSONS, UNITS, HANGUL } from '../content/index.js';

const KEY = 'malmun-v1';
const OLD_KEY = 'korean-app-state';

const fresh = () => ({
  v: 1, onboarded: false, start: null,
  settings: { goal: 15, roman: 'auto', rate: 0.9, voice: '', theme: 'auto', retention: 0.9, screenKeys: true, audio: true, speaking: true },
  hangul: {}, lessons: {}, stories: {}, cards: {}, notes: {}, mine: [], days: {}, journal: [], plan: {},
});

function merge(saved) {
  const base = fresh();
  return { ...base, ...saved, settings: { ...base.settings, ...saved.settings } };
}
function load() {
  try { const raw = localStorage.getItem(KEY); return raw ? merge(JSON.parse(raw)) : fresh(); } catch { return fresh(); }
}

export let state = load();
let timer = 0, saveFailed = false;

function write() {
  clearTimeout(timer); timer = 0;
  try { localStorage.setItem(KEY, JSON.stringify(state)); saveFailed = false; } catch { saveFailed = true; }
}
export function save() { if (!timer) timer = setTimeout(write, 250); }
export const saveIsBroken = () => saveFailed;
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', () => { if (timer) write(); });
  // Another tab saved: take its version rather than overwriting it later.
  window.addEventListener('storage', (e) => { if (e.key === KEY && e.newValue) { clearTimeout(timer); timer = 0; state = merge(JSON.parse(e.newValue)); } });
}

export function hadOldApp() { try { return !!localStorage.getItem(OLD_KEY); } catch { return false; } }
export const exportData = () => JSON.stringify(state);
export function importData(text) {
  const data = JSON.parse(text);
  const isMap = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
  if (data?.v !== 1 || ![data.cards, data.settings, data.lessons, data.days].every(isMap)) throw new Error('not a backup');
  state = merge(data); write();
}
export function resetAll() { state = fresh(); write(); }
export function set(key, value) { state.settings[key] = value; save(); }

// ---------------------------------------------------------------- days, time and streak

export function dayKey(ms = Date.now()) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
export function today() {
  const k = dayKey();
  return (state.days[k] ??= { ms: 0, rev: 0, ok: 0, done: [] });
}
export function markDone(what) { const d = today(); if (!d.done.includes(what)) d.done.push(what); save(); }
export const didToday = (what) => (state.days[dayKey()]?.done || []).includes(what);

let lastTouch = 0;
/** Count active time only: gaps longer than 30 s are breaks, not study. */
export function touch() {
  const now = Date.now();
  if (lastTouch) { const gap = now - lastTouch; if (gap > 0) today().ms += Math.min(gap, 30000); save(); }
  lastTouch = now;
}
export const isActiveDay = (d) => !!d && (d.ms >= 120000 || d.rev >= 5 || d.done.length > 0);

/** Consecutive active days. One missed day a week is forgiven. */
export function streak(now = Date.now()) {
  let n = 0, sinceMiss = 7;
  let at = startOfDay(now);
  if (!isActiveDay(state.days[dayKey(at)])) at = addDays(at, -1);
  for (;;) {
    if (isActiveDay(state.days[dayKey(at)])) { n++; sinceMiss++; } else if (sinceMiss >= 7 && isActiveDay(state.days[dayKey(addDays(at, -1))])) sinceMiss = 0; else return n;
    at = addDays(at, -1);
  }
}

// ---------------------------------------------------------------- cards
// Card ids: "w:<word id>|r" recognise, "w:<word id>|p" produce, "s:<lesson>:<n>" sentence gap, "m:<n>|r" learner's own.

const MATURE = 21, UNLOCK_PRODUCTION = 7, NEW_PRODUCTION_PER_DAY = 8;
const opts = () => ({ retention: state.settings.retention, fuzz: Math.random() * 2 - 1 });

export function subjectOf(id) {
  if (id.startsWith('s:')) { const s = SENTENCES.get(id); return s && { type: 'sentence', sentence: s }; }
  const [ref, kind] = id.split('|');
  const word = ref.startsWith('m:') ? state.mine.find((m) => m.id === ref) : WORDS.get(ref.slice(2));
  return word && { type: kind === 'p' ? 'produce' : 'recognise', word };
}
export const wordCard = (w) => state.cards[w.id.startsWith('m:') ? `${w.id}|r` : `w:${w.id}|r`];
export const isDue = (c, now = Date.now()) => c.due <= now;

/** First sight of a card. The first review always comes the next day, whatever the rating. */
export function learn(id, rating = GOOD, { known = false, now = Date.now() } = {}) {
  if (state.cards[id]) return;
  const c = review(newCard(), rating === AGAIN ? HARD : rating, now, { retention: state.settings.retention });
  c.due = known ? addDays(now, 3 + Math.floor(Math.random() * 14)) : addDays(now, 1);
  state.cards[id] = c;
  save();
}

export function grade(id, rating, now = Date.now()) {
  const before = state.cards[id] || newCard();
  const c = review(before, rating, now, opts());
  state.cards[id] = c;
  const d = today();
  d.rev++; if (rating > AGAIN) d.ok++;
  // Once you reliably understand a word, start being asked to produce it.
  if (id.startsWith('w:') && id.endsWith('|r') && c.s >= UNLOCK_PRODUCTION) {
    const pid = id.replace('|r', '|p');
    const w = WORDS.get(id.slice(2, -2));
    if (!state.cards[pid] && w && w.pos !== 'name' && (d.prod || 0) < NEW_PRODUCTION_PER_DAY) { d.prod = (d.prod || 0) + 1; learn(pid, HARD, { now }); }
  }
  save();
  return c;
}

/** Remember everything a grade can change, and return a function that puts it back. */
export function undoPoint(id) {
  const ids = [id, id.replace('|r', '|p')], k = dayKey(), cards = ids.map((x) => structuredClone(state.cards[x])), day = structuredClone(state.days[k]);
  return () => {
    ids.forEach((x, i) => { if (cards[i]) state.cards[x] = cards[i]; else delete state.cards[x]; });
    const ms = state.days[k]?.ms || 0;
    if (day) state.days[k] = { ...day, ms }; else delete state.days[k];
    save();
  };
}

export function dueCards(now = Date.now()) {
  return Object.entries(state.cards).filter(([id, c]) => isDue(c, now) && subjectOf(id)).map(([id, c]) => ({ id, c }));
}
/** A batch to review: the memories closest to being lost come first; both sides of one word never share a batch. */
export function reviewBatch(size = 25, now = Date.now()) {
  const seen = new Set(), out = [];
  const ranked = dueCards(now).sort((a, b) => retrievability((now - a.c.last) / DAY, a.c.s) - retrievability((now - b.c.last) / DAY, b.c.s));
  for (const x of ranked) { const root = x.id.split('|')[0]; if (seen.has(root)) continue; seen.add(root); out.push(x.id); if (out.length >= size) break; }
  return out;
}
export function forecast(days = 7, now = Date.now()) {
  const start = startOfDay(now), out = new Array(days).fill(0);
  for (const [id, c] of Object.entries(state.cards)) { if (!subjectOf(id)) continue; const i = Math.max(0, Math.round((startOfDay(c.due) - start) / DAY)); if (i < days) out[i]++; }
  return out;
}
export function wordStats() {
  let learning = 0, solid = 0;
  for (const [id, c] of Object.entries(state.cards)) if (id.endsWith('|r') && subjectOf(id)) { if (c.s >= MATURE) solid++; else learning++; }
  return { learning, solid, total: learning + solid };
}
/** Words that keep slipping: these need a memory hook, not more repetitions. */
export const tricky = () => Object.entries(state.cards).filter(([id, c]) => c.lapses >= 3 && c.s < MATURE && subjectOf(id)?.word).map(([id]) => subjectOf(id).word).filter((w, i, a) => a.indexOf(w) === i);
export const isKnown = (w) => !!wordCard(w) || (!!w.lesson && !!state.lessons[w.lesson]?.words);

export function addWord(w) { learn(`w:${w.id}|r`, HARD); }
export function addOwn(korean, english) {
  const id = `m:${Date.now().toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
  state.mine.push({ id, ko: korean, en: english, pos: 'exp', note: '' });
  learn(`${id}|r`, HARD);
}

// ---------------------------------------------------------------- course progress

export const PARTS = ['words', 'pattern', 'talk'];
export const partsDone = (id) => PARTS.filter((p) => state.lessons[id]?.[p]).length;
export const lessonDone = (id) => partsDone(id) === 3;

export function finishPart(lesson, part, misses = new Map()) {
  (state.lessons[lesson.id] ??= {})[part] ||= Date.now();
  if (part === 'words') for (const w of lesson.words) { const m = misses.get(w.id) || 0; learn(`w:${w.id}|r`, m === 0 ? GOOD : HARD); }
  if (part === 'pattern') for (const s of [...lesson.sentences].sort((a, b) => (misses.get(b.id) || 0) - (misses.get(a.id) || 0)).slice(0, 2)) learn(s.id, misses.get(s.id) ? HARD : GOOD);
  markDone('lesson');
}
/** Passed the test for a unit: count its lessons as done and spread its words over the coming weeks. */
export function passUnit(unit) {
  for (const l of unit.lessons) {
    const rec = (state.lessons[l.id] ??= {});
    for (const p of PARTS) rec[p] ||= Date.now();
    rec.tested = true;
    for (const w of l.words) learn(`w:${w.id}|r`, EASY, { known: true });
    for (const s of l.sentences.slice(0, 2)) learn(s.id, EASY, { known: true });
  }
  markDone('lesson');
}
export const hangulDone = () => HANGUL.every((x) => state.hangul[x.id]);
export function nextUp() {
  if (state.start === 'hangul' || state.start == null) { const next = HANGUL.find((x) => !state.hangul[x.id]); if (next) return { kind: 'hangul', item: next }; }
  const from = state.start === 'hangul' || state.start == null ? 1 : Number(state.start) || 1;
  const lesson = LESSONS.find((l) => l.n >= from && !lessonDone(l.id)) || LESSONS.find((l) => !lessonDone(l.id));
  return lesson ? { kind: 'lesson', item: lesson, part: PARTS.find((p) => !state.lessons[lesson.id]?.[p]) } : null;
}
export const finishedLessons = () => LESSONS.filter((l) => state.lessons[l.id]?.pattern);
export const unitDone = (u) => u.lessons.every((l) => lessonDone(l.id));
export const currentStage = () => { const n = nextUp(); return n?.kind === 'lesson' ? n.item.stage : n ? 0 : 4; };
export const showRoman = () => state.settings.roman === 'on' || (state.settings.roman === 'auto' && state.start === 'hangul' && !hangulDone());
export { UNITS };
