// Tiny DOM helper. Text always goes in as text nodes, so learner-pasted content can't inject markup.
import { hasHangul } from './lib/hangul.js';

/** h('button.primary', { onclick }, 'Go') → element. Children may be nodes, strings, arrays or falsy. */
export function h(spec, props, ...kids) {
  const [tag, ...classes] = spec.split('.');
  const el = document.createElement(tag || 'div');
  if (classes.length) el.className = classes.join(' ');
  if (props && (props.nodeType || typeof props !== 'object' || Array.isArray(props))) { kids.unshift(props); props = null; }
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = `${el.className} ${v}`.trim();
    else if (k === 'style') el.style.cssText = v;
    else if (k in el && !['list', 'form', 'type', 'role'].includes(k) && typeof v !== 'string') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  append(el, kids);
  return el;
}

export function append(el, kids) {
  for (const kid of [kids].flat(Infinity)) if (kid || kid === 0) el.append(kid.nodeType ? kid : String(kid));
  return el;
}

/** Replace an element's contents, skipping falsy children (replaceChildren would print "undefined"). */
export const fill = (el, ...kids) => { el.replaceChildren(); return append(el, kids); };

/** Text that mixes English and Korean, with the Korean marked up for fonts and screen readers. */
export const mixed = (text) => text.split(/([가-힣ㄱ-ㅎㅏ-ㅣ]+(?:[ ~…]*[가-힣ㄱ-ㅎㅏ-ㅣ]+)*)/).filter(Boolean).map((t) => (hasHangul(t) ? h('span.k', { lang: 'ko' }, t) : t));
export const ko = (text, cls = '') => h('span', { class: `k ${cls}`.trim(), lang: 'ko' }, text);

const PATHS = {
  play: 'M4 9.5v5h3.5L12 19V5L7.5 9.5H4Zm12-.8a5 5 0 0 1 0 6.6M18.5 6a9 9 0 0 1 0 12',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21',
  close: 'M6 6l12 12M18 6 6 18', back: 'M14.5 5.5 8 12l6.5 6.5', next: 'M9.5 5.5 16 12l-6.5 6.5', check: 'M5 12.5l4.5 4.5L19 7.5',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 20 20', gear: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 5v4M8 15v4',
  today: 'M5 20V6.5A2.5 2.5 0 0 1 7.500 4h9A2.500 2.500 0 0 1 19 6.500V20M3 20h18M12 9v7M9 20v-3', course: 'M5 5h14M5 12h14M5 19h9', practice: 'M4 9v6M7.500 6.500v11M16.500 6.500v11M20 9v6M7.500 12h9',
  read: 'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500M12 6.500C14 5 17 4.500 20 5v13c-3-.5-6 0-8 1.500M12 6.500V19.500', progress: 'M5 20v-6M12 20V5M19 20v-9',
  slow: 'M12 4a8 8 0 1 0 8 8M12 8v4l-3 2', stop: 'M7 7h10v10H7Z', keyboard: 'M3 7h18v10H3ZM7 10.500h.01M11 10.500h.01M15 10.500h.01M8 14h8', plus: 'M12 5v14M5 12h14', undo: 'M9 7 5 11l4 4M5 11h9a5 5 0 0 1 0 10h-2', eye: 'M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6ZM12 9.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z',
};
export function icon(name, size = 22) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' })) svg.setAttribute(k, v);
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', PATHS[name]);
  svg.append(p);
  return svg;
}

export const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
export const sample = (list, n) => shuffle(list).slice(0, n);
export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

let toastTimer;
export function toast(message) {
  let el = document.querySelector('.toast');
  if (!el) { el = h('div.toast', { role: 'status' }); document.body.append(el); }
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
