// The exercise player used by lessons, tests, reviews of units and practice drills.
import { h, fill, icon, ko, mixed, shuffle } from './dom.js';
import { sentence, playButton, slowButton, soundLine, exampleFor, sameMeaning } from './words.js';
import { hangulInput } from './keyboard.js';
import { speak, stop, hasVoice, canRecord, record } from './lib/speech.js';
import { normalize, similarity, compose, decompose, romanize } from './lib/hangul.js';
import { analyzer, WORDS } from '../content/index.js';
import { dialogueView, rolePlay, micButton, diffLine, speakingOn } from './dialogue.js';
import { writingReport } from './writing.js';
import { state, touch, showRoman } from './store.js';

export const hearing = () => hasVoice() && state.settings.audio;
const PRAISE = ['맞아요!', '좋아요!', '잘했어요!', '완벽해요!'];

// ---------------------------------------------------------------- answer checking

const plain = (tokens) => tokens.join(' ');
// Time words and loose adverbs that can sit almost anywhere before the verb.
const FLOATING = new Set(['오늘', '내일', '어제', '지금', '매일', '요즘', '보통', '아마', '언젠가', '이따가', '나중에', '혼자', '같이']);
/** Korean word order is flexible: noun phrases may swap places as long as the verb stays last. */
export function sameButReordered(target, given) {
  const t = target.split(' '), g = given;
  if (t.length !== g.length || t.at(-1) !== g.at(-1) || [...t].sort().join() !== [...g].sort().join()) return false;
  const chunks = [];
  let cur = [];
  for (const word of t.slice(0, -1)) {
    const r = analyzer.tokenize(word).find((x) => x.readings)?.readings[0];
    if (!r || ((r.entry.pos === 'v' || r.entry.pos === 'adj') && !r.notes[0]?.startsWith('noun form'))) return false; // more than one clause: don't guess
    cur.push(word);
    const freestanding = r.particle || FLOATING.has(word);
    if (freestanding) { chunks.push(cur.join(' ')); cur = []; }
  }
  const last = [...cur, t.at(-1)].join(' ');
  const s = plain(g);
  if (!s.endsWith(last)) return false;
  let rest = s.slice(0, s.length - last.length).trim();
  for (let guard = 0; rest && guard < 12; guard++) { const c = chunks.find((x) => rest === x || rest.startsWith(`${x} `)); if (!c) return false; rest = rest.slice(c.length).trim(); }
  return !rest;
}

/** Judge a typed word: right, right word in another form, a synonym, or wrong. */
export function judgeWord(word, typed) {
  if (normalize(typed) === normalize(word.ko)) return { ok: true };
  const readings = analyzer.lookup(normalize(typed));
  if (readings.some((r) => r.entry === word)) return { ok: true, note: `Right word. The dictionary form is ${word.ko}.` };
  if (readings.some((r) => r.entry.ko !== word.ko && sameMeaning(r.entry, word))) return { retry: true, note: `${typed} means that too! This card wants a different word, ${word.ko.length} syllable${word.ko.length === 1 ? '' : 's'} long.` };
  return { ok: false, near: similarity(typed, word.ko) >= 0.7 };
}

// ---------------------------------------------------------------- exercise types
// Each returns {el, check?, focus?, cleanup?, auto?}. check() → {ok, note?, reveal?, retry?}. No check = just "Continue".

const prompt = (text) => h('h2.ask', mixed(text));

function optionList(options, api) {
  let picked = null;
  const buttons = options.map((o, i) => h('button.option', { type: 'button', onclick: () => { if (picked) return; picked = o; b(i).classList.add('picked'); api.submit(); } }, h('span.num', { 'aria-hidden': 'true' }, String(i + 1)), o.node));
  const b = (i) => buttons[i];
  return { el: h('div.options', buttons), pick: (i) => buttons[i]?.click(), get picked() { return picked; }, mark: () => options.forEach((o, i) => { buttons[i].disabled = true; if (o.right) b(i).classList.add('right'); else if (o === picked) b(i).classList.add('wrong'); }) };
}

const TYPES = {
  intro({ word, pool }) {
    const ex = exampleFor(word, pool || []);
    return { auto: () => hearing() && speak(word.ko), el: h('div.ex.intro', h('p.eyebrow', 'New word'), h('div.big-word', ko(word.ko, 'display'), playButton(word.ko, { size: 28 })), soundLine(word.ko), h('p.meaning', word.en), word.note && h('p.muted', mixed(word.note)), ex && h('div.example', sentence(ex.ko), h('p.en', ex.en))) };
  },

  choice({ ask, show, listenTo, options }, api) {
    const list = optionList(options, api);
    return { auto: () => listenTo && hearing() && speak(listenTo), pick: list.pick, el: h('div.ex', prompt(ask), show && h('div.show', show), listenTo && hearing() && h('div.row.center', playButton(listenTo, { size: show ? 24 : 40, cls: show ? '' : 'big' }), slowButton(listenTo)), list.el),
      check: () => { list.mark(); const right = options.find((o) => o.right); return { ok: list.picked.right, reveal: right.reveal }; } };
  },

  type({ word, en, answer, ask, helpLimit = 99 }, api) {
    const target = answer || word.ko;
    let hints = 0;
    const input = hangulInput({ onEnter: () => api.submit(), onChange: (v) => api.ready(!!v.trim()) });
    const hint = h('button.text-btn', { type: 'button', onclick: () => {
      const typed = input.value; let n = 0;
      while (n < target.length && typed[n] === target[n]) n++;
      input.value = target.slice(0, n + 1); hints++; input.focus();
      if (hints >= helpLimit || input.value === target) hint.disabled = true;
    } }, 'Show the next syllable');
    return { focus: input.focus, el: h('div.ex', prompt(ask || 'How do you say this in Korean?'), h('p.meaning', en || word.en), word?.pos === 'cnt' && h('p.muted', 'Counter word'), input.el, hint),
      check: () => {
        const r = word && !answer ? judgeWord(word, input.value) : { ok: normalize(input.value) === normalize(target), near: similarity(input.value, target) >= 0.7 };
        if (r.retry) return r;
        input.lock(); hint.hidden = true;
        return { ...r, helped: hints > 0, note: r.note || (hints ? 'With help. You’ll see it again soon.' : ''), reveal: r.ok ? null : h('div', diffLine(target, input.value)), say: target };
      } };
  },

  cloze({ s, typed }, api) {
    const gap = h('span.gap', { role: 'img', 'aria-label': 'blank' }, '\u2003\u2003');
    const line = h('p.cloze.k', { lang: 'ko' }, s.before, gap, s.after);
    const reveal = () => { gap.textContent = s.answer; gap.classList.add('filled'); };
    const back = (r) => ({ ...r, say: s.ko, reveal: r.ok ? null : h('div', h('strong', ko(s.answer))) });
    if (typed) {
      const input = hangulInput({ onEnter: () => api.submit(), onChange: (v) => api.ready(!!v.trim()) });
      return { focus: input.focus, el: h('div.ex', prompt('Fill the gap'), line, h('p.en', s.en), input.el), check: () => { const ok = normalize(input.value) === normalize(s.answer); input.lock(); reveal(); return back({ ok, near: similarity(input.value, s.answer) >= 0.7 }); } };
    }
    const list = optionList(shuffle([s.answer, ...s.wrong]).map((o) => ({ node: ko(o), right: o === s.answer })), api);
    return { pick: list.pick, el: h('div.ex', prompt('Which one fits?'), line, h('p.en', s.en), list.el), check: () => { list.mark(); reveal(); return back({ ok: list.picked.right }); } };
  },

  build({ s, extra = [] }, api) {
    const words = s.ko.split(' ');
    const tiles = shuffle([...words, ...extra]).map((w) => ({ w }));
    const chosen = [];
    const answer = h('div.answer-line', { role: 'group', 'aria-label': 'Your sentence' }), bank = h('div.bank');
    const draw = () => {
      fill(answer, ...chosen.map((t) => h('button.tile.k', { type: 'button', lang: 'ko', onclick: () => { chosen.splice(chosen.indexOf(t), 1); draw(); } }, t.w)));
      fill(bank, ...tiles.map((t) => h('button.tile.k', { type: 'button', lang: 'ko', disabled: chosen.includes(t), onclick: () => { chosen.push(t); if (hearing()) speak(t.w); draw(); } }, t.w)));
      api.ready(chosen.length > 0);
    };
    draw();
    return { el: h('div.ex', prompt('Build the sentence'), h('p.meaning', s.en), answer, bank), pick: (i) => bank.children[i]?.click(),
      check: () => {
        const given = chosen.map((t) => t.w);
        const exact = plain(given) === s.ko, other = !exact && sameButReordered(s.ko, given);
        el(answer).forEach((b) => { b.disabled = true; }); el(bank).forEach((b) => { b.disabled = true; });
        return { ok: exact || other, say: s.ko, note: other ? 'Also correct. The more usual order:' : '', reveal: exact ? null : sentence(s.ko) };
      } };
  },

  dictation({ s }, api) {
    const input = hangulInput({ onEnter: () => api.submit(), onChange: (v) => api.ready(!!v.trim()) });
    return { auto: () => speak(s.ko), focus: input.focus, el: h('div.ex', prompt('Type what you hear'), h('div.row.center', playButton(s.ko, { size: 40, cls: 'big' }), slowButton(s.ko)), input.el),
      check: () => {
        const score = similarity(input.value, s.ko); input.lock();
        const ok = score >= 0.92;
        return { ok, note: score === 1 ? '' : ok ? 'Nearly perfect. Check the marked letters.' : '', reveal: h('div', score < 1 && diffLine(s.ko, input.value), h('div', sentence(s.ko)), h('p.en', s.en)) };
      } };
  },

  speak({ s }, api) {
    const out = h('div.role-answer');
    let best = null;
    const mic = micButton(s.ko, (r) => { if (!best || r.score > best) best = r.score; fill(out, diffLine(s.ko, r.text), h('p.muted', r.score >= 0.8 ? 'Clear. A Korean would understand that.' : 'Some of it got lost. Listen again and match the rhythm.')); api.ready(true); });
    return { auto: () => hearing() && speak(s.ko), cleanup: mic.cancel, skip: ['Can’t speak now', () => api.dropSpeaking()], el: h('div.ex', prompt('Say it out loud'), h('div.show', sentence(s.ko, { cls: 'large' })), h('p.en', s.en), h('div.row.center', playButton(s.ko), slowButton(s.ko)), mic.el, out),
      check: () => ({ ok: best >= 0.7 ? true : null, note: best >= 0.7 ? '' : 'Keep going. Speaking improves with reps, not perfection.' }) };
  },

  match({ words }, api) {
    const left = shuffle(words), right = shuffle(words);
    let sel = null, done = 0, slips = 0;
    const cell = (w, side) => h('button.option.cell', { type: 'button', onclick: (e) => {
      const b = e.currentTarget;
      if (side === 'ko' && hearing()) speak(w.ko);
      if (!sel || sel.side === side) { sel?.b.classList.remove('picked'); sel = { w, side, b }; b.classList.add('picked'); return; }
      const a = sel; sel = null; a.b.classList.remove('picked');
      if (a.w === w) { for (const x of [a.b, b]) { x.classList.add('right'); x.disabled = true; } if (++done === words.length) api.submit(); } else { slips++; for (const x of [a.b, b]) { x.classList.add('shake'); setTimeout(() => x.classList.remove('shake'), 400); } }
    } }, side === 'ko' ? ko(w.ko) : w.en);
    return { el: h('div.ex', prompt('Match the pairs'), h('div.match', h('div', left.map((w) => cell(w, 'ko'))), h('div', right.map((w) => cell(w, 'en'))))), check: () => ({ ok: true, note: slips ? '' : 'Not a single slip.' }) };
  },

  grammar({ g }) { return { el: h('div.ex.wide', h('p.eyebrow', 'The pattern'), grammarCard(g)) }; },

  dialogue({ d }) { const v = dialogueView(d, { autoplay: hearing() }); return { el: h('div.ex.wide', prompt('Listen first. Catch what you can.'), h('p.muted', 'You won’t know every word yet, and that’s the point. Tap any word to look it up.'), v.el), cleanup: v.cleanup }; },

  roleplay({ d }, api) { const v = rolePlay(d, () => api.ready(true)); api.ready(false); return { el: h('div.ex.wide', prompt('Now you play 알렉스'), v.el), cleanup: v.cleanup, check: () => ({ ok: null, silent: true }), skip: ['Skip', () => api.next()] }; },

  say({ say }) {
    const text = h('textarea.field.k', { lang: 'ko', rows: 3, placeholder: 'Optional: write it in Korean', 'aria-label': 'Your answer' });
    const out = h('div');
    const model = h('div.example', { hidden: true }, h('p.eyebrow', 'One way to say it'), sentence(say.ko), playButton(say.ko), h('p.en', say.en));
    return { el: h('div.ex', h('p.eyebrow', 'Your turn'), prompt(say.prompt), h('p.muted', 'Say it out loud about your real life. Nobody’s listening, so be brave.'), recorder(), text,
      h('div.row', h('button.btn', { type: 'button', onclick: () => fill(out, writingReport(text.value)) }, 'Check my writing'), h('button.btn', { type: 'button', onclick: () => { model.hidden = false; } }, 'Show an example')), out, model) };
  },

  letter({ letter: [jamo, sound, hook], final }) {
    const example = final ? hook.match(/[가-힣]/)?.[0] : null;
    return { auto: () => hearing() && speak(example || jamo), el: h('div.ex.intro', h('p.eyebrow', final ? 'At the bottom of a block' : 'New letter'), h('div.big-word', ko(jamo, 'display'), playButton(example || jamo, { size: 28 })), h('p.meaning', sound), h('p', mixed(hook)), example && h('div.example', ko(example, 'display mid'))) };
  },

  assemble({ syllable }, api) {
    const parts = decompose(syllable).filter(Boolean);
    const extras = shuffle([...'ㄱㄴㄷㅁㅅㅈㅏㅓㅗㅜㅣ'].filter((j) => !parts.includes(j))).slice(0, 3);
    const chosen = [], block = h('div.block.k.display', { lang: 'ko' });
    const bank = h('div.bank');
    const draw = () => {
      const [c, v, f = ''] = chosen;
      block.textContent = c && v ? compose(c, v, f) || chosen.join('') : chosen.join('') || '\u00a0';
      fill(bank, ...tiles.map((t) => h('button.tile.k', { type: 'button', disabled: chosen.length >= parts.length, onclick: () => { chosen.push(t); draw(); } }, t)));
      api.ready(chosen.length === parts.length);
    };
    const tiles = shuffle([...parts, ...extras]);
    draw();
    return { auto: () => hearing() && speak(syllable), el: h('div.ex', prompt(hearing() ? 'Build the block you hear' : `Build “${romanize(syllable)}”`), hearing() && h('div.row.center', playButton(syllable, { size: 40, cls: 'big' }), h('span.roman', romanize(syllable))), block, h('p.muted.center', 'Tap in order: consonant, vowel, then any final.'), bank, h('button.text-btn', { type: 'button', onclick: () => { chosen.length = 0; draw(); } }, 'Clear')), pick: (i) => bank.children[i]?.click(),
      check: () => ({ ok: compose(...[...chosen, ''].slice(0, 3)) === syllable, reveal: h('strong', ko(syllable, 'display mid')) }) };
  },

  note({ title, body }) { return { el: h('div.ex.wide', prompt(title), body) }; },
};
const el = (node) => [...node.children];

export function recorder() {
  if (!canRecord) return null;
  let finish = null, url = '';
  const audio = h('audio', { controls: true, hidden: true });
  const msg = h('p.muted.small', { role: 'status' });
  const b = h('button.btn.mic', { type: 'button', onclick: async () => {
    if (finish) { const f = finish; finish = null; URL.revokeObjectURL(url); url = await f(); audio.src = url; audio.hidden = false; b.classList.remove('live'); fill(b, icon('mic'), 'Record again'); return; }
    try { finish = await record(); b.classList.add('live'); fill(b, icon('stop'), 'Stop recording'); msg.textContent = 'Recording stays on this device and disappears when you leave.'; } catch { msg.textContent = 'The microphone is blocked. Allow it in your browser’s site settings.'; }
  } }, icon('mic'), 'Record yourself');
  return h('div.recorder', b, audio, msg);
}

export function grammarCard(g, { full = true } = {}) {
  return h('article.grammar', h('h2.k', mixed(g.name)), h('p.gist', mixed(g.gist)), g.body.map((p) => h('p', mixed(p))),
    full && h('ul.examples', g.ex.map((e) => h('li', h('div', sentence(e.ko), playButton(e.ko, { size: 18 })), h('p.en', e.en)))),
    h('p.watch', h('strong', 'Watch out. '), mixed(g.watch)));
}

// ---------------------------------------------------------------- the session shell

/**
 * Runs a queue of exercises. Missed ones come back later in the same session.
 * onDone({misses: Map(ref → count), right, total}) ; exitTo = hash to return to.
 */
export function runSession({ title, items, onDone, exitTo = '#/today' }) {
  let queue = [...items], total = items.length, passed = 0, ex = null, item = null, phase = 'ask', graded = 0, right = 0, noSpeaking = false;
  const misses = new Map();
  const bar = h('div.bar-fill'), stage = h('div.stage'), feedback = h('div.feedback', { role: 'status' });
  const main = h('button.btn.primary.wide', { type: 'button', onclick: () => press() });
  const side = h('button.text-btn', { type: 'button' });
  const foot = h('footer.session-foot', feedback, h('div.row.foot-row', side, main));
  const root = h('section.session', { 'aria-label': title }, h('h1.sr', title), h('header.session-head', h('a.icon-btn', { href: exitTo, 'aria-label': 'Leave' }, icon('close')), h('div.bar', { role: 'progressbar', 'aria-label': 'Progress' }, bar)), stage, foot);

  const api = {
    ready: (on) => { if (phase !== 'ask') return; main.disabled = !on; if (on) { main.hidden = false; foot.classList.remove('empty'); } },
    submit: () => { if (phase === 'ask') judge(); },
    next: () => advance(),
    dropSpeaking: () => { noSpeaking = true; const n = queue.length; queue = queue.filter((q) => q.type !== 'speak'); total -= n - queue.length; advance(); },
  };
  const label = (t) => { main.textContent = t; };

  function advance() {
    touch(); stop(); ex?.cleanup?.();
    if (item) passed++;
    bar.style.width = `${Math.min(100, (passed / Math.max(total, 1)) * 100)}%`;
    item = queue.shift();
    foot.className = 'session-foot'; fill(feedback); side.hidden = true;
    if (!item) { finish(); return; }
    phase = 'ask'; main.disabled = false;
    ex = TYPES[item.type](item, api);
    fill(stage, ex.el);
    stage.scrollTop = 0; window.scrollTo(0, 0);
    if (ex.check) { label(item.type === 'roleplay' ? 'Continue' : 'Check'); main.disabled = true; } else { phase = 'read'; label('Continue'); }
    main.hidden = ['match', 'roleplay', 'speak'].includes(item.type) || (!!ex.pick && item.type !== 'build' && item.type !== 'assemble');
    // In tests, "I don't know" counts as a miss and moves straight on: guessing would only skew the result.
    const skip = ex.skip || (item.unsure && ['I don’t know', () => { if (phase === 'ask') { graded++; advance(); } }]);
    if (skip) { side.hidden = false; side.textContent = skip[0]; side.onclick = skip[1]; }
    foot.classList.toggle('empty', main.hidden && side.hidden);
    ex.auto && setTimeout(ex.auto, 250);
    if (ex.focus && !matchMedia('(hover: none)').matches) ex.focus(); else if (phase === 'read') main.focus({ preventScroll: true });
  }

  function judge() {
    const r = ex.check();
    if (r.retry) { fill(feedback, h('p', ...mixed(r.note))); return; }
    if (r.silent) { advance(); return; }
    phase = 'read'; side.hidden = true; main.hidden = false; main.disabled = false; label('Continue');
    const good = r.ok !== false;
    if (r.ok !== null) {
      graded++;
      if (r.ok && !r.helped) right++;
      if (!r.ok || r.helped) {
        const ref = item.ref; if (ref) misses.set(ref, (misses.get(ref) || 0) + 1);
        const tries = (item.tries || 0) + 1;
        if (!r.ok && tries <= 2) { queue.splice(Math.min(queue.length, 3), 0, { ...item, tries }); total++; }
      }
    }
    foot.className = `session-foot ${good ? 'good' : 'bad'}`;
    const headline = r.ok === null ? 'Good practice.' : r.ok ? ko(PRAISE[Math.floor(Math.random() * PRAISE.length)]) : r.near ? 'So close.' : queue.some((q) => q.ref && q.ref === item.ref && q.tries) ? 'Not this time. You’ll get another try.' : 'Not quite.';
    fill(feedback, h('strong.verdict', headline), r.note && h('p', ...mixed(r.note)), r.reveal && h('div.reveal', !r.ok && r.ok !== null && h('span.eyebrow', 'Answer'), r.reveal));
    if (r.say && hearing()) speak(r.say);
    main.focus({ preventScroll: true });
  }

  const press = () => (phase === 'ask' ? judge() : advance());
  const onKey = (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || document.querySelector('dialog[open]')) return;
    const typing = /INPUT|TEXTAREA/.test(e.target.tagName);
    if (e.key === 'Enter' && !typing && e.target !== main && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A' && !main.disabled && !main.hidden) { e.preventDefault(); press(); }
    if (/^[1-9]$/.test(e.key) && !typing && phase === 'ask') ex?.pick?.(Number(e.key) - 1);
  };
  document.addEventListener('keydown', onKey);
  root.cleanup = () => { document.removeEventListener('keydown', onKey); ex?.cleanup?.(); stop(); };

  function finish() {
    root.cleanup(); bar.style.width = '100%';
    fill(root, onDone({ misses, right, total: graded }));
    root.classList.add('finished');
    window.scrollTo(0, 0);
  }
  advance();
  return root;
}

// ---------------------------------------------------------------- building exercises

const sameLength = (w) => (a, b) => Math.abs(a.ko.length - w.ko.length) - Math.abs(b.ko.length - w.ko.length);
/** Three plausible wrong answers: same part of speech, never a synonym. */
export function distractors(w, pool, n = 3) {
  const okay = (x) => x !== w && x.ko !== w.ko && x.en !== w.en && !sameMeaning(x, w) && x.pos !== 'name' && x.id;
  const near = shuffle(pool.filter((x) => okay(x) && x.pos === w.pos));
  const more = shuffle([...WORDS.values()].filter((x) => okay(x) && x.pos === w.pos && (x.lesson || x.pack) && !near.includes(x))).sort(sameLength(w));
  const any = shuffle(pool.filter((x) => okay(x) && x.pos !== w.pos));
  const out = [];
  for (const x of [...near, ...more, ...any]) { if (out.length === n) break; if (!out.some((o) => o.en === x.en || o.ko === x.ko)) out.push(x); }
  return out;
}
export const make = {
  koToEn: (w, pool, heard = false) => ({ type: 'choice', ref: w.id, ask: heard ? 'What did you hear?' : 'What does this mean?', listenTo: w.ko, show: heard ? null : h('div', ko(w.ko, 'display'), showRoman() && h('div.roman', romanize(w.ko))), options: shuffle([w, ...distractors(w, pool)]).map((x) => ({ node: x.en, right: x === w, reveal: x === w && h('span', ko(w.ko), ' · ', w.en) })) }),
  enToKo: (w, pool) => ({ type: 'choice', ref: w.id, ask: 'Which one is it?', show: h('p.meaning', w.en), options: shuffle([w, ...distractors(w, pool)]).map((x) => ({ node: h('span', ko(x.ko), showRoman() && h('span.roman', ` ${romanize(x.ko)}`)), right: x === w, reveal: x === w && h('span', ko(w.ko), ' · ', w.en) })) }),
  type: (w) => ({ type: 'type', ref: w.id, word: w }),
  build: (s, lesson) => ({ type: 'build', ref: s.id, s, extra: s.ko.split(' ').length < 5 && lesson ? shuffle(lesson.sentences.filter((x) => x !== s).flatMap((x) => x.ko.split(' ')).filter((t) => !s.ko.includes(t.replace(/[.?!,]/g, '')) && !/[.?!]$/.test(t))).slice(0, 2) : [] }),
  cloze: (s, typed = false) => ({ type: 'cloze', ref: s.id, s, typed }),
  dictation: (s) => ({ type: 'dictation', ref: s.id, s }),
  speak: (s) => ({ type: 'speak', s }),
};
export { speakingOn };
