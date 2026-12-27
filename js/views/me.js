import { h, fill, ko, icon, mixed, plural, toast, shuffle, sample } from '../dom.js';
import { state, set, save, streak, wordStats, forecast, dayKey, isActiveDay, lessonDone, exportData, importData, resetAll, hadOldApp, currentStage, UNITS } from '../store.js';
import { startOfDay, addDays } from '../lib/fsrs.js';
import { LESSONS, STAGES, TAUGHT, HANGUL } from '../../content/index.js';
import { koreanVoices, prefs, speak, hasVoice, canListen } from '../lib/speech.js';
import { runSession } from '../player.js';
import { testItems } from './course.js';

export function progressView() {
  const w = wordStats(), s = streak(), days = Object.entries(state.days), stage = currentStage();
  const hours = days.reduce((n, [, d]) => n + d.ms, 0) / 3600000, recent = days.filter(([k]) => k >= dayKey(addDays(Date.now(), -30)));
  const rev = recent.reduce((n, [, d]) => n + d.rev, 0), ok = recent.reduce((n, [, d]) => n + d.ok, 0);
  const cells = [], end = startOfDay(Date.now()), weeks = 18, offset = new Date(end).getDay();
  for (let i = weeks * 7 - 7 + offset; i >= 0; i--) { const k = dayKey(addDays(end, -i)), d = state.days[k], m = (d?.ms || 0) / 60000; const lvl = !isActiveDay(d) ? 0 : m < state.settings.goal / 2 ? 1 : m < state.settings.goal ? 2 : 3; cells.push(h('i', { class: `l${lvl}`, title: `${k}: ${Math.round(m)} min` })); }
  const fc = forecast(7), max = Math.max(1, ...fc);
  const done = LESSONS.filter((l) => lessonDone(l.id));
  return h('div.page', h('header.page-head', h('h1', 'Progress'), h('p.lead', stage ? `You’re in stage ${stage}, ${STAGES[stage - 1].name.toLowerCase()} (${STAGES[stage - 1].level}).` : 'You’re learning to read Hangul.')),
    h('div.figures', h('div', h('p.figure', String(w.total)), h('p.muted', `of ${TAUGHT.length} course words met`)), h('div', h('p.figure', String(w.solid)), h('p.muted', 'solid for 3 weeks or more')), h('div', h('p.figure', rev ? `${Math.round((ok / rev) * 100)}%` : '–'), h('p.muted', 'remembered, last 30 days')), h('div', h('p.figure', hours < 10 ? hours.toFixed(1) : String(Math.round(hours))), h('p.muted', 'hours of real study'))),
    h('section', h('h2', 'Consistency'), h('div.heat', { role: 'img', 'aria-label': `Study calendar. ${s} days in a row.` }, cells), h('p.muted', s ? `${plural(s, 'day')} in a row. ` : '', 'One missed day a week won’t break it.')),
    h('section', h('h2', 'Coming up for review'), h('div.forecast', fc.map((n, i) => h('div', h('span.n', String(n)), h('div.fc-bar', { style: `height:${Math.max(3, (n / max) * 90)}px` }), h('span', i === 0 ? 'Now' : new Date(addDays(Date.now(), i)).toLocaleDateString('en-US', { weekday: 'short' })))))),
    h('section', h('h2', 'What you can do'), done.length ? h('ul.can', done.slice().reverse().map((l) => h('li', icon('check', 18), h('span', l.can), ko(l.ko)))) : h('p.muted', 'Each finished lesson adds something you can really do in Korean.')),
    h('section', h('h2', 'Where this can take you'), h('p', 'This course reaches lower intermediate (about TOPIK I to early TOPIK II). That’s enough to live your day in Korean and make friends in it. Fluency comes after, from hundreds of hours of listening, reading and talking with people. Use the reader for things you love, keep your reviews alive, and find someone to talk to early.')));
}

// ---------------------------------------------------------------- settings

export function applyTheme() { const t = state.settings.theme; if (t === 'auto') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; }
export function applyVoice() { prefs.rate = state.settings.rate; prefs.voice = state.settings.voice; }

const choice = (key, options, after) => h('select.field', { 'aria-label': key, onchange: (e) => { const v = e.target.value; set(key, /^[\d.]+$/.test(v) ? Number(v) : v === 'true' ? true : v === 'false' ? false : v); after?.(); } }, options.map(([v, label]) => { const o = h('option', { value: String(v) }, label); if (String(state.settings[key]) === String(v)) o.selected = true; return o; }));
const row = (label, control, help) => h('div.setting', h('div', h('strong', label), help && h('p.muted', mixed(help))), control);

export function settingsView() {
  const voices = koreanVoices();
  const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async () => { const f = file.files[0]; if (!f) return; if (!confirm('Replace everything on this device with the backup?')) return; try { importData(await f.text()); applyTheme(); applyVoice(); toast('Backup restored.'); location.hash = '#/today'; } catch { toast('That file isn’t a backup from this app.'); } } });
  return h('div.page', h('h1', 'Settings'),
    h('section', h('h2', 'Learning'), row('Daily goal', choice('goal', [[5, '5 minutes'], [10, '10 minutes'], [15, '15 minutes'], [25, '25 minutes'], [40, '40 minutes'], [60, '1 hour']])),
      row('Romanization', choice('roman', [['auto', 'Until I can read Hangul'], ['on', 'Always'], ['off', 'Never']]), 'Letting go of it early makes your reading and accent better.'),
      row('Review strength', choice('retention', [[0.85, 'Lighter: remember 85%'], [0.9, 'Balanced: remember 90%'], [0.94, 'Heavier: remember 94%']]), 'Higher means noticeably more reviews each day.')),
    h('section', h('h2', 'Sound'), voices.length ? row('Voice', h('div.row', choice('voice', [['', 'Best available'], ...voices.map((v) => [v.name, v.name.replace(/\(.*Korea.*\)/, '')])], applyVoice), playButtonDemo())) : h('div.alert', h('strong', 'No Korean voice on this device. '), h('ul', h('li', 'Mac: System Settings → Accessibility → Spoken Content → System voice → Manage Voices → Korean → Yuna (Enhanced).'), h('li', 'iPhone: Settings → Accessibility → Spoken Content → Voices → Korean.'), h('li', 'Windows: Settings → Time & language → Speech → Add voices → Korean. Edge has good ones built in.'), h('li', 'Android: Settings → search “Text-to-speech” → install Korean.')), 'Then reload this page.'),
      row('Speed', choice('rate', [[0.7, 'Slow'], [0.9, 'Learner'], [1, 'Normal'], [1.15, 'Fast']], applyVoice)),
      row('Listening exercises', choice('audio', [[true, 'On'], [false, 'Off']])),
      row('Speaking exercises', choice('speaking', [[true, 'On'], [false, 'Off']]), canListen ? 'Your browser’s own speech service does the recognizing. In Chrome that sends the audio to Google. Recordings you make to compare yourself never leave this device.' : 'This browser can’t recognize speech. Chrome, Edge and Safari can. You can still record and compare.')),
    h('section', h('h2', 'Look'), row('Theme', choice('theme', [['auto', 'Match my device'], ['light', 'Light'], ['dark', 'Dark']], applyTheme))),
    h('section', h('h2', 'Your data'), h('p', 'There’s no account. Everything lives in this browser, so clearing its data erases your progress. Save a backup now and then, or use one to move to another device.'),
      h('div.row', h('button.btn', { type: 'button', onclick: () => { const a = h('a', { href: URL.createObjectURL(new Blob([exportData()], { type: 'application/json' })), download: `malmun-backup-${dayKey()}.json` }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); } }, 'Save a backup'), h('button.btn', { type: 'button', onclick: () => file.click() }, 'Restore a backup'), file, h('button.text-btn.danger', { type: 'button', onclick: () => { if (confirm('Erase all progress on this device? This can’t be undone.')) { resetAll(); location.hash = '#/welcome'; } } }, 'Erase everything'))));
}
const playButtonDemo = () => h('button.btn.small', { type: 'button', onclick: () => speak('안녕하세요. 만나서 반가워요.') }, icon('play', 18), 'Test');

// ---------------------------------------------------------------- first run

export function welcomeView() {
  const box = h('div.page.welcome'); let session = null;
  box.cleanup = () => session?.cleanup?.();
  const put = (...kids) => { session?.cleanup?.(); session = null; fill(box, ...kids.filter(Boolean)); window.scrollTo(0, 0); };
  const pick = (title, sub, fn) => h('button.choice', { type: 'button', onclick: fn }, h('strong', title), h('span', sub));
  const start = (at) => { state.start = at; goal(); };

  function level() {
    put(h('div.welcome-mark.k.display', { lang: 'ko', 'aria-hidden': 'true' }, '말문'), h('h1', 'Open up in Korean'), h('p.lead', '말문이 트이다', ': “the gate of speech opens”. It’s what Koreans say when someone finally starts to talk.'),
      hadOldApp() && h('p.notice', 'This app has been rebuilt into a full course. Your travel phrases are still here, under Read → Travel phrasebook.'),
      h('h2', 'Where are you now?'), h('div.choices',
        pick('I’m brand new', 'Start with the alphabet. Most people can read within a week.', () => start('hangul')),
        pick('I can read Hangul', 'Skip the alphabet and start with first conversations.', () => start('1')),
        pick('I know some Korean', 'Take a short adaptive test and start where it gets interesting.', place)));
  }
  // Binary search over the 16 units: four questions a round, three right to move up.
  function place(lo = 0, hi = UNITS.length) {
    lo = Number(lo) || 0;
    if (lo >= hi) { result(lo); return; }
    const mid = Math.ceil((lo + hi) / 2), items = sample(testItems(UNITS[mid - 1].lessons, 12).filter((x) => x.type !== 'type' && !x.typed), 4);
    const s = runSession({ title: 'Placement test', items, exitTo: '#/welcome', onDone: ({ right }) => { queueMicrotask(() => (right >= 3 ? place(mid, hi) : place(lo, mid - 1))); return h('p.muted', 'One moment…'); } });
    put(s); session = s;
  }
  function result(units) {
    const next = UNITS[units];
    for (const u of UNITS.slice(0, units)) for (const l of u.lessons) state.lessons[l.id] = { words: Date.now(), pattern: Date.now(), talk: Date.now(), tested: true };
    state.start = next ? next.lessons[0].id : '48'; save();
    put(h('h1', next ? `Start with “${next.name}”` : 'You’ve outgrown the lessons'), h('p.lead', units ? `You’re comfortable with the first ${plural(units, 'unit')}. They’re marked as done, and you can revisit them any time.` : 'The first unit is the right place to begin. It’ll go quickly.'), next && h('div.hero-ko.k.display', { lang: 'ko' }, next.lessons[0].ko), h('button.btn.primary.big', { type: 'button', onclick: goal }, 'Sounds right'));
  }
  function goal() {
    put(h('h1', 'How much time a day?'), h('p.lead', 'Little and daily beats long and rare. You can change this any time.'), h('div.choices', [[10, '10 minutes', 'Keeps the habit alive'], [15, '15 minutes', 'Steady progress'], [25, '25 minutes', 'Noticeably faster'], [40, '40 minutes', 'Serious']].map(([n, t, s]) => pick(t, s, () => { state.settings.goal = n; state.onboarded = true; save(); location.hash = state.start === 'hangul' ? '#/hangul/h1' : '#/today'; }))), !hasVoice() && h('p.notice', 'This device has no Korean voice yet, so you won’t hear audio. Settings explains how to add one.'));
  }
  level();
  return box;
}
