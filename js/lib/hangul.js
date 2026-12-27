// Hangul engine: compose/decompose, pronunciation rules, romanization, typing, diffing.

export const CHO = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
export const JUNG = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
export const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];

const BASE = 0xac00;
const LAST = 0xd7a3;

export const isSyllable = (ch) => {
  const code = ch ? ch.charCodeAt(0) : 0;
  return code >= BASE && code <= LAST;
};
export const hasHangul = (s) => /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(s);

/** '한' → ['ㅎ','ㅏ','ㄴ'] (final is '' when open). Null for anything else. */
export function decompose(ch) {
  if (!isSyllable(ch)) return null;
  const n = ch.charCodeAt(0) - BASE;
  return [CHO[Math.floor(n / 588)], JUNG[Math.floor((n % 588) / 28)], JONG[n % 28]];
}

export function compose(c, v, f = '') {
  const ci = CHO.indexOf(c), vi = JUNG.indexOf(v), fi = JONG.indexOf(f);
  if (ci < 0 || vi < 0 || fi < 0) return '';
  return String.fromCharCode(BASE + (ci * 21 + vi) * 28 + fi);
}

/** Final consonant of the last syllable, '' when it ends in a vowel. */
export function finalOf(word) {
  const d = decompose(word[word.length - 1]);
  return d ? d[2] : '';
}

export function setFinal(word, f) {
  const d = decompose(word[word.length - 1]);
  return d ? word.slice(0, -1) + compose(d[0], d[1], f) : word;
}

/** Pick the right particle: josa('물', '을/를') → '물을'. Handles 으로/로 after ㄹ. */
export function josa(word, pair) {
  const [closed, open] = pair.split('/');
  const f = finalOf(word);
  const useOpen = !f || (closed === '으로' && f === 'ㄹ');
  return word + (useOpen ? open : closed);
}

// ---------------------------------------------------------------- pronunciation

// What a final consonant actually sounds like when nothing links onto it.
const CODA = {
  ㄱ: 'ㄱ', ㄲ: 'ㄱ', ㅋ: 'ㄱ', ㄳ: 'ㄱ', ㄺ: 'ㄱ',
  ㄷ: 'ㄷ', ㅅ: 'ㄷ', ㅆ: 'ㄷ', ㅈ: 'ㄷ', ㅊ: 'ㄷ', ㅌ: 'ㄷ', ㅎ: 'ㄷ',
  ㅂ: 'ㅂ', ㅍ: 'ㅂ', ㅄ: 'ㅂ', ㄿ: 'ㅂ',
  ㄴ: 'ㄴ', ㄵ: 'ㄴ', ㄶ: 'ㄴ', ㅁ: 'ㅁ', ㄻ: 'ㅁ', ㅇ: 'ㅇ',
  ㄹ: 'ㄹ', ㄼ: 'ㄹ', ㄽ: 'ㄹ', ㄾ: 'ㄹ', ㅀ: 'ㄹ',
};
const SPLIT = {
  ㄳ: ['ㄱ', 'ㅅ'], ㄵ: ['ㄴ', 'ㅈ'], ㄺ: ['ㄹ', 'ㄱ'], ㄻ: ['ㄹ', 'ㅁ'], ㄼ: ['ㄹ', 'ㅂ'],
  ㄽ: ['ㄹ', 'ㅅ'], ㄾ: ['ㄹ', 'ㅌ'], ㄿ: ['ㄹ', 'ㅍ'], ㅄ: ['ㅂ', 'ㅅ'], ㄶ: ['ㄴ', 'ㅎ'], ㅀ: ['ㄹ', 'ㅎ'],
};
const TENSE = { ㄱ: 'ㄲ', ㄷ: 'ㄸ', ㅂ: 'ㅃ', ㅅ: 'ㅆ', ㅈ: 'ㅉ' };
const ASPIRATE = { ㄱ: 'ㅋ', ㄷ: 'ㅌ', ㅂ: 'ㅍ', ㅈ: 'ㅊ' };
const NASAL = { ㄱ: 'ㅇ', ㄷ: 'ㄴ', ㅂ: 'ㅁ' };

// Words whose sound can't be derived from spelling alone.
const IRREGULAR = [
  ['여권', '여꿘'], ['지하철역', '지하철력'], ['서울역', '서울력'], ['꽃잎', '꼰닙'], ['깻잎', '깬닙'],
  ['한자', '한짜'], ['몇 월', '며 둴'], ['맛없', '마덦'], ['못 해', '모 태'], ['할 수', '할 쑤'], ['갈 수', '갈 쑤'],
];

function pronounceWord(word, tense) {
  const s = [...word].map((ch) => decompose(ch) || ch);
  for (let i = 0; i < s.length; i++) {
    const cur = s[i];
    if (!Array.isArray(cur)) continue;
    // A consonant before ㅢ flattens it: 희망 → 히망.
    if (cur[1] === 'ㅢ' && cur[0] !== 'ㅇ') cur[1] = 'ㅣ';
    let f = cur[2];
    if (!f) continue;
    const next = Array.isArray(s[i + 1]) ? s[i + 1] : null;
    if (!next) { cur[2] = CODA[f]; continue; }

    // Palatalization: 같이 → 가치, 굳이 → 구지, 닫히다 → 다치다
    if (next[1] === 'ㅣ' || next[1] === 'ㅕ') {
      if (next[0] === 'ㅇ' && (f === 'ㄷ' || f === 'ㅌ' || f === 'ㄾ')) {
        cur[2] = f === 'ㄾ' ? 'ㄹ' : '';
        next[0] = f === 'ㄷ' ? 'ㅈ' : 'ㅊ';
        continue;
      }
      if (next[0] === 'ㅎ' && f === 'ㄷ') { cur[2] = ''; next[0] = 'ㅊ'; continue; }
    }

    // ㅎ-type finals
    if (f === 'ㅎ' || f === 'ㄶ' || f === 'ㅀ') {
      const rest = f === 'ㅎ' ? '' : SPLIT[f][0];
      if (next[0] === 'ㅇ') { cur[2] = ''; if (rest) next[0] = rest; continue; }
      if (ASPIRATE[next[0]]) { cur[2] = rest; next[0] = ASPIRATE[next[0]]; continue; }
      if (next[0] === 'ㅅ') { cur[2] = rest; if (tense) next[0] = 'ㅆ'; continue; }
      if (next[0] === 'ㄴ') { cur[2] = rest || 'ㄴ'; if (rest === 'ㄹ') next[0] = 'ㄹ'; continue; }
      cur[2] = rest || 'ㄷ';
      continue;
    }

    // Linking into a silent ㅇ
    if (next[0] === 'ㅇ') {
      if (f === 'ㅇ') continue;
      if (SPLIT[f]) {
        cur[2] = SPLIT[f][0];
        next[0] = SPLIT[f][1] === 'ㅅ' && tense ? 'ㅆ' : SPLIT[f][1];
      } else { cur[2] = ''; next[0] = f; }
      continue;
    }

    // Final + ㅎ → aspirated: 축하 → 추카, 못해 → 모태
    if (next[0] === 'ㅎ') {
      if (f === 'ㅈ' || f === 'ㄵ') { cur[2] = f === 'ㄵ' ? 'ㄴ' : ''; next[0] = 'ㅊ'; continue; }
      const head = f === 'ㄺ' || f === 'ㄼ' ? 'ㄹ' : '';
      const tail = f === 'ㄺ' ? 'ㄱ' : f === 'ㄼ' ? 'ㅂ' : CODA[f];
      if (ASPIRATE[tail]) { cur[2] = head; next[0] = ASPIRATE[tail]; continue; }
      cur[2] = CODA[f];
      continue;
    }

    // 읽고 → 일꼬 (verbs), but 닭고기 → 닥꼬기 (nouns)
    if (f === 'ㄺ' && next[0] === 'ㄱ' && !['ㄷㅏ', 'ㅎㅡ'].includes(cur[0] + cur[1])) {
      cur[2] = 'ㄹ'; if (tense) next[0] = 'ㄲ'; continue;
    }

    const coda = CODA[f];
    if (tense && TENSE[next[0]] && ('ㄱㄷㅂ'.includes(coda) || 'ㄵㄻㄼㄾ'.includes(f))) next[0] = TENSE[next[0]];

    if (next[0] === 'ㄴ' || next[0] === 'ㅁ') {
      if (coda === 'ㄹ' && next[0] === 'ㄴ') { cur[2] = 'ㄹ'; next[0] = 'ㄹ'; } else cur[2] = NASAL[coda] || coda;
      continue;
    }
    if (next[0] === 'ㄹ') {
      if (coda === 'ㄴ' || coda === 'ㄹ') cur[2] = 'ㄹ';
      else { cur[2] = NASAL[coda] || coda; next[0] = 'ㄴ'; }
      continue;
    }
    cur[2] = coda;
  }
  return s.map((x) => (Array.isArray(x) ? compose(...x) : x)).join('');
}

/** Spelling → how it is really said, in Hangul. 같이 → 가치, 합니다 → 함니다 */
export function pronounce(text, { tense = true } = {}) {
  let t = text;
  for (const [from, to] of IRREGULAR) t = t.split(from).join(tense ? to : to.replace('꿘', '권').replace('짜', '자').replace('쑤', '수'));
  return t.split(/(\s+)/).map((w) => (/\s/.test(w) ? w : pronounceWord(w, tense))).join('');
}

const RR_CHO = { ㄱ: 'g', ㄲ: 'kk', ㄴ: 'n', ㄷ: 'd', ㄸ: 'tt', ㄹ: 'r', ㅁ: 'm', ㅂ: 'b', ㅃ: 'pp', ㅅ: 's', ㅆ: 'ss', ㅇ: '', ㅈ: 'j', ㅉ: 'jj', ㅊ: 'ch', ㅋ: 'k', ㅌ: 't', ㅍ: 'p', ㅎ: 'h' };
const RR_JUNG = { ㅏ: 'a', ㅐ: 'ae', ㅑ: 'ya', ㅒ: 'yae', ㅓ: 'eo', ㅔ: 'e', ㅕ: 'yeo', ㅖ: 'ye', ㅗ: 'o', ㅘ: 'wa', ㅙ: 'wae', ㅚ: 'oe', ㅛ: 'yo', ㅜ: 'u', ㅝ: 'wo', ㅞ: 'we', ㅟ: 'wi', ㅠ: 'yu', ㅡ: 'eu', ㅢ: 'ui', ㅣ: 'i' };
const RR_JONG = { '': '', ㄱ: 'k', ㄴ: 'n', ㄷ: 't', ㄹ: 'l', ㅁ: 'm', ㅂ: 'p', ㅇ: 'ng' };

/** Revised Romanization, following sound changes. */
export function romanize(text) {
  const p = pronounce(text, { tense: false });
  let out = '', prevCoda = '';
  for (const ch of p) {
    const d = decompose(ch);
    if (!d) { out += RR_JUNG[ch] || RR_CHO[ch] || ch; prevCoda = ''; continue; }
    out += (d[0] === 'ㄹ' && prevCoda === 'ㄹ' ? 'l' : RR_CHO[d[0]]) + RR_JUNG[d[1]] + (RR_JONG[d[2]] ?? '');
    prevCoda = d[2];
  }
  return out;
}

// ---------------------------------------------------------------- typing

const V_COMBINE = { ㅗㅏ: 'ㅘ', ㅗㅐ: 'ㅙ', ㅗㅣ: 'ㅚ', ㅜㅓ: 'ㅝ', ㅜㅔ: 'ㅞ', ㅜㅣ: 'ㅟ', ㅡㅣ: 'ㅢ' };
const F_COMBINE = Object.fromEntries(Object.entries(SPLIT).map(([k, [a, b]]) => [a + b, k]));
const isV = (j) => JUNG.includes(j);
const isC = (j) => CHO.includes(j);

/** Turn a run of typed jamo into syllable blocks, the way a Korean keyboard does. */
export function composeKeys(keys) {
  let out = '';
  let c = '', v = '', f = '';
  const flush = () => {
    if (c && v) out += compose(c, v, f);
    else out += c || v;
    c = v = f = '';
  };
  for (const k of keys) {
    if (isV(k)) {
      if (f) {
        // The final belongs to the next syllable after all: 간 + ㅏ → 가나
        const [stay, move] = SPLIT[f] || ['', f];
        f = stay; flush(); c = move; v = k;
      } else if (v) {
        const combo = V_COMBINE[v + k];
        if (combo) v = combo; else { flush(); v = k; }
      } else v = k;
    } else if (isC(k)) {
      if (!c && !v) c = k;
      else if (c && v) {
        if (!f && JONG.includes(k)) f = k;
        else if (f && F_COMBINE[f + k]) f = F_COMBINE[f + k];
        else { flush(); c = k; }
      } else { flush(); c = k; }
    } else { flush(); out += k; }
  }
  flush();
  return out;
}

const V_SPLIT = Object.fromEntries(Object.entries(V_COMBINE).map(([k, v]) => [v, [...k]]));
/** Text → the individual key presses that produce it. */
export function toKeys(text) {
  const out = [];
  for (const ch of text) {
    const d = decompose(ch);
    if (!d) { out.push(...(V_SPLIT[ch] || SPLIT[ch] || [ch])); continue; }
    out.push(d[0], ...(V_SPLIT[d[1]] || [d[1]]), ...(d[2] ? SPLIT[d[2]] || [d[2]] : []));
  }
  return out;
}

/** Physical QWERTY key → jamo on the standard Korean (2-set) layout. */
export const QWERTY = {
  q: 'ㅂ', w: 'ㅈ', e: 'ㄷ', r: 'ㄱ', t: 'ㅅ', y: 'ㅛ', u: 'ㅕ', i: 'ㅑ', o: 'ㅐ', p: 'ㅔ',
  a: 'ㅁ', s: 'ㄴ', d: 'ㅇ', f: 'ㄹ', g: 'ㅎ', h: 'ㅗ', j: 'ㅓ', k: 'ㅏ', l: 'ㅣ',
  z: 'ㅋ', x: 'ㅌ', c: 'ㅊ', v: 'ㅍ', b: 'ㅠ', n: 'ㅜ', m: 'ㅡ',
  Q: 'ㅃ', W: 'ㅉ', E: 'ㄸ', R: 'ㄲ', T: 'ㅆ', O: 'ㅒ', P: 'ㅖ',
};

// ---------------------------------------------------------------- comparing answers

export const normalize = (s) => s.normalize('NFC').replace(/[\s.,!?~…·"'“”‘’()\-]/g, '');

function levenshtein(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

/** 0–1 similarity measured in letters, so one wrong vowel is a near miss, not a whole wrong syllable. */
export function similarity(a, b) {
  const x = toKeys(normalize(a)), y = toKeys(normalize(b));
  const max = Math.max(x.length, y.length);
  return max ? 1 - levenshtein(x, y) / max : 1;
}

/** Marks which characters of `target` were matched by `given` (longest common subsequence). */
export function diffSyllables(target, given) {
  const t = [...target], g = [...normalize(given)];
  const idx = t.map((ch, i) => i).filter((i) => normalize(t[i]));
  const n = idx.length, m = g.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    dp[i][j] = t[idx[i]] === g[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  }
  const hit = new Set();
  for (let i = 0, j = 0; i < n && j < m;) {
    if (t[idx[i]] === g[j]) { hit.add(idx[i]); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return t.map((ch, i) => ({ ch, ok: hit.has(i) || !normalize(ch) }));
}
