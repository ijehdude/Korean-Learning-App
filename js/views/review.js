import { h, fill, ko, icon, mixed, plural } from '../dom.js';
import { state, reviewBatch, subjectOf, grade, undoPoint, dueCards, forecast, touch, showRoman } from '../store.js';
import { preview, newCard, AGAIN, HARD, GOOD, EASY } from '../lib/fsrs.js';
import { sentence, playButton, slowButton, soundLine, exampleFor } from '../words.js';
import { hangulInput } from '../keyboard.js';
import { speak, stop } from '../lib/speech.js';
import { normalize, similarity } from '../lib/hangul.js';
import { diffLine } from '../dialogue.js';
import { hearing, judgeWord } from '../player.js';
import { SENTENCES } from '../../content/index.js';
import { finishScreen } from './course.js';

const span = (d) => (d === 0 ? 'again soon' : d < 30 ? `${d} d` : d < 365 ? `${Math.round(d / 30)} mo` : '1 yr');

export function reviewView() {
  let queue = reviewBatch(25);
  if (!queue.length) {
    const soon = forecast(7).slice(1), tomorrow = soon[0];
    return h('div.page', finishScreen({ title: Object.keys(state.cards).length ? 'Nothing to review' : 'No reviews yet', sub: Object.keys(state.cards).length ? `Your memory’s holding. ${tomorrow ? `${plural(tomorrow, 'card')} due tomorrow.` : 'Nothing is due tomorrow either.'}` : 'Finish your first lesson and its words will come back here just before you’d forget them.', next: ['#/today', 'Today'], back: ['#/practice', 'Practice instead'] }));
  }
  const total = queue.length, retry = new Set();
  let finished = 0, right = 0, key = null, last = null;
  const bar = h('div.bar-fill'), stage = h('div.stage'), foot = h('footer.session-foot');
  const undo = h('button.icon-btn', { type: 'button', 'aria-label': 'Undo last answer', disabled: true, onclick: () => { if (!last) return; last.restore(); queue = [last.id, ...last.queue]; finished = last.finished; right = last.right; if (last.wasRetry) retry.add(last.id); else retry.delete(last.id); last = null; show(); } }, icon('undo'));
  const root = h('section.session.review', { 'aria-label': 'Review' }, h('h1.sr', 'Review'), h('header.session-head', h('a.icon-btn', { href: '#/today', 'aria-label': 'Leave' }, icon('close')), h('div.bar', bar), undo), stage, foot);

  function answer(rating) {
    const id = queue[0];
    last = { id, restore: undoPoint(id), queue: queue.slice(1), finished, right, wasRetry: retry.has(id) };
    touch(); stop();
    grade(id, rating);
    queue = queue.slice(1);
    if (rating === AGAIN) { retry.add(id); queue.splice(Math.min(queue.length, 6), 0, id); } else { finished++; if (!retry.has(id)) right++; }
    show();
  }
  function grades(id, { suggested = GOOD, only } = {}) {
    const days = preview(state.cards[id] || newCard(), Date.now(), { retention: state.settings.retention });
    const names = ['Forgot', 'Hard', 'Good', 'Easy'];
    const list = only || [AGAIN, HARD, GOOD, EASY];
    fill(foot, h('div.grades', { class: `n${list.length}` }, list.map((g) => h('button.grade', { type: 'button', class: `g${g} ${g === suggested ? 'main' : ''}`, onclick: () => answer(g) }, h('strong', names[g - 1]), h('span', span(days[g - 1]))))));
    foot.querySelector('.main')?.focus({ preventScroll: true });
    key = (e) => { const g = Number(e.key); if (list.includes(g)) answer(g); };
  }

  function show() {
    undo.disabled = !last;
    bar.style.width = `${(finished / total) * 100}%`;
    if (!queue.length) { done(); return; }
    const id = queue[0], s = subjectOf(id);
    foot.className = 'session-foot'; window.scrollTo(0, 0);
    if (s.type === 'recognise') recognise(id, s.word); else produce(id, s);
  }

  function recognise(id, w) {
    const back = h('div.card-back', { hidden: true }), ex = exampleFor(w, [...SENTENCES.values()]), note = state.notes[w.id];
    fill(stage, h('div.ex.card', h('p.eyebrow', 'What does it mean?'), h('div.big-word', ko(w.ko, 'display'), playButton(w.ko, { size: 28 })), showRoman() && h('span.roman', soundLine(w.ko)), back));
    if (hearing()) speak(w.ko);
    const flip = () => {
      back.hidden = false;
      fill(back, h('p.meaning', w.en), !showRoman() && soundLine(w.ko), (note || w.note) && h('p.muted', mixed(note || w.note)), ex && h('div.example', sentence(ex.ko), playButton(ex.ko, { size: 18 }), h('p.en', ex.en)));
      grades(id);
    };
    const b = h('button.btn.primary.wide', { type: 'button', onclick: flip }, 'Show answer');
    fill(foot, b); b.focus({ preventScroll: true });
    key = (e) => { if (e.key === ' ' && e.target !== b) { e.preventDefault(); flip(); } };
  }

  function produce(id, subj) {
    key = null;
    const s = subj.sentence, w = subj.word;
    const gap = s && h('span.gap', '\u2003\u2003'), target = s ? s.answer : w.ko, msg = h('div.feedback', { role: 'status' });
    let used = false;
    const input = hangulInput({ onEnter: () => check(), onChange: (v) => { go.disabled = !v.trim(); } });
    const reveal = h('button.text-btn', { type: 'button', onclick: () => check(true) }, 'I don’t know');
    const go = h('button.btn.primary.wide', { type: 'button', disabled: true, onclick: () => check() }, 'Check');
    const hint = h('button.text-btn', { type: 'button', onclick: () => { used = true; input.value = target[0]; input.focus(); hint.hidden = true; } }, 'First syllable');
    fill(stage, h('div.ex.card', h('p.eyebrow', s ? 'Fill the gap' : 'Say it in Korean'), s ? h('div', h('p.cloze.k', { lang: 'ko' }, s.before, gap, s.after), h('p.en', s.en)) : h('p.meaning', w.en), input.el, hint, msg));
    fill(foot, h('div.row.foot-row', reveal, go));
    if (!matchMedia('(hover: none)').matches) input.focus();
    function check(gaveUp = false) {
      const typed = input.value;
      if (!gaveUp && !typed) return;
      const r = gaveUp ? { ok: false } : w ? judgeWord(w, typed) : { ok: normalize(typed) === normalize(target), near: similarity(typed, target) >= 0.7 };
      if (r.retry) { fill(msg, h('p', ...mixed(r.note))); return; }
      input.lock(); hint.hidden = true;
      if (gap) { gap.textContent = target; gap.classList.add('filled'); }
      if (hearing()) speak(s ? s.ko : w.ko);
      foot.classList.add(r.ok ? 'good' : 'bad');
      fill(msg, h('strong.verdict', r.ok ? ko('맞아요!') : r.near ? 'So close.' : 'Here it is:'), r.note && h('p', ...mixed(r.note)), !r.ok && h('div.reveal', gaveUp ? ko(target) : diffLine(target, typed)), h('div.row', playButton(s ? s.ko : w.ko), slowButton(s ? s.ko : w.ko)), w && state.notes[w.id] && h('p.muted', mixed(state.notes[w.id])));
      if (r.ok) grades(id, { suggested: used ? HARD : GOOD, only: [HARD, GOOD, EASY] }); else grades(id, { suggested: AGAIN, only: r.near && !gaveUp ? [AGAIN, HARD] : [AGAIN] });
    }
  }

  function done() {
    root.cleanup();
    const left = dueCards().length;
    fill(root, finishScreen({ title: 'Reviews done', sub: left ? `${plural(left, 'card')} still waiting. Another round, or leave them for later.` : 'Everything due today is fresh again.', stats: [[`${Math.round((right / total) * 100)}%`, 'remembered first time'], [String(total), 'reviewed']], next: left ? ['#/review?more', 'Another round'] : ['#/today', 'Back to today'], back: left ? ['#/today', 'Later'] : ['#/practice', 'Practice more'] }));
  }
  const onKey = (e) => { if (!/INPUT|TEXTAREA/.test(e.target.tagName) && !document.querySelector('dialog[open]') && !e.metaKey && !e.ctrlKey) key?.(e); };
  document.addEventListener('keydown', onKey);
  root.cleanup = () => { document.removeEventListener('keydown', onKey); stop(); };
  show();
  return root;
}
