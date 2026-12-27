// Breaks any Korean sentence into words it can explain: dictionary form + particles/endings.
import { finalOf, isSyllable, josa } from './hangul.js';
import { paradigm } from './conjugate.js';

const c = 'closed', o = 'open';
// [particle, what it does, which kind of syllable it must follow]
const PARTICLES = [
  ['은', 'topic: “as for …”', c], ['는', 'topic: “as for …”', o], ['이', 'subject marker', c], ['가', 'subject marker', o],
  ['을', 'object marker', c], ['를', 'object marker', o], ['에', 'to / at / in (place or time)'], ['에서', 'at, in (where it happens); from'],
  ['에게', 'to (a person)'], ['한테', 'to (a person, spoken)'], ['께', 'to (respectful)'], ['께서', 'subject marker (respectful)'], ['께서는', 'topic (respectful)'],
  ['에게서', 'from (a person)'], ['한테서', 'from (a person, spoken)'], ['도', 'also, too; even'], ['만', 'only'], ['까지', 'until; as far as'], ['부터', 'from, starting'],
  ['하고', 'and; with'], ['와', 'and; with', o], ['과', 'and; with', c], ['랑', 'and; with (casual)', o], ['이랑', 'and; with (casual)', c],
  ['의', '’s, of'], ['로', 'by, with; toward', 'ro'], ['으로', 'by, with; toward', 'euro'], ['보다', 'than'], ['처럼', 'like'], ['같이', 'like'], ['마다', 'every'], ['밖에', 'nothing but'],
  ['나', 'or; as many as', o], ['이나', 'or; as many as', c], ['요', 'polite'], ['이요', 'polite', c], ['대로', 'as, according to'], ['만큼', 'as much as'], ['야', 'hey, …! / casual “is”'], ['아', 'hey, …!', c],
  ['들', 'plural'], ['씩', 'each, at a time'], ['쯤', 'about'], ['정도', 'about'], ['째', '-th; for (duration)'], ['라도', 'at least, even', o], ['이라도', 'at least, even', c], ['조차', 'even'], ['짜리', 'worth'],
  ['에는', 'in/at + topic'], ['에도', 'in/at + also'], ['에만', 'in/at + only'], ['에서는', 'at/in + topic'], ['에서도', 'at/in + also'], ['까지는', 'until + topic'], ['부터는', 'from + topic'], ['한테는', 'to + topic'], ['에게는', 'to + topic'],
  ['하고는', 'with + topic'], ['만은', 'only + topic'], ['까지도', 'even'], ['에서만', 'only at'], ['로는', 'by/with + topic', 'ro'], ['으로는', 'by/with + topic', 'euro'], ['로도', 'by/with + also', 'ro'], ['보다는', 'rather than'], ['들이', 'plural + subject'], ['들은', 'plural + topic'], ['들을', 'plural + object'], ['들과', 'plural + with'], ['들도', 'plural + also'], ['들의', 'plural + of'], ['들에게', 'plural + to'],
  // 이다 — “to be”
  ['이에요', 'is / am / are', c], ['예요', 'is / am / are', o], ['에요', 'is / am / are'], ['입니다', 'is / am / are (formal)'], ['입니까', 'is it? (formal)'], ['이야', 'is (casual)', c], ['이다', 'is (plain)'], ['다', 'is (plain)', o],
  ['이었어요', 'was / were', c], ['였어요', 'was / were', o], ['이었습니다', 'was / were (formal)', c], ['였습니다', 'was / were (formal)', o], ['이었다', 'was (plain)', c], ['였다', 'was (plain)', o], ['였는데', 'was, and/but…', o], ['이었는데', 'was, and/but…', c],
  ['이고', 'is, and', c], ['고', 'is, and', o], ['이지만', 'is, but', c], ['지만', 'is, but', o], ['인데', 'is, and/but…'], ['인데요', 'is, and/but…'], ['이라서', 'because it is', c], ['라서', 'because it is', o], ['이라고', 'is called; says it is', c], ['라고', 'is called; says it is', o], ['인', 'that is'], ['일', 'that will be'],
  ['이면', 'if it is', c], ['면', 'if it is', o], ['이니까', 'since it is', c], ['니까', 'since it is', o], ['이죠', 'is, right?', c], ['죠', 'is, right?', o], ['이네요', 'oh, it’s …', c], ['네요', 'oh, it’s …', o], ['이잖아요', 'is, as you know', c], ['잖아요', 'is, as you know', o], ['이거든요', 'is, you see', c], ['거든요', 'is, you see', o], ['인가요', 'is it?'], ['일까요', 'I wonder if it’s'], ['이세요', 'is (honorific)', c], ['세요', 'is (honorific)', o], ['이래요', 'I hear it’s', c], ['래요', 'I hear it’s', o], ['인지', 'whether it is'], ['이라는', 'called', c], ['라는', 'called', o], ['이시다', 'is (honorific)'],
  ['이라면', 'if it were', c], ['라면', 'if it were', o], ['이냐고', '(asked) whether it is', c], ['냐고', '(asked) whether it is', o], ['이거든', 'is, you see', c], ['거든', 'is, you see', o], ['이잖아', 'is, as you know', c], ['잖아', 'is, as you know', o], ['이었지만', 'was, but', c], ['였지만', 'was, but', o], ['이네', 'oh, it’s …', c], ['네', 'oh, it’s …', o], ['이지', 'is, right?', c], ['지', 'is, right?', o],
];
const PARTICLE_MAP = new Map(PARTICLES.map(([p, note, after]) => [p, { note, after }]));
const PAIRS = { 은: '은/는', 는: '은/는', 이: '이/가', 가: '이/가', 을: '을/를', 를: '을/를', 과: '과/와', 와: '과/와', 으로: '으로/로', 로: '으로/로', 이에요: '이에요/예요', 예요: '이에요/예요', 이랑: '이랑/랑', 랑: '이랑/랑' };

function fits(word, after) {
  if (!after) return true;
  const f = finalOf(word);
  if (after === 'ro') return !f || f === 'ㄹ';
  if (after === 'euro') return !!f && f !== 'ㄹ';
  return after === 'closed' ? !!f : !f;
}

// Particles that may follow another particle: 저는요, 친구들이에요, 학교에서만
const STACKABLE = new Set(['요', '은', '는', '도', '만', '이에요', '예요', '이야', '야', '입니다', '이', '가', '을', '를']);
const NUMERAL = { 일: 1, 이: 2, 삼: 3, 사: 4, 오: 5, 육: 6, 칠: 7, 팔: 8, 구: 9 };
const UNIT = { 십: 10, 백: 100, 천: 1000 };

/** 이천삼백 → 2300. Null when the word isn't a Sino-Korean number. */
export function parseSino(word) {
  if (!/^[일이삼사오육칠팔구십백천만]+$/.test(word)) return null;
  let total = 0, chunk = 0, digit = 0;
  for (const ch of word) {
    if (NUMERAL[ch]) { if (digit) return null; digit = NUMERAL[ch]; } else if (UNIT[ch]) { chunk += (digit || 1) * UNIT[ch]; digit = 0; } else { total += (chunk + digit || 1) * 10000; chunk = digit = 0; }
  }
  return total + chunk + digit;
}

/** Read `rest` as one or more particles after `head`. Returns their meanings, or null. */
function particles(head, rest, depth = 0) {
  const whole = PARTICLE_MAP.get(rest);
  if (whole && fits(head, whole.after)) return [whole.note];
  if (depth > 1) return null;
  for (let i = rest.length - 1; i > 0; i--) {
    const first = PARTICLE_MAP.get(rest.slice(0, i));
    if (!first || !fits(head, first.after)) continue;
    const tail = rest.slice(i);
    if (rest.slice(0, i) !== '들' && !STACKABLE.has(tail)) continue;
    const more = particles(head + rest.slice(0, i), tail, depth + 1);
    if (more) return [first.note, ...more];
  }
  return null;
}

const VERBAL = new Set(['v', 'adj']);
const AUX = new Set(['보다', '주다', '버리다', '놓다', '두다', '있다', '지다', '가다', '오다', '드리다', '내다']);
const LIGHT = ['하다', '되다', '시키다'];
// Very common words that should win when a form is ambiguous: 해 is “do” far more often than “sun”.
const COMMON = new Set(['주다:v', '하다:v', '나:pron', '물:n', '부르다:v', '오다:v', '가다:v', '있다:adj', '보다:v']);

export class Analyzer {
  /** entries: [{ko, en, pos, …}] */
  constructor(entries) {
    this.direct = new Map();
    this.forms = null;
    this.entries = entries;
    for (const e of entries) {
      if (!this.direct.has(e.ko)) this.direct.set(e.ko, []);
      this.direct.get(e.ko).push(e);
    }
  }

  build() {
    this.forms = new Map();
    for (const e of this.entries) {
      if (!VERBAL.has(e.pos) || e.ko.includes(' ')) continue;
      for (const [form, notes] of paradigm(e.ko, e.pos)) {
        const list = this.forms.get(form) || [];
        if (!list.some((x) => x.entry === e)) list.push({ entry: e, notes });
        this.forms.set(form, list);
      }
    }
  }

  /** All readings of one word (no spaces, no punctuation), best first. */
  lookup(word) {
    if (!this.forms) this.build();
    const out = [];
    const push = (r) => { if (!out.some((x) => x.entry === r.entry)) out.push(r); };
    for (const e of this.direct.get(word) || []) if (!VERBAL.has(e.pos)) push({ entry: e, stem: word, notes: [] });
    for (const f of this.forms.get(word) || []) push({ entry: f.entry, stem: word, notes: f.notes });
    const value = word.length > 1 ? parseSino(word) : null;
    if (value) push({ entry: { ko: word, en: value.toLocaleString('en-US'), pos: 'num' }, stem: word, notes: [] });
    const asNoun = (w) => (this.direct.get(`${w}하다`) || []).find((e) => VERBAL.has(e.pos));
    if (!this.direct.has(word) && asNoun(word)) push({ entry: asNoun(word), stem: word, notes: ['noun form'] });
    // noun + particle(s), longest noun first
    for (let i = word.length - 1; i > 0; i--) {
      const head = word.slice(0, i), rest = word.slice(i);
      const notes = particles(head, rest);
      if (!notes) continue;
      const nouns = (this.direct.get(head) || []).filter((e) => !VERBAL.has(e.pos));
      for (const e of nouns) push({ entry: e, stem: head, particle: rest, notes });
      if (!nouns.length && asNoun(head)) push({ entry: asNoun(head), stem: head, particle: rest, notes: ['noun form', ...notes] });
      // particles also follow -기 nouns and connective verb forms: 먹기는, 가서도, 봐요
      for (const f of this.forms.get(head) || []) if (/(기|서|고|는지|지)$/.test(head) && head.length > 1 && !['다', '고', '지만', '네요', '면'].includes(rest)) push({ entry: f.entry, stem: head, particle: rest, notes: [...f.notes, ...notes] });
    }
    if (out.length > 1) out.sort((a, b) => COMMON.has(`${b.entry.ko}:${b.entry.pos}`) - COMMON.has(`${a.entry.ko}:${a.entry.pos}`));
    if (out.length) return out;
    // verb + helper verb written together: 해주세요 = 해 + 주세요; noun + 하다: 운동했어요
    for (let i = word.length - 1; i > 0; i--) {
      const head = word.slice(0, i), rest = word.slice(i);
      const right = (this.forms.get(rest) || []).find((x) => AUX.has(x.entry.ko));
      const left = (this.forms.get(head) || []).find((x) => x.notes[0]?.startsWith('-아/어 form'));
      if (left && right) return [{ entry: left.entry, stem: word, notes: [`+ ${right.entry.ko}`, ...right.notes] }];
      const light = (this.forms.get(rest) || []).find((x) => LIGHT.includes(x.entry.ko));
      const noun = (this.direct.get(head) || []).find((e) => e.pos === 'n');
      if (light && noun) return [{ entry: noun, stem: head, notes: [`+ ${light.entry.ko}`, ...light.notes] }];
    }
    // compound nouns: 한국음식
    for (let i = word.length - 1; i > 1; i--) {
      const a = (this.direct.get(word.slice(0, i)) || []).find((e) => e.pos === 'n');
      const b = a && this.lookupNoun(word.slice(i));
      if (a && b) return [{ entry: a, stem: word.slice(0, i), notes: [`+ ${b.entry.ko} (${b.entry.en})`, ...b.notes] }];
    }
    return [];
  }

  lookupNoun(word) {
    for (let i = word.length; i > 1; i--) {
      const e = (this.direct.get(word.slice(0, i)) || []).find((x) => x.pos === 'n');
      const p = i === word.length ? { note: '' } : PARTICLE_MAP.get(word.slice(i));
      if (e && p && fits(word.slice(0, i), p.after)) return { entry: e, notes: p.note ? [p.note] : [] };
    }
    return null;
  }

  /** Wrong particle shape after a known noun, e.g. 저은 → should be 저는. */
  particleIssue(word) {
    for (let i = word.length - 1; i > 0; i--) {
      const head = word.slice(0, i), rest = word.slice(i);
      const p = PARTICLE_MAP.get(rest);
      if (!p || !PAIRS[rest] || fits(head, p.after)) continue;
      if ((this.direct.get(head) || []).some((e) => ['n', 'pron', 'name'].includes(e.pos))) {
        return { word, fix: josa(head, PAIRS[rest]), noun: head, particle: rest, closed: !!finalOf(head) };
      }
    }
    return null;
  }

  /** Split text into tokens; Korean words carry their readings. */
  tokenize(text) {
    const out = [];
    for (const piece of text.match(/[가-힣]+|[^가-힣]+/g) || []) {
      if (isSyllable(piece[0])) out.push({ text: piece, readings: [...this.lookup(piece)] });
      else out.push({ text: piece });
    }
    // Neighbours settle a few very frequent ambiguities.
    const words = out.filter((t) => t.readings);
    words.forEach((t, i) => {
      const next = words[i + 1]?.readings[0]?.entry;
      const prefer = (test) => { const k = t.readings.findIndex((r) => test(r.entry)); if (k > 0) t.readings.unshift(...t.readings.splice(k, 1)); };
      if (!next) return;
      if (t.text === '안' && VERBAL.has(next.pos)) prefer((e) => e.pos === 'adv');
      if (t.text === '저' && ['n', 'name'].includes(next.pos)) prefer((e) => e.pos === 'det');
      if (['한', '두', '세', '네'].includes(t.text) && words[i + 1].readings.some((r) => r.entry.pos === 'cnt')) prefer((e) => e.pos === 'num');
    });
    return out;
  }
}
