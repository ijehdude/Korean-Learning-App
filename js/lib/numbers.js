// Korean's two number systems, plus the prices, times and dates that use them.
const SINO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
const NATIVE_1 = ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'];
const NATIVE_10 = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];

/** 12345 → 만 이천삼백사십오 */
export function sino(n) {
  if (n === 0) return '영';
  const chunk = (x) => {
    let s = '';
    for (const [unit, name] of [[1000, '천'], [100, '백'], [10, '십']]) {
      const d = Math.floor(x / unit) % 10;
      if (d) s += (d > 1 ? SINO[d] : '') + name;
    }
    return s + SINO[x % 10];
  };
  const man = Math.floor(n / 10000), rest = n % 10000;
  const parts = [];
  if (man) parts.push((man === 1 ? '' : chunk(man)) + '만');
  if (rest) parts.push(chunk(rest));
  return parts.join(' ');
}

/** 1–99. With counter=true, uses the short forms: 한, 두, 세, 네, 스무 */
export function native(n, counter = false) {
  const tens = NATIVE_10[Math.floor(n / 10)], ones = n % 10;
  if (counter) {
    if (n === 20) return '스무';
    const short = { 1: '한', 2: '두', 3: '세', 4: '네' }[ones];
    if (short) return tens + short;
  }
  return tens + NATIVE_1[ones];
}

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rand = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

export const COUNTERS = [
  ['개', 'things', 'items'], ['명', 'people', 'people'], ['잔', 'cups/glasses', 'cups'], ['병', 'bottles', 'bottles'], ['권', 'books', 'books'], ['마리', 'animals', 'animals'], ['장', 'flat things: tickets, paper', 'tickets'], ['살', 'years old', 'years old'], ['시간', 'hours', 'hours'], ['번', 'times', 'times'],
];

/** Drill generators: each returns {show, ko, hint} — `show` in digits, `ko` spelled out. */
export const NUMBER_DRILLS = {
  price: { name: 'Prices', note: 'Sino-Korean + 원. Big numbers group by 만 (10,000), not by thousand.', make: () => { const n = pick([rand(1, 9) * 1000, rand(10, 99) * 100, rand(11, 99) * 1000, rand(10, 49) * 10000 + rand(0, 9) * 1000, rand(1, 9) * 500]); return { show: `₩${n.toLocaleString('en-US')}`, ko: `${sino(n)} 원` }; } },
  time: { name: 'Clock times', note: 'Hours use native numbers, minutes use Sino-Korean. One clock, two systems.', make: () => { const h = rand(1, 12), m = pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, rand(1, 59)]); return { show: `${h}:${String(m).padStart(2, '0')}`, ko: `${native(h, true)} 시${m ? ` ${m === 30 ? '반' : `${sino(m)} 분`}` : ''}`, alt: m === 30 ? `${native(h, true)} 시 삼십 분` : '' }; } },
  date: { name: 'Dates', note: 'Sino-Korean + 월/일. June and October are irregular: 유월, 시월.', make: () => { const mo = rand(1, 12), d = rand(1, 28); const mk = { 6: '유', 10: '시' }[mo] || sino(mo); return { show: `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][mo - 1]} ${d}`, ko: `${mk}월 ${sino(d)}일` }; } },
  count: { name: 'Counting things', note: 'Native numbers + a counter. 하나, 둘, 셋, 넷, 스물 shorten to 한, 두, 세, 네, 스무.', make: () => { const [unit, , plural] = pick(COUNTERS); const n = unit === '살' ? rand(18, 45) : rand(1, 12); return { show: `${n} ${plural}`, ko: `${native(n, true)} ${unit}` }; } },
  phone: { name: 'Phone numbers', note: 'Digit by digit in Sino-Korean. Zero is 공, not 영.', make: () => { const d = () => rand(0, 9); const a = [d(), d(), d(), d()], b = [d(), d(), d(), d()]; const say = (x) => x.map((n) => (n ? SINO[n] : '공')).join(''); return { show: `010-${a.join('')}-${b.join('')}`, ko: `공일공 ${say(a)} ${say(b)}` }; } },
};
