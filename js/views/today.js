import { h, ko, icon, plural } from '../dom.js';
import { playButton } from '../words.js';
import { state, dueCards, nextUp, streak, today, didToday, finishedLessons, partsDone, dayKey, isActiveDay, tricky, wordStats, saveIsBroken } from '../store.js';
import { startOfDay, addDays } from '../lib/fsrs.js';
import { hasVoice } from '../lib/speech.js';
import { STORIES } from '../../content/index.js';

const PART = { words: 'Words', pattern: 'The pattern', talk: 'The conversation' };

/** One extra skill a day, rotating so listening, speaking and output all get their turn. */
export function skillOfTheDay() {
  if (!finishedLessons().length) return null;
  const story = STORIES.find((s) => !state.stories[s.id] && partsDone(s.after) > 0);
  const voice = hasVoice();
  const list = [
    voice && { id: 'dictation', title: 'Train your ear', sub: 'Type what you hear', href: '#/practice/dictation' },
    { id: 'conjugation', title: 'Verb gym', sub: 'Make endings automatic', href: '#/practice/conjugation' },
    voice && { id: 'shadowing', title: 'Shadow a conversation', sub: 'Copy the rhythm, line by line', href: '#/practice/shadowing' },
    { id: 'numbers', title: 'Numbers', sub: 'Prices, clock times and dates', href: '#/practice/numbers' },
    story && { id: 'story', title: `Read “${story.en}”`, sub: story.blurb, href: `#/story/${story.id}` },
    { id: 'roleplay', title: 'Role-play', sub: 'Hold up your side of a conversation', href: '#/practice/roleplay' },
    { id: 'journal', title: 'Write three sentences', sub: 'About your real life', href: '#/practice/journal' },
  ].filter(Boolean);
  return list[Math.floor(startOfDay(Date.now()) / 86400000) % list.length];
}

function hero(next, due) {
  if (due > 60) return h('section.hero', h('p.eyebrow', 'Catch up first'), h('h1', `${due} memories are fading`), h('p.lead', 'Clear some reviews before adding anything new. Twenty-five at a time is plenty.'), h('a.btn.primary.big', { href: '#/review' }, 'Start reviewing'));
  if (!next) return h('section.hero', h('p.eyebrow', 'Course complete'), h('h1.hero-ko.k.display', { lang: 'ko' }, '계속 이야기해요'), h('p.lead', 'You’ve finished every lesson. Keep your reviews going and feed the reader with things you love.'), h('a.btn.primary.big', { href: '#/read' }, 'Read something'));
  if (next.kind === 'hangul') return h('section.hero', h('p.eyebrow', `Hangul · ${next.item.id.slice(1)} of 8`), h('h1.hero-ko.k.display', { lang: 'ko' }, next.item.ko), h('h2', next.item.title), h('p.lead', next.item.can), h('a.btn.primary.big', { href: `#/hangul/${next.item.id}` }, 'Start'));
  const l = next.item, n = partsDone(l.id);
  return h('section.hero', h('p.eyebrow', `Lesson ${l.id} · ${l.title}`), h('h1.hero-ko.k.display', { lang: 'ko' }, l.ko), h('p.lead', l.can, '.'), h('div.row', h('a.btn.primary.big', { href: `#/lesson/${l.id}/${next.part}` }, n ? `Continue: ${PART[next.part].toLowerCase()}` : 'Start lesson'), playButton(l.ko), h('a.text-btn', { href: `#/lesson/${l.id}` }, 'Overview')));
}

function week() {
  const goal = state.settings.goal, cells = [];
  for (let i = 6; i >= 0; i--) {
    const at = addDays(Date.now(), -i), d = state.days[dayKey(at)], min = Math.round((d?.ms || 0) / 60000);
    cells.push(h('div.day', { class: i === 0 ? 'now' : '', title: `${min} min` }, h('div.day-bar', h('div.day-fill', { class: isActiveDay(d) ? 'on' : '', style: `height:${Math.min(100, (min / goal) * 100)}%` })), h('span', new Date(at).toLocaleDateString('en-US', { weekday: 'narrow' }))));
  }
  return h('div.week', { role: 'img', 'aria-label': 'Minutes studied over the last seven days' }, cells);
}

export function todayView() {
  const due = dueCards().length, next = nextUp(), skill = skillOfTheDay(), s = streak(), minutes = Math.round(today().ms / 60000), slips = tricky(), known = wordStats();
  const reviewed = today().rev;
  const step = (done, title, sub, href) => h('li', h('a.step', { href, class: done ? 'done' : '' }, h('span.tick', done && icon('check', 18)), h('span.step-text', h('strong', title), h('span', sub)), icon('next', 20)));
  const steps = [
    (due > 0 || reviewed > 0) && step(due === 0, due ? `Review ${plural(due, 'card')}` : 'Reviews done', due ? 'Right before you’d forget them' : `${reviewed} today`, '#/review'),
    next && due <= 60 && step(didToday('lesson') || didToday('hangul'), next.kind === 'hangul' ? `Hangul: ${next.item.title}` : `Lesson ${next.item.id}: ${PART[next.part].toLowerCase()}`, 'Something new', next.kind === 'hangul' ? `#/hangul/${next.item.id}` : `#/lesson/${next.item.id}/${next.part}`),
    skill && step(didToday(skill.id), skill.title, skill.sub, skill.href),
  ].filter(Boolean);
  return h('div.page.today',
    saveIsBroken() && h('p.alert', 'Your browser isn’t letting this app save. Progress will be lost when you close the tab.'),
    !hasVoice() && h('p.alert', 'No Korean voice found on this device, so audio is off. ', h('a', { href: '#/settings' }, 'How to add one')),
    hero(next, due),
    steps.length > 1 && h('section', h('h2', 'Today’s plan'), h('ol.steps', steps)),
    h('section.split',
      h('div', h('h2', 'This week'), week(), h('p.muted', `${minutes} of ${state.settings.goal} minutes today`, s > 1 && ` · ${s} days in a row`)),
      h('div', h('h2', 'Words you can use'), h('p.figure', String(known.total)), h('p.muted', known.total ? `${known.solid} solid, ${known.learning} still settling` : 'They’ll show up here after your first lesson.'), h('a.text-btn', { href: '#/progress' }, 'See progress'))),
    slips.length > 0 && h('section', h('h2', 'These keep slipping'), h('p.muted', 'More repetition won’t fix them. Give each one a memory hook.'), h('div.chips', slips.slice(0, 8).map((w) => h('a.chip', { href: `#/word/${encodeURIComponent(w.id)}` }, ko(w.ko), ` ${w.en}`)))));
}
