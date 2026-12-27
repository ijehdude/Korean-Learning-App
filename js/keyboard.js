// Korean text field that works with no setup: on-screen Hangul keys, plain QWERTY keys, or a real Korean keyboard.
import { h, fill, icon } from './dom.js';
import { QWERTY, composeKeys, toKeys } from './lib/hangul.js';
import { state, set } from './store.js';

const ROWS = ['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ', 'ㅁㄴㅇㄹㅎㅗㅓㅏㅣ', 'ㅋㅌㅊㅍㅠㅜㅡ'];
const SHIFTED = { ㅂ: 'ㅃ', ㅈ: 'ㅉ', ㄷ: 'ㄸ', ㄱ: 'ㄲ', ㅅ: 'ㅆ', ㅐ: 'ㅒ', ㅔ: 'ㅖ' };

export function hangulInput({ onEnter = () => {}, onChange = () => {}, label = 'Type in Korean' } = {}) {
  let keys = [], shift = false;
  const touchOnly = matchMedia('(hover: none)').matches;
  const input = h('input.field.k.hangul-field', { type: 'text', lang: 'ko', 'aria-label': label, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done' });
  const pad = h('div.keys', { role: 'group', 'aria-label': 'Hangul keyboard' });
  const show = () => { input.value = composeKeys(keys); onChange(input.value); };
  const press = (k) => { keys.push(k); show(); if (shift) { shift = false; draw(); } };
  const erase = () => { keys.pop(); show(); };

  input.addEventListener('keydown', (e) => {
    if (e.isComposing) return;
    if (e.key === 'Enter') { e.preventDefault(); onEnter(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const all = input.selectionStart === 0 && input.selectionEnd === input.value.length && input.value.length > 0;
    const atEnd = input.selectionStart === input.value.length;
    if (e.key === 'Backspace' && (all || atEnd) && keys.length) { e.preventDefault(); if (all) keys = []; else keys.pop(); show(); return; }
    const jamo = QWERTY[e.key] || QWERTY[e.key.toLowerCase()];
    if (jamo && e.key.length === 1 && (all || atEnd)) { e.preventDefault(); if (all) keys = []; press(jamo); }
  });
  // A real Korean keyboard, paste or mid-word edit: trust the field, then sync our key list to it.
  input.addEventListener('input', () => { keys = toKeys(input.value); onChange(input.value); });

  const key = (k, cls, label2, fn) => h('button.key', { type: 'button', class: cls, 'aria-label': label2, onpointerdown: (e) => { e.preventDefault(); fn(); }, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(); } } }, k);
  function draw() {
    fill(pad, ...ROWS.map((row, i) => h('div.key-row',
      i === 2 && key('⇧', shift ? 'fn on' : 'fn', 'Shift: tense consonants', () => { shift = !shift; draw(); }),
      [...row].map((k) => { const x = shift ? SHIFTED[k] || k : k; return key(x, 'k', x, () => press(x)); }),
      i === 2 && key('⌫', 'fn', 'Delete', erase))),
    h('div.key-row', key('space', 'space', 'Space', () => press(' '))));
  }
  draw();

  const toggle = h('button.text-btn', { type: 'button', onclick: () => { set('screenKeys', !state.settings.screenKeys); sync(); input.focus(); } });
  function sync() {
    const on = state.settings.screenKeys;
    pad.hidden = !on;
    if (on && touchOnly) input.setAttribute('inputmode', 'none'); else input.removeAttribute('inputmode');
    fill(toggle, icon('keyboard', 18), on ? 'Hide keys' : 'Show Hangul keys');
  }
  sync();

  return {
    el: h('div.hangul-input', input, h('div.keys-bar', !touchOnly && h('span.muted', 'Your regular keyboard types Hangul here: r = ㄱ, k = ㅏ'), toggle), pad),
    get value() { return input.value.trim(); },
    set value(v) { keys = toKeys(v); show(); },
    focus: () => input.focus({ preventScroll: true }),
    lock: () => { input.readOnly = true; pad.hidden = true; toggle.hidden = true; },
  };
}
