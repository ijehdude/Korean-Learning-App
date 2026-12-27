import { h, fill, icon } from './dom.js';
import { state, touch } from './store.js';
import { voicesReady, stop } from './lib/speech.js';
import { closeSheet } from './words.js';
import { todayView } from './views/today.js';
import { courseView, lessonView, lessonPartView, packView, packLearnView, testView } from './views/course.js';
import { hangulView } from './views/hangul.js';
import { reviewView } from './views/review.js';
import * as P from './views/practice.js';
import * as R from './views/read.js';
import { progressView, settingsView, welcomeView, applyTheme, applyVoice } from './views/me.js';

// route → [view, tab]. Session routes fill the screen and hide the navigation.
const ROUTES = {
  today: () => [todayView(), 'today'],
  welcome: () => [welcomeView(), null],
  course: () => [courseView(), 'course'],
  lesson: (id, part) => (part ? [lessonPartView(id, part), null] : [lessonView(id), 'course']),
  hangul: (id) => [hangulView(id), null],
  pack: (id, learn) => (learn ? [packLearnView(id), null] : [packView(id), 'course']),
  test: (n) => [testView(n), null],
  review: () => [reviewView(), null],
  practice: (kind, id) => {
    const full = { dictation: P.dictationView, sounds: P.soundsView, particles: P.particlesView }[kind];
    if (full) return [full(), null];
    const page = { conjugation: P.conjugationView, numbers: P.numbersView, roleplay: () => P.roleplayView(id), shadowing: () => P.shadowingView(id), journal: P.journalView }[kind];
    return [(page || P.practiceView)(), 'practice'];
  },
  read: () => [R.readView(), 'read'],
  story: (id) => [R.storyView(id), 'read'],
  text: () => [R.textView(), 'read'],
  phrases: (cat) => [R.phrasesView(cat), 'read'],
  search: () => [R.searchView(), 'search'],
  word: (id) => [R.wordView(id), 'search'],
  grammar: (id, drill) => (drill ? [R.grammarDrillView(id), null] : [R.grammarView(id), 'search']),
  progress: () => [progressView(), 'progress'],
  settings: () => [settingsView(), 'settings'],
};
const TABS = [['today', 'Today'], ['course', 'Course'], ['practice', 'Practice'], ['read', 'Read'], ['progress', 'Progress']];

const main = h('main', { id: 'main', tabindex: '-1' });
const link = ([id, label], name = id) => h('a.nav-link', { href: `#/${id}`, 'data-tab': id }, icon(name), h('span', label));
const nav = h('nav.nav', { 'aria-label': 'Main' }, h('a.brand', { href: '#/today' }, h('span.k.display', { lang: 'ko' }, '말문'), h('span', 'Malmun')), h('div.tabs', TABS.map((t) => link(t))), h('div.tools', link(['search', 'Dictionary']), link(['settings', 'Settings'], 'gear')));

let current = null;
function render() {
  closeSheet(); stop(); current?.cleanup?.();
  const [name = 'today', ...args] = location.hash.replace(/^#\/?/, '').split('?')[0].split('/');
  if (!state.onboarded && name !== 'welcome') { location.replace('#/welcome'); return; }
  let view, tab;
  [view, tab] = (ROUTES[name] || ROUTES.today)(...args);
  if (!view) { view = h('div.page', h('h1', 'That page doesn’t exist'), h('a.btn.primary', { href: '#/today' }, 'Go to today')); tab = 'today'; }
  current = view;
  document.body.classList.toggle('full', tab === null);
  nav.querySelectorAll('.nav-link').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  fill(main, view);
  document.title = name === 'today' ? 'Malmun: learn Korean' : `${view.querySelector('h1')?.textContent || 'Malmun'} · Malmun`;
  window.scrollTo(0, 0);
}

applyTheme(); applyVoice();
fill(document.getElementById('app'), nav, main);
window.addEventListener('hashchange', () => { render(); main.focus({ preventScroll: true }); });
// Coming back to an open tab, maybe the next morning: show what's due now.
document.addEventListener('visibilitychange', () => { if (!document.hidden && current?.classList.contains('today')) render(); });
for (const type of ['pointerdown', 'keydown']) document.addEventListener(type, touch, { passive: true });
await voicesReady;
render();

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
