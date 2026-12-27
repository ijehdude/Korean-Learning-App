import { h, fill, ko, icon, mixed, shuffle, sample } from '../dom.js';
import { LESSONS, STORIES, WORDS, HANGUL, lessonById } from '../../content/index.js';
import { state, finishedLessons, markDone, save, wordCard, currentStage, touch } from '../store.js';
import { runSession, make, hearing, recorder } from '../player.js';
import { finishScreen } from './course.js';
import { pairQuiz } from './hangul.js';
import { FORMS, conjugate, classOf, CLASS_NOTE } from '../lib/conjugate.js';
import { NUMBER_DRILLS } from '../lib/numbers.js';
import { hangulInput } from '../keyboard.js';
import { normalize, decompose } from '../lib/hangul.js';
import { sentence, playButton, slowButton } from '../words.js';
import { rolePlay, micButton, diffLine, speakingOn } from '../dialogue.js';
import { speak, stop, hasVoice } from '../lib/speech.js';
import { writingReport } from '../writing.js';

const crumb = () => h('a.crumb', { href: '#/practice' }, icon('back', 18), 'Practice');
const known = () => (finishedLessons().length ? finishedLessons() : LESSONS.slice(0, 2));
const needVoice = (name) => h('div.page', crumb(), h('h1', name), h('p.lead', 'This drill needs a Korean voice, and this device doesn’t have one yet.'), h('a.btn', { href: '#/settings' }, 'How to add one'));

export function practiceView() {
  const card = (href, title, sub, k) => h('a.drill', { href: `#/practice/${href}` }, h('span.k.display', { lang: 'ko' }, k), h('strong', title), h('span.muted', sub));
  return h('div.page', h('header.page-head', h('h1', 'Practice'), h('p.lead', 'Fluency is speed. These drills turn what you know into what you can do without thinking.')),
    h('section', h('h2', 'Speak'), h('div.drills', card('roleplay', 'Role-play', 'Play your part in any conversation', '대화'), card('shadowing', 'Shadowing', 'Listen, copy, compare your recording', '따라 말하기'), card('journal', 'Journal', 'Write or say something true', '일기'))),
    h('section', h('h2', 'Listen'), h('div.drills', card('dictation', 'Dictation', 'Type what you hear', '받아쓰기'), card('sounds', 'Sound pairs', '달, 탈 or 딸? Train your ear', '달 탈 딸'))),
    h('section', h('h2', 'Build speed'), h('div.drills', card('conjugation', 'Verb gym', 'Every ending, every irregular', '가요 갔어요'), card('numbers', 'Numbers', 'Prices, times, dates, counters', '만 오천 원'), card('particles', 'Particles', '은/는, 이/가, 을/를, 에/에서', '을 를'))));
}

const wrapUp = (id, title, again) => ({ right, total }) => { markDone(id); return finishScreen({ title, stats: total ? [[`${right}/${total}`, 'right first time']] : [], next: [again, 'Go again'], back: ['#/practice', 'All drills'] }); };

export function dictationView() {
  if (!hasVoice()) return needVoice('Dictation');
  return runSession({ title: 'Dictation', exitTo: '#/practice', items: sample(known().flatMap((l) => l.sentences), 8).map(make.dictation), onDone: wrapUp('dictation', 'Your ear’s getting sharper', '#/practice/dictation?more') });
}
export function soundsView() {
  if (!hasVoice()) return needVoice('Sound pairs');
  return runSession({ title: 'Sound pairs', exitTo: '#/practice', items: sample([...HANGUL.flatMap((x) => x.pairs), ['달', '탈'], ['탈', '딸'], ['방', '빵'], ['불', '풀'], ['풀', '뿔'], ['자다', '차다'], ['사다', '싸다']], 14).map(pairQuiz), onDone: wrapUp('sounds', 'Well heard', '#/practice/sounds?more') });
}

// Only offers alternatives that are definitely wrong: topic and subject markers can often both work, so they never compete.
const P_TRAPS = { 은: ['는', '을', '에서'], 는: ['은', '를', '에서'], 이: ['가', '을', '에서'], 가: ['이', '를', '에서'], 을: ['를', '에', '에서'], 를: ['을', '에', '에서'], 에: ['를', '을', '이'], 에서: ['를', '을', '가'], 로: ['으로', '를', '가'], 으로: ['로', '을', '이'] };
export function particleItem(s) {
  const words = s.ko.split(' ');
  for (const i of shuffle(words.map((_, k) => k).slice(0, -1))) {
    const m = words[i].match(/^([가-힣]+?)(에서|으로|은|는|이|가|을|를|에|로)$/);
    if (!m) continue;
    const [, noun, p] = m;
    const w = [...WORDS.values()].find((x) => x.ko === noun && ['n', 'pron', 'name'].includes(x.pos));
    if (!w) continue;
    const closed = !!decompose(noun.at(-1))[2];
    const wrong = P_TRAPS[p].filter((x) => x !== p).slice(0, 2);
    if (!wrong.length) continue;
    return { type: 'cloze', s: { ...s, before: [...words.slice(0, i), noun].join(' '), answer: p, after: ` ${words.slice(i + 1).join(' ')}`, wrong }, closed };
  }
  return null;
}
export function particlesView() {
  const items = shuffle(known().flatMap((l) => l.sentences)).map(particleItem).filter(Boolean).slice(0, 12);
  if (!items.length) items.push(...LESSONS.slice(0, 9).flatMap((l) => l.sentences).map(particleItem).filter(Boolean).slice(0, 12));
  return runSession({ title: 'Particles', exitTo: '#/practice', items, onDone: wrapUp('particles', 'Particles, sorted', '#/practice/particles?more') });
}

// ---------------------------------------------------------------- endless drills

/** Endless typed drill. next() → {show, answer, alt, explain, hear} */
function endless({ title, intro, controls, next, id }) {
  let q, answered = false, run = 0, best = 0, count = 0;
  const box = h('div.ex'), msg = h('div.feedback', { role: 'status' }), score = h('p.muted');
  const btn = h('button.btn.primary.wide', { type: 'button', onclick: () => (answered ? ask() : check()) });
  let input;
  function ask() {
    touch(); answered = false; q = next(); fill(msg); msg.className = 'feedback';
    if (q.digits) {
      const f = h('input.field', { type: 'text', inputmode: 'numeric', 'aria-label': 'Your answer', autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } } });
      input = { el: f, focus: () => f.focus(), get value() { return f.value; }, lock: () => { f.readOnly = true; } };
    } else input = hangulInput({ onEnter: () => btn.click() });
    fill(box, q.show, input.el); btn.textContent = 'Check';
    if (q.auto && hearing()) q.auto();
    if (!matchMedia('(hover: none)').matches) input.focus();
  }
  function check() {
    if (!input.value.trim()) return;
    const clean = q.digits ? (x) => x.replace(/\D/g, '') : normalize;
    const ok = [q.answer, q.alt].filter(Boolean).some((a) => clean(a) === clean(input.value));
    answered = true; count++; run = ok ? run + 1 : 0; best = Math.max(best, run); input.lock();
    if (count >= 5) markDone(id);
    msg.className = `feedback ${ok ? 'good' : 'bad'}`;
    fill(msg, h('strong.verdict', ok ? ko('맞아요!') : 'It’s'), !ok && h('div.reveal', q.digits ? h('strong', q.answer) : diffLine(q.answer, input.value)), q.explain && h('p', mixed(q.explain)), h('div.row', playButton(q.hear || q.answer), slowButton(q.hear || q.answer)));
    if (hearing() && !q.auto) speak(q.hear || q.answer);
    score.textContent = `${run} in a row · best ${best}`; btn.textContent = 'Next'; btn.focus({ preventScroll: true });
  }
  const el = h('div.page.gym', crumb(), h('h1', title), h('p.lead', mixed(intro)), h('div.panel', box, msg, btn, score), h('section', h('h2', 'What to drill'), controls(() => ask())));
  el.cleanup = stop;
  ask();
  return el;
}
const pills = (options, isOn, toggle) => h('div.pills', options.map(([v, label, title]) => { const b = h('button.pill', { type: 'button', title: title || '', 'aria-pressed': String(isOn(v)), onclick: () => { toggle(v); b.parentNode.querySelectorAll('.pill').forEach((x, i) => x.setAttribute('aria-pressed', String(isOn(options[i][0])))); } }, mixed(label)); return b; }));

export function conjugationView() {
  const stage = Math.max(1, currentStage());
  const on = new Set(Object.entries(FORMS).filter(([, f]) => f.stage <= stage).map(([k]) => k).slice(0, 6));
  let hard = false;
  const verbs = [...WORDS.values()].filter((w) => (w.pos === 'v' || w.pos === 'adj') && (w.lesson || w.pack) && !w.ko.includes(' ') && !['싶다', '아니다', '계시다', '드시다', '주무시다', '그렇다'].includes(w.ko));
  const mine = verbs.filter((w) => wordCard(w));
  const base = mine.length >= 12 ? mine : verbs.filter((w) => w.stage <= Math.max(stage, 1));
  return endless({ id: 'conjugation', title: 'Verb gym', intro: 'Aim for speed, not analysis. When 먹었어요 comes out faster than you can think “past tense”, you own it.',
    controls: (again) => h('div.controls', pills(Object.entries(FORMS).map(([k, f]) => [k, f.label, f.pattern]), (k) => on.has(k), (k) => { if (on.has(k)) { if (on.size > 1) on.delete(k); } else on.add(k); again(); }), h('label.check', h('input', { type: 'checkbox', onchange: (e) => { hard = e.target.checked; again(); } }), 'Irregulars only')),
    next: () => {
      const form = sample([...on], 1)[0], f = FORMS[form];
      const pool = (hard ? verbs.filter((w) => !['regular', 'ha'].includes(classOf(w.ko))) : base).filter((w) => !f.v || w.pos === 'v');
      const w = sample(pool.length ? pool : verbs.filter((x) => x.pos === 'v'), 1)[0];
      const answer = conjugate(w.ko, form, w.pos);
      return { show: h('div', h('p.eyebrow', f.label), h('div.gym-q', ko(w.ko, 'display'), h('span.en', w.en)), h('p.muted', mixed(f.pattern))), answer, explain: CLASS_NOTE[classOf(w.ko)] };
    } });
}

export function numbersView() {
  let kind = 'price', listen = false;
  return endless({ id: 'numbers', title: 'Numbers', intro: 'Korean runs two number systems side by side. Drill until prices and times stop needing math.',
    controls: (again) => { const note = h('p.muted', mixed(NUMBER_DRILLS[kind].note)); return h('div.controls', pills(Object.entries(NUMBER_DRILLS).map(([k, d]) => [k, d.name]), (k) => k === kind, (k) => { kind = k; fill(note, ...mixed(NUMBER_DRILLS[k].note)); again(); }), hasVoice() && h('label.check', h('input', { type: 'checkbox', onchange: (e) => { listen = e.target.checked; again(); } }), 'Listen and type the digits'), note); },
    next: () => {
      const q = NUMBER_DRILLS[kind].make();
      if (listen && kind !== 'date') return { digits: true, show: h('div.row.center', playButton(q.ko, { size: 40, cls: 'big' }), slowButton(q.ko)), auto: () => speak(q.ko), answer: q.show, hear: q.ko, explain: q.ko };
      return { show: h('div', h('p.eyebrow', 'Write it in Korean words'), h('p.gym-num', q.show)), answer: q.ko, alt: q.alt };
    } });
}

// ---------------------------------------------------------------- conversations

function lessonPicker(title, lead, base) {
  const done = new Set(finishedLessons().map((l) => l.id));
  const list = [...LESSONS].sort((a, b) => done.has(b.id) - done.has(a.id) || a.n - b.n);
  return h('div.page', crumb(), h('header.page-head', h('h1', title), h('p.lead', lead)), h('ul.lessons', list.map((l) => h('li', h('a.lesson-row', { href: `#/practice/${base}/${l.id}`, class: done.has(l.id) ? 'known' : '' }, h('span.lesson-ko.k.display', { lang: 'ko' }, l.ko), h('span.lesson-en', l.title, h('small', l.dialogue.at)), icon('next', 20))))));
}
export function roleplayView(id) {
  const l = id && lessonById.get(id);
  if (!l) return lessonPicker('Role-play', 'You’re 알렉스. The other person speaks, you see your line in English, and you say it in Korean.', 'roleplay');
  const after = h('div.row', { hidden: true }, h('a.btn', { href: '#/practice/roleplay' }, 'Pick another'));
  const v = rolePlay(l.dialogue, () => { markDone('roleplay'); touch(); after.hidden = false; });
  const el = h('div.page', h('a.crumb', { href: '#/practice/roleplay' }, icon('back', 18), 'Role-play'), h('h1', l.title), v.el, after);
  el.cleanup = v.cleanup;
  return el;
}

export function shadowingView(id) {
  if (!hasVoice()) return needVoice('Shadowing');
  const l = id && lessonById.get(id);
  if (!l) return lessonPicker('Shadowing', 'Play a line, say it along with the voice, then record yourself and compare. Copy the melody before the words.', 'shadowing');
  let i = 0, rate = 0.8;
  const lines = l.dialogue.lines, body = h('div.ex.panel');
  let mic = null;
  const show = () => {
    touch(); mic?.cancel();
    const line = lines[i], out = h('div.role-answer'), say = () => speak(line.ko, { rate });
    mic = speakingOn() ? micButton(line.ko, (r) => fill(out, diffLine(line.ko, r.text), h('p.muted', r.score >= 0.85 ? 'Very clear.' : r.score >= 0.6 ? 'Mostly there. Listen for the marked parts.' : 'Slow down and try half the line first.')), { label: 'Check my pronunciation' }) : null;
    fill(body, h('p.eyebrow', `Line ${i + 1} of ${lines.length}`), h('div.show', sentence(line.ko, { cls: 'large' })), h('p.en', line.en),
      h('div.row.center', h('button.btn', { type: 'button', onclick: say }, icon('play'), 'Play'), h('button.btn', { type: 'button', onclick: async () => { for (let n = 0; n < 3; n++) if (!(await say())) break; } }, 'Loop ×3')), mic?.el, out, recorder(),
      h('div.row.foot-row', h('button.btn', { type: 'button', disabled: i === 0, onclick: () => { i--; show(); } }, 'Back'), h('button.btn.primary', { type: 'button', onclick: () => { if (i < lines.length - 1) { i++; show(); } else { markDone('shadowing'); location.hash = '#/practice/shadowing'; } } }, i < lines.length - 1 ? 'Next line' : 'Finish')));
    say();
  };
  const el = h('div.page', h('a.crumb', { href: '#/practice/shadowing' }, icon('back', 18), 'Shadowing'), h('h1', l.title), h('p.muted', l.dialogue.at), pills([[0.65, 'Slow'], [0.8, 'Learner'], [1.1, 'Natural']], (r) => r === rate, (r) => { rate = r; }), body);
  el.cleanup = () => { mic?.cancel(); stop(); };
  show();
  return el;
}

// ---------------------------------------------------------------- journal

const PROMPTS = [
  [1, 'What do you do every day?', '저는 매일…'], [1, 'What did you eat today?', '오늘…'], [1, 'Describe your room. What’s in it?', '제 방에 … 있어요'], [1, 'What did you do last weekend?', '지난주에…'],
  [2, 'Where do you want to travel, and why?', '저는 … 가고 싶어요'], [2, 'What’s the weather like? How do you feel about it?', '오늘은…'], [2, 'Introduce your family.', '우리 가족은…'], [2, 'What are your plans for next week?', '다음 주에 … 거예요'],
  [3, 'Describe a person you admire.', '제가 좋아하는 사람은…'], [3, 'What have you never tried but want to?', '한 번도 안 … 봤어요'], [3, 'If you had a year off, what would you do?', '시간이 많으면…'], [3, 'What has changed in your life lately?', '요즘…'],
  [4, 'Tell a story about a mistake you made.', '… 적이 있는데'], [4, 'Convince a friend to visit your hometown.', '우리 고향은 … 잖아요'], [4, 'Retell a conversation you had this week.', '친구가 … 다고 했어요'], [4, 'Why did you start Korean, and what keeps you going?', '한국어를 시작한 이유는…'],
];
export function journalView() {
  const stage = Math.max(1, currentStage()), fits = PROMPTS.filter(([s]) => s <= stage);
  let p = fits[(state.journal.length + fits.length - 4) % fits.length];
  const head = h('h2.ask'), start = h('p.muted'), out = h('div');
  const area = h('textarea.field.k', { lang: 'ko', rows: 6, 'aria-label': 'Journal entry', placeholder: '여기에 쓰세요' });
  const helper = hangulInput({ onEnter: add, label: 'Hangul helper' });
  function add() { if (!helper.value) return; area.value = `${area.value}${area.value && !/\s$/.test(area.value) ? ' ' : ''}${helper.value}`; helper.value = ''; helper.focus(); }
  const set = (x) => { p = x; fill(head, ...mixed(p[1])); fill(start, 'You could start with ', ko(p[2])); };
  const list = h('div');
  const draw = () => fill(list, state.journal.length > 0 && h('h2', 'Earlier entries'), ...[...state.journal].reverse().slice(0, 20).map((j) => h('article.entry', h('p.eyebrow', new Date(j.t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), ` · ${j.prompt}`), sentence(j.text, { roman: false }))).filter(Boolean));
  set(p); if (state.journal.length) draw();
  return h('div.page', crumb(), h('h1', 'Journal'), h('p.lead', 'Three sentences about your real life beat thirty invented ones.'),
    h('div.panel', head, start, h('button.text-btn', { type: 'button', onclick: () => set(sample(fits.filter((x) => x !== p), 1)[0] || p) }, 'Another prompt'), area, h('details.fold', h('summary', 'No Korean keyboard? Type here instead'), helper.el, h('button.btn.small', { type: 'button', onclick: add }, 'Add to entry')), recorder(),
      h('div.row', h('button.btn', { type: 'button', onclick: () => fill(out, writingReport(area.value)) }, 'Check'), h('button.btn.primary', { type: 'button', onclick: () => { if (!area.value.trim()) return; state.journal.push({ t: Date.now(), prompt: p[1], text: area.value.trim() }); save(); markDone('journal'); touch(); area.value = ''; fill(out, h('p', 'Saved.')); draw(); } }, 'Save entry')), out), list);
}
