// Conversations: listen to one, or step into it and play your part.
import { h, fill, icon, mixed } from './dom.js';
import { sentence, playButton } from './words.js';
import { speak, stop, listen, canListen, hasVoice } from './lib/speech.js';
import { diffSyllables, romanize } from './lib/hangul.js';
import { showRoman, state } from './store.js';

const firstSpeaker = (lines) => lines[0].who;

export function diffLine(target, given) {
  return h('span.k.diff', { lang: 'ko' }, diffSyllables(target, given).map((d) => h('span', { class: d.ok ? 'hit' : 'miss' }, d.ch)));
}

/** Scored speaking attempt. Calls onResult({text, score}) and keeps the button's state in sync. */
export function micButton(target, onResult, { label = 'Say it' } = {}) {
  let session = null;
  const text = h('span', label);
  const status = h('p.mic-status', { role: 'status' });
  const b = h('button.btn.mic', { type: 'button', onclick: async () => {
    if (session) { session.stop(); return; }
    b.classList.add('live'); text.textContent = 'Listening… tap to finish'; status.textContent = '';
    session = listen(target, (partial) => { fill(status, h('span.k', { lang: 'ko' }, partial)); });
    try { onResult(await session.result); } catch (e) {
      status.textContent = { denied: 'The microphone is blocked. Allow it in your browser’s site settings, or skip speaking.', silence: 'I didn’t hear anything. Try again, a little louder.', unavailable: 'Speech recognition isn’t available right now. Say it aloud and move on.' }[e.message];
    }
    session = null; b.classList.remove('live'); text.textContent = 'Try again';
  } }, icon('mic'), text);
  return { el: h('div.mic-wrap', b, status), cancel: () => session?.stop() };
}
export const speakingOn = () => canListen && state.settings.speaking;

export function bubble(line, { first, open = false, mark = false }) {
  const en = h('p.en', { hidden: !open }, line.en);
  return h('div.bubble-row', { class: line.you ? 'me' : '' },
    h('div.bubble', h('span.who', mixed(line.who)), h('div.bubble-line', sentence(line.ko, { mark }), playButton(line.ko, { size: 18, second: line.who !== first })), en,
      h('button.text-btn.small', { type: 'button', onclick: (e) => { en.hidden = !en.hidden; e.currentTarget.textContent = en.hidden ? 'Translate' : 'Hide'; } }, open ? 'Hide' : 'Translate')));
}

/** Listen-through view with play-all and highlighting. */
export function dialogueView(d, { autoplay = false } = {}) {
  const first = firstSpeaker(d.lines);
  const rows = d.lines.map((l) => bubble(l, { first }));
  let run = 0;
  const btn = h('button.btn.soft', { type: 'button', onclick: () => (run ? halt() : playAll()) });
  const paint = () => fill(btn, icon(run ? 'stop' : 'play'), run ? 'Stop' : 'Play the conversation');
  const halt = () => { run = 0; stop(); rows.forEach((r) => r.classList.remove('live')); paint(); };
  async function playAll() {
    const mine = (run = Date.now()); paint();
    for (let i = 0; i < d.lines.length; i++) {
      rows.forEach((r, j) => r.classList.toggle('live', i === j));
      if (!(await speak(d.lines[i].ko, { second: d.lines[i].who !== first })) || run !== mine) { if (run === mine) halt(); return; }
    }
    halt();
  }
  paint();
  if (autoplay && hasVoice()) setTimeout(playAll, 500);
  return { el: h('div.dialogue', h('p.scene', d.at), hasVoice() && btn, h('div.bubbles', rows)), cleanup: halt };
}

/** Role-play: the other person speaks, you answer from the English prompt. onEnd(averageScore|null) */
export function rolePlay(d, onEnd) {
  const first = firstSpeaker(d.lines);
  const thread = h('div.bubbles'), panel = h('div.role-panel');
  const el = h('div.dialogue', h('p.scene', d.at), thread, panel);
  const scores = [];
  let i = -1, mic = null, alive = true;

  const next = async () => {
    mic?.cancel(); mic = null; i++;
    if (i >= d.lines.length) {
      fill(panel, h('p.muted', scores.length ? `You were understood about ${Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100)}% of the time.` : 'That’s the whole conversation.'));
      onEnd(scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : null);
      return;
    }
    const line = d.lines[i];
    if (!line.you) {
      thread.append(bubble(line, { first }));
      thread.lastChild.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      fill(panel, h('p.muted', 'Listen…'));
      await speak(line.ko, { second: line.who !== first });
      if (!alive) return;
      if (d.lines[i + 1] && !d.lines[i + 1].you) { fill(panel, h('button.btn', { type: 'button', onclick: next }, 'Next')); return; }
      if (alive) next();
      return;
    }
    const answer = h('div.role-answer');
    const reveal = (given) => {
      fill(answer, given ? diffLine(line.ko, given.text) : h('span.k', { lang: 'ko' }, line.ko), showRoman() && h('span.roman', romanize(line.ko)), given && given.score < 0.75 && h('p.muted', 'I heard: ', h('span.k', { lang: 'ko' }, given.text)));
      fill(buttons, playButton(line.ko, { second: line.who !== first }), h('button.btn.primary', { type: 'button', onclick: () => { thread.append(bubble(line, { first })); next(); } }, 'Next line'));
    };
    const buttons = h('div.row', h('button.btn', { type: 'button', onclick: () => reveal() }, 'Show the Korean'));
    if (speakingOn()) mic = micButton(line.ko, (r) => { scores.push(r.score); reveal(r); });
    fill(panel, h('p.your-turn', 'Your turn. Say this in Korean:'), h('p.role-en', line.en), mic?.el || h('p.muted', 'Say it out loud, then check.'), answer, buttons);
    panel.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  panel.append(h('button.btn.primary', { type: 'button', onclick: next }, 'Start'));
  return { el, cleanup: () => { alive = false; mic?.cancel(); stop(); } };
}
