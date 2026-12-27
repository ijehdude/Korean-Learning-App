// Korean verb/adjective conjugation, including the irregular classes.
import { decompose, compose, finalOf, setFinal } from './hangul.js';

const IRREGULAR_D = ['듣다', '걷다', '묻다', '싣다', '깨닫다'];
const IRREGULAR_S = ['낫다', '짓다', '붓다', '잇다', '긋다', '젓다'];
const IRREGULAR_H = ['그렇다', '이렇다', '저렇다', '어떻다', '빨갛다', '파랗다', '노랗다', '하얗다', '까맣다'];
const REGULAR_B = ['입다', '잡다', '좁다', '씹다', '뽑다', '접다', '업다', '집다', '꼽다', '붙잡다', '갈아입다'];
const REGULAR_REU = ['따르다', '들르다', '치르다'];

// Honorific verbs whose polite present is -세요, not -셔요.
const HONORIFIC = ['계시다', '주무시다', '드시다'];

const tail = (word, list) => list.some((w) => word === w || (w.length > 1 && word.endsWith(w) && word.length > w.length));

/** Which conjugation family a dictionary form belongs to. */
export function classOf(dict) {
  const stem = dict.slice(0, -1);
  const last = decompose(stem[stem.length - 1]);
  if (!last) return 'regular';
  if (dict === '이다' || dict === '아니다') return 'copula';
  if (dict.endsWith('하다')) return 'ha';
  if (IRREGULAR_D.includes(dict)) return 'ㄷ';
  if (tail(dict, IRREGULAR_S)) return 'ㅅ';
  if (tail(dict, IRREGULAR_H)) return 'ㅎ';
  if (last[2] === 'ㅂ' && !tail(dict, REGULAR_B)) return 'ㅂ';
  if (last[2] === 'ㄹ') return 'ㄹ';
  if (stem.endsWith('르') && !tail(dict, REGULAR_REU)) return '르';
  if (last[1] === 'ㅡ' && !last[2]) return '으';
  return 'regular';
}

export const CLASS_NOTE = {
  ha: '하다 verbs: 하 + 아/어 becomes 해.',
  ㄷ: 'ㄷ irregular: ㄷ turns into ㄹ before a vowel (듣다 → 들어요).',
  ㅂ: 'ㅂ irregular: ㅂ turns into 우 before a vowel (덥다 → 더워요).',
  ㅅ: 'ㅅ irregular: ㅅ drops out before a vowel (낫다 → 나아요).',
  ㅎ: 'ㅎ irregular: ㅎ drops out and the vowel shifts (그렇다 → 그래요).',
  ㄹ: 'ㄹ stems: ㄹ drops before ㄴ, ㅂ and ㅅ (살다 → 사세요), and never takes 으.',
  르: '르 irregular: 르 becomes ㄹ + 라/러 (모르다 → 몰라요).',
  으: '으 stems: ㅡ drops before 아/어 (쓰다 → 써요).',
  regular: 'Regular: the stem never changes.',
  copula: 'The “to be” verb.',
};

const isBright = (v) => v === 'ㅏ' || v === 'ㅗ' || v === 'ㅑ';

/** The 아/어 form: 가다 → 가, 먹다 → 먹어, 돕다 → 도와, 모르다 → 몰라 */
export function infinitive(dict) {
  const stem = dict.slice(0, -1);
  const cls = classOf(dict);
  const head = stem.slice(0, -1);
  const [c, v, f] = decompose(stem[stem.length - 1]);
  if (dict === '이다') return '이어';
  if (dict === '아니다') return '아니어';
  if (cls === 'ha') return head + '해';
  if (cls === 'ㄷ') return setFinal(stem, 'ㄹ') + (isBright(v) ? '아' : '어');
  if (cls === 'ㅅ') return setFinal(stem, '') + (isBright(v) ? '아' : '어');
  if (cls === 'ㅎ') return head + compose(c, v === 'ㅑ' ? 'ㅒ' : v === 'ㅕ' ? 'ㅖ' : 'ㅐ');
  if (cls === 'ㅂ') return setFinal(stem, '') + (dict === '돕다' || dict === '곱다' ? '와' : '워');
  if (cls === '르') {
    const prev = decompose(head[head.length - 1]);
    return setFinal(head, 'ㄹ') + (isBright(prev[1]) ? '라' : '러');
  }
  if (cls === '으') {
    const prev = head ? decompose(head[head.length - 1]) : null;
    return head + compose(c, prev && isBright(prev[1]) ? 'ㅏ' : 'ㅓ');
  }
  if (f) return stem + (isBright(v) ? '아' : '어');
  switch (v) {
    case 'ㅏ': case 'ㅑ': case 'ㅓ': case 'ㅕ': case 'ㅐ': case 'ㅔ': case 'ㅖ': case 'ㅒ': return stem;
    case 'ㅗ': return head + compose(c, 'ㅘ');
    case 'ㅜ': return dict === '푸다' ? '퍼' : head + compose(c, 'ㅝ');
    case 'ㅣ': return stem.length === 1 && !['치다', '지다', '찌다'].includes(dict) ? stem + '어' : head + compose(c, 'ㅕ');
    case 'ㅚ': return head + compose(c, 'ㅙ');
    default: return stem + '어';
  }
}

// Ending kinds: c = attaches straight to the stem; eu = takes 으 after a consonant;
// a = attaches to the 아/어 form; b = ㅂ니다/습니다 family; n = plain-style ㄴ다/는다.
// `j` is a consonant that slides under the stem's last vowel.

/** Attach a {k, t, j} ending to a stem of a given class. */
export function attach(dict, { k, t = '', j = '' }) {
  const stem = dict.slice(0, -1);
  const cls = classOf(dict);
  const f = finalOf(stem);
  const dropL = cls === 'ㄹ' ? setFinal(stem, '') : stem;

  if (k === 'a') {
    const inf = infinitive(dict);
    return j ? setFinal(inf, j) + t : inf + t;
  }
  if (k === 'c') return (/^[ㄴㅂㅅ나-닣느-늫네-넿니-닣]/.test(t) && cls === 'ㄹ' ? dropL : stem) + t;
  if (k === 'b' || k === 'n') {
    const base = cls === 'ㄹ' ? dropL : stem;
    const open = !finalOf(base);
    if (k === 'b') return open ? setFinal(base, 'ㅂ') + t : base + '습' + t;
    return open ? setFinal(base, 'ㄴ') + t : base + '는' + t;
  }
  // k === 'eu'
  if (cls === 'ㄹ') {
    if (j) return setFinal(stem, j) + t;
    return (/^[ㄴㅅ시-싷세-셓셔-셯니-닣]/.test(t) ? dropL : stem) + t;
  }
  let base = stem, open = !f;
  if (cls === 'ㄷ') base = setFinal(stem, 'ㄹ');
  else if (cls === 'ㅅ') base = setFinal(stem, '');
  else if (cls === 'ㅎ') { base = setFinal(stem, ''); open = true; }
  else if (cls === 'ㅂ') { base = setFinal(stem, '') + '우'; open = true; }
  if (open) return j ? setFinal(base, j) + t : base + t;
  return base + (j ? compose('ㅇ', 'ㅡ', j) : '으') + t;
}

/** Forms shown in the dictionary and drilled in the conjugation gym. */
export const FORMS = {
  polite: { label: 'Polite present', pattern: '-아요/어요', e: { k: 'a', t: '요' }, stage: 1 },
  past: { label: 'Past', pattern: '-았어요/었어요', e: { k: 'a', j: 'ㅆ', t: '어요' }, stage: 1 },
  future: { label: 'Future / probably', pattern: '-(으)ㄹ 거예요', e: { k: 'eu', j: 'ㄹ', t: ' 거예요' }, stage: 2 },
  formal: { label: 'Formal present', pattern: '-ㅂ니다/습니다', e: { k: 'b', t: '니다' }, stage: 2 },
  request: { label: 'Polite request', pattern: '-(으)세요', e: { k: 'eu', t: '세요' }, stage: 2, v: true },
  want: { label: 'Want to', pattern: '-고 싶어요', e: { k: 'c', t: '고 싶어요' }, stage: 2, v: true },
  can: { label: 'Can', pattern: '-(으)ㄹ 수 있어요', e: { k: 'eu', j: 'ㄹ', t: ' 수 있어요' }, stage: 2, v: true },
  because: { label: 'So / because', pattern: '-아서/어서', e: { k: 'a', t: '서' }, stage: 2 },
  but: { label: 'But', pattern: '-지만', e: { k: 'c', t: '지만' }, stage: 2 },
  if: { label: 'If / when', pattern: '-(으)면', e: { k: 'eu', t: '면' }, stage: 3 },
  must: { label: 'Have to', pattern: '-아야/어야 해요', e: { k: 'a', t: '야 해요' }, stage: 3, v: true },
  since: { label: 'Since (reason)', pattern: '-(으)니까', e: { k: 'eu', t: '니까' }, stage: 3 },
  modifier: { label: 'Before a noun', pattern: '-는 / -(으)ㄴ', stage: 3 },
  background: { label: 'Background “…and/but”', pattern: '-는데 / -(으)ㄴ데', stage: 4 },
  plain: { label: 'Plain (diary, news)', pattern: '-ㄴ다/는다 / -다', stage: 4 },
  casual: { label: 'Casual', pattern: '-아/어', e: { k: 'a' }, stage: 3 },
};

const takesNeun = (dict, pos) => pos === 'v' || /(있다|없다)$/.test(dict);

export function conjugate(dict, form, pos = 'v') {
  if (form === 'modifier') return attach(dict, takesNeun(dict, pos) ? { k: 'c', t: '는' } : { k: 'eu', j: 'ㄴ' });
  if (form === 'background') return attach(dict, takesNeun(dict, pos) ? { k: 'c', t: '는데' } : { k: 'eu', j: 'ㄴ', t: '데' });
  if (form === 'polite' && HONORIFIC.includes(dict)) return dict.slice(0, -2) + '세요';
  if (form === 'plain') return pos === 'v' && !/(있다|없다)$/.test(dict) ? attach(dict, { k: 'n', t: '다' }) : dict;
  return attach(dict, FORMS[form].e);
}

// ---------------------------------------------------------------- full paradigm, used by the analyzer

// Endings that attach to a bare stem. [ending, what it adds]
const STEM_ENDINGS = [
  [{ k: 'c', t: '다' }, 'dictionary / plain form'], [{ k: 'c', t: '고' }, 'and; -ing'], [{ k: 'c', t: '지만' }, 'but'],
  [{ k: 'c', t: '지' }, '(before 않다/마세요) not; right?'], [{ k: 'c', t: '지요' }, 'right? / you know'], [{ k: 'c', t: '죠' }, 'right? / you know'],
  [{ k: 'c', t: '네요' }, 'oh! (noticing)'], [{ k: 'c', t: '네' }, 'oh! (noticing, casual)'], [{ k: 'c', t: '거든요' }, 'you see, because…'], [{ k: 'c', t: '잖아요' }, 'as you know'],
  [{ k: 'c', t: '거든' }, 'you see, because… (casual)'], [{ k: 'c', t: '잖아' }, 'as you know (casual)'],
  [{ k: 'c', t: '더라고요' }, 'I found that…'], [{ k: 'c', t: '더라고' }, 'I found that… (casual)'], [{ k: 'c', t: '더니' }, 'and then (I noticed)'], [{ k: 'c', t: '나요' }, 'soft question'], [{ k: 'c', t: '군요' }, 'I see! (realizing)'],
  [{ k: 'c', t: '니' }, 'casual question'], [{ k: 'c', t: '냐고' }, 'asked whether'], [{ k: 'eu', j: 'ㄹ', t: '지' }, 'whether (unsure)'],
  [{ k: 'eu', t: '면' }, 'if / when'], [{ k: 'eu', t: '니까' }, 'since, because'], [{ k: 'eu', j: 'ㄹ' }, 'future / potential modifier'],
  [{ k: 'eu', j: 'ㄹ', t: '까요' }, 'shall we? / I wonder'], [{ k: 'eu', j: 'ㄹ', t: '까' }, 'shall we? (casual)'], [{ k: 'eu', j: 'ㄴ', t: '가요' }, 'soft question'],
];
const VERB_ENDINGS = [
  [{ k: 'c', t: '는' }, 'modifier: that is …ing'], [{ k: 'c', t: '는데' }, 'background: and / but / so'], [{ k: 'c', t: '는데요' }, 'background, trailing off'],
  [{ k: 'c', t: '는지' }, 'whether / how (embedded question)'], [{ k: 'c', t: '기' }, 'turns the verb into a noun'], [{ k: 'c', t: '자' }, 'let’s (casual)'],
  [{ k: 'c', t: '자고' }, 'suggested that we'], [{ k: 'c', t: '다가' }, 'while, midway'], [{ k: 'c', t: '느라고' }, 'because I was busy …ing'], [{ k: 'c', t: '느라' }, 'because I was busy …ing'],
  [{ k: 'c', t: '게' }, 'so that; -ly'], [{ k: 'c', t: '도록' }, 'so that'], [{ k: 'c', t: '는구나' }, 'I see! (casual)'], [{ k: 'c', t: '는군요' }, 'I see!'],
  [{ k: 'eu', j: 'ㄴ' }, 'modifier: that … (past)'], [{ k: 'eu', t: '러' }, 'in order to (go/come)'], [{ k: 'eu', t: '려고' }, 'intending to'], [{ k: 'eu', t: '려면' }, 'if you intend to'],
  [{ k: 'eu', t: '면서' }, 'while'], [{ k: 'eu', t: '라고' }, 'told to'], [{ k: 'eu', t: '세요' }, 'please do / honorific'], [{ k: 'eu', t: '십시오' }, 'please do (formal)'],
  [{ k: 'eu', j: 'ㄹ', t: '게요' }, 'I’ll … (promise)'], [{ k: 'eu', j: 'ㄹ', t: '게' }, 'I’ll … (casual)'], [{ k: 'eu', j: 'ㄹ', t: '래요' }, 'want to? / I’d like to'], [{ k: 'eu', j: 'ㄹ', t: '래' }, 'want to? (casual)'],
  [{ k: 'eu', j: 'ㄹ', t: '수록' }, 'the more …'], [{ k: 'eu', j: 'ㅂ', t: '시다' }, 'let’s'], [{ k: 'n', t: '다' }, 'plain style'], [{ k: 'n', t: '다고' }, 'says that'], [{ k: 'n', t: '대요' }, 'I hear that'], [{ k: 'n', t: '다는' }, 'that … (reported content)'], [{ k: 'c', t: '재요' }, 'suggests that we'], [{ k: 'eu', t: '래요' }, 'tells (me) to'],
  [{ k: 'a', t: '라' }, 'do it! (command)'],
];
const ADJ_ENDINGS = [
  [{ k: 'eu', j: 'ㄴ' }, 'modifier: that is …'], [{ k: 'eu', j: 'ㄴ', t: '데' }, 'background: and / but / so'], [{ k: 'eu', j: 'ㄴ', t: '데요' }, 'background, trailing off'],
  [{ k: 'eu', j: 'ㄴ', t: '지' }, 'whether / how (embedded question)'], [{ k: 'c', t: '게' }, '-ly; in a … way'], [{ k: 'c', t: '기' }, 'turns it into a noun'],
  [{ k: 'c', t: '다고' }, 'says that'], [{ k: 'c', t: '대요' }, 'I hear that'], [{ k: 'c', t: '다는' }, 'that … (reported content)'], [{ k: 'c', t: '구나' }, 'I see! (casual)'], [{ k: 'eu', t: '세요' }, 'honorific'], [{ k: 'eu', j: 'ㄹ', t: '수록' }, 'the more …'],
];
const INF_ENDINGS = [
  ['', '-아/어 form; casual speech'], ['요', 'polite'], ['서', 'so / and then'], ['야', '(+ 해요/돼요) have to'], ['야겠어요', 'I should, I’d better'], ['야겠다', 'I should, I’d better'], ['도', 'even if; (+ 돼요) may'],
];
// Endings that follow a closed, already-inflected stem such as 갔- or 가겠-.
const TENSED_ENDINGS = [
  ['어요', ''], ['어', 'casual'], ['습니다', 'formal'], ['습니까', 'formal question'], ['다', 'plain style'], ['고', 'and'], ['지만', 'but'], ['는데', 'background: and / but / so'],
  ['는데요', 'background, trailing off'], ['으면', 'if'], ['으니까', 'since, because'], ['지요', 'right?'], ['죠', 'right?'], ['지', 'right? (casual)'], ['네요', 'oh! (noticing)'],
  ['거든요', 'you see, because…'], ['잖아요', 'as you know'], ['거든', 'you see, because…'], ['잖아', 'as you know'], ['다고', 'says that'], ['대요', 'I hear that'], ['을', 'modifier: must have / when'],
  ['는지', 'whether'], ['다가', 'and then (reversed)'], ['나요', 'soft question'], ['더라고요', 'I found that…'], ['더라고', 'I found that…'], ['더니', 'and then, as a result'], ['다는', 'that … (reported content)'], ['기', 'turns it into a noun'], ['네', 'oh! (noticing, casual)'], ['던', 'modifier: that used to / had'], ['을까요', 'I wonder'], ['어야', 'should have'],
];

/** Every surface form of a verb/adjective, as [form, [meaning parts]]. */
export function paradigm(dict, pos) {
  const out = [];
  const isNeun = takesNeun(dict, pos);
  const add = (form, ...notes) => out.push([form, notes.filter(Boolean)]);
  if (dict === '이다') return out;
  for (const [e, note] of [...STEM_ENDINGS, ...(isNeun ? VERB_ENDINGS : []), ...(!isNeun || pos !== 'v' ? ADJ_ENDINGS : [])]) add(attach(dict, e), note);
  if (isNeun && pos === 'v') add(attach(dict, { k: 'c', t: '던' }), 'modifier: that used to'); else add(attach(dict, { k: 'c', t: '던' }), 'modifier: that was');
  if (/(있다|없다)$/.test(dict)) { add(attach(dict, { k: 'c', t: '다고' }), 'says that'); add(attach(dict, { k: 'c', t: '다는' }), 'that … (reported content)'); add(attach(dict, { k: 'c', t: '대요' }), 'I hear that'); }
  add(attach(dict, { k: 'b', t: '니다' }), 'formal');
  add(attach(dict, { k: 'b', t: '니까' }), 'formal question');
  if (dict === '아니다') { add('아니에요', 'polite'); add('아니야', 'casual'); add('아니라', 'not A but…'); }
  const inf = infinitive(dict);
  for (const [t, note] of INF_ENDINGS) add(inf + t, note);
  if (HONORIFIC.includes(dict)) add(dict.slice(0, -2) + '세요', 'honorific', 'polite');
  if (dict.endsWith('하다')) add(dict.slice(0, -2) + '하여', '-아/어 form (written)');
  const past = setFinal(inf, 'ㅆ');
  // Uncontracted pasts, common in writing: 주었다, 보았다, 되었다
  const [, lastV, lastF] = decompose(dict[dict.length - 2]);
  if (!lastF && 'ㅗㅜㅚㅣ'.includes(lastV)) {
    const long = dict.slice(0, -1) + (lastV === 'ㅗ' ? '았' : '었');
    if (long !== past) for (const [t, note] of TENSED_ENDINGS) add(long + t, 'past', note);
  }
  for (const [t, note] of [['다', 'casual'], ['어요', ''], ['네요', '']]) add(past + '겠' + t, 'must have (empathy, guess)', note);
  const gess = attach(dict, { k: 'c', t: '겠' });
  for (const [t, note] of TENSED_ENDINGS) { add(past + t, 'past', note); add(gess + t, 'would / will', note); }
  // Honorific -(으)시-
  const hon = attach(dict, { k: 'eu', t: '시' });
  const honPast = attach(dict, { k: 'eu', t: '셨' });
  for (const [t, note] of [['어야', 'have to'], ['ㄴ대요', 'I hear that'], ['겠습니까', 'would you? (formal)'], ['겠습니다', 'will (formal)']]) {
    if (t === 'ㄴ대요') add(setFinal(hon, 'ㄴ') + '대요', 'honorific', note);
    else add(t === '어야' ? hon.slice(0, -1) + '셔야' : hon + t, 'honorific', note);
  }
  for (const [t, note] of [['고', 'and'], ['면', 'if'], ['지만', 'but'], ['는', 'modifier'], ['네요', 'oh!'], ['죠', 'right?'], ['는데', 'background'], ['니까', 'since'], ['겠어요', 'would'], ['어', 'casual']]) add(hon + t, 'honorific', note);
  add(setFinal(hon, 'ㅂ') + '니다', 'honorific', 'formal'); add(setFinal(hon, 'ㅂ') + '니까', 'honorific', 'formal question');
  add(setFinal(hon, 'ㄹ'), 'honorific', 'future modifier'); add(setFinal(hon, 'ㄴ'), 'honorific', 'modifier'); add(attach(dict, { k: 'eu', t: '셔서' }), 'honorific', 'so / because');
  for (const [t, note] of TENSED_ENDINGS) add(honPast + t, 'honorific', 'past', note);
  return out;
}
