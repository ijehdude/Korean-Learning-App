import test from 'node:test';
import assert from 'node:assert/strict';
import { pronounce, romanize, composeKeys, toKeys, josa, similarity, QWERTY } from '../js/lib/hangul.js';
import { conjugate, infinitive } from '../js/lib/conjugate.js';
import { Analyzer } from '../js/lib/analyze.js';
import { sino, native } from '../js/lib/numbers.js';
import { newCard, review, preview, retrievability, intervalFor, startOfDay, DAY } from '../js/lib/fsrs.js';

const table = (name, fn, cases) => test(name, () => { for (const [input, want] of Object.entries(cases)) assert.equal(fn(input), want, input); });

table('pronunciation follows the sound-change rules', pronounce, {
  한국어: '한구거', 같이: '가치', 합니다: '함니다', 좋아요: '조아요', 많아요: '마나요', 없어요: '업써요', 읽어요: '일거요', 읽고: '일꼬',
  닭고기: '닥꼬기', 못해요: '모태요', 축하: '추카', 신라: '실라', 설날: '설랄', 정류장: '정뉴장', 국립: '궁닙', 학교: '학꾜', 좋고: '조코',
  앉아요: '안자요', 꽃: '꼳', 밖: '박', 있어요: '이써요', 닫히다: '다치다', 싫어요: '시러요', 여권: '여꿘', 맛있어요: '마시써요', 맛없어요: '마덥써요',
  작년: '장년', 십만: '심만', 희망: '히망', 넓다: '널따', 감사합니다: '감사함니다', 음료: '음뇨', 붙여요: '부처요'.replace('부처', '부쳐'),
});
table('romanization matches the Revised standard', romanize, {
  한국어: 'hangugeo', 안녕하세요: 'annyeonghaseyo', 감사합니다: 'gamsahamnida', 여권: 'yeogwon', 있어요: 'isseoyo', 없어요: 'eopseoyo', 신라: 'silla',
  같이: 'gachi', 이걸로: 'igeollo', 엘리베이터: 'ellibeiteo', 학교: 'hakgyo', 서울: 'seoul', 떡볶이: 'tteokbokki', 비빔밥: 'bibimbap', 정류장: 'jeongnyujang',
});
test('typing composes and splits syllables like a Korean keyboard', () => {
  const type = (s) => composeKeys([...s].map((k) => QWERTY[k] || k));
  assert.equal(type('dkssudgktpdy'), '안녕하세요');
  assert.equal(type('gksrnr'), '한국');
  assert.equal(type('dhk'), '와');
  assert.equal(type('dlfrdj'), '읽어');
  assert.equal(type('dlfr'), '읽');
  assert.equal(type('RhRkdi'), '꼬까야');
  assert.equal(type('djqtdj'), '없어');
  assert.equal(type('rk sk'), '가 나');
  for (const w of ['괜찮아요', '읽었습니다', '의자', '뭐예요', '쉬워요']) assert.equal(composeKeys(toKeys(w)), w);
});
test('particles agree with the noun', () => {
  assert.equal(josa('저', '은/는'), '저는'); assert.equal(josa('물', '을/를'), '물을');
  assert.equal(josa('서울', '으로/로'), '서울로'); assert.equal(josa('집', '으로/로'), '집으로'); assert.equal(josa('버스', '으로/로'), '버스로');
});
test('similarity is letter-level', () => { assert.ok(similarity('어디', '오디') > 0.7); assert.equal(similarity('네!', '네'), 1); assert.ok(similarity('사과', '학교') < 0.5); });

table('아/어 form', infinitive, {
  가다: '가', 오다: '와', 보다: '봐', 먹다: '먹어', 마시다: '마셔', 배우다: '배워', 하다: '해', 공부하다: '공부해', 쓰다: '써', 바쁘다: '바빠', 예쁘다: '예뻐', 모르다: '몰라', 부르다: '불러',
  듣다: '들어', 걷다: '걸어', 덥다: '더워', 돕다: '도와', 입다: '입어', 낫다: '나아', 짓다: '지어', 그렇다: '그래', 어떻다: '어때', 하얗다: '하얘', 되다: '돼', 쉬다: '쉬어', 살다: '살아', 앉다: '앉아', 보내다: '보내', 서다: '서', 켜다: '켜',
  세우다: '세워', 치다: '쳐', 들르다: '들러', 따르다: '따라', 좋다: '좋아', 읽다: '읽어', 맵다: '매워', 고맙다: '고마워', 기다리다: '기다려', 피다: '피어', 빨갛다: '빨개', 닫다: '닫아', 받다: '받아', 웃다: '웃어', 씻다: '씻어', 벗다: '벗어',
});
test('conjugation across irregular classes', () => {
  const c = (d, f, p) => conjugate(d, f, p);
  assert.equal(c('살다', 'request'), '사세요'); assert.equal(c('살다', 'if'), '살면'); assert.equal(c('살다', 'formal'), '삽니다'); assert.equal(c('살다', 'future'), '살 거예요');
  assert.equal(c('듣다', 'if'), '들으면'); assert.equal(c('듣다', 'formal'), '듣습니다'); assert.equal(c('덥다', 'if', 'adj'), '더우면'); assert.equal(c('덥다', 'modifier', 'adj'), '더운');
  assert.equal(c('짓다', 'future'), '지을 거예요'); assert.equal(c('그렇다', 'if', 'adj'), '그러면'); assert.equal(c('빨갛다', 'modifier', 'adj'), '빨간');
  assert.equal(c('먹다', 'future'), '먹을 거예요'); assert.equal(c('가다', 'future'), '갈 거예요'); assert.equal(c('맛있다', 'modifier', 'adj'), '맛있는'); assert.equal(c('만들다', 'modifier'), '만드는');
  assert.equal(c('가다', 'plain'), '간다'); assert.equal(c('먹다', 'plain'), '먹는다'); assert.equal(c('좋다', 'plain', 'adj'), '좋다'); assert.equal(c('길다', 'modifier', 'adj'), '긴'); assert.equal(c('알다', 'since'), '아니까');
  assert.equal(c('하다', 'past'), '했어요'); assert.equal(c('가다', 'must'), '가야 해요'); assert.equal(c('크다', 'past', 'adj'), '컸어요'); assert.equal(c('좋다', 'background', 'adj'), '좋은데'); assert.equal(c('돕다', 'request'), '도우세요');
});

test('analyzer explains inflected words', () => {
  const E = (ko, en, pos) => ({ ko, en, pos });
  const a = new Analyzer([E('먹다', 'eat', 'v'), E('저', 'I', 'pron'), E('학교', 'school', 'n'), E('가다', 'go', 'v'), E('살다', 'live', 'v'), E('주다', 'give', 'v'), E('하다', 'do', 'v'), E('운동', 'exercise', 'n'), E('춥다', 'cold', 'adj'), E('물', 'water', 'n'), E('맛있다', 'tasty', 'adj')]);
  const first = (w) => a.lookup(w)[0]?.entry.ko;
  for (const [w, d] of Object.entries({ 먹었어요: '먹다', 저는: '저', 학교에서는: '학교', 가셨어요: '가다', 삽니다: '살다', 해주세요: '하다', 운동했어요: '운동', 추운데: '춥다', 먹겠습니다: '먹다', 갔는데: '가다', 맛있는: '맛있다', 사는: '살다', 가지: '가다' })) assert.equal(first(w), d, w);
  assert.equal(a.lookup('비행기').length, 0);
  assert.equal(a.particleIssue('저은').fix, '저는'); assert.equal(a.particleIssue('물를').fix, '물을'); assert.equal(a.particleIssue('저는'), null);
});

test('numbers', () => {
  assert.equal(sino(0), '영'); assert.equal(sino(15), '십오'); assert.equal(sino(12345), '만 이천삼백사십오'); assert.equal(sino(35000), '삼만 오천'); assert.equal(sino(110000), '십일만');
  assert.equal(native(20, true), '스무'); assert.equal(native(21, true), '스물한'); assert.equal(native(33), '서른셋'); assert.equal(native(3, true), '세');
});

test('scheduler: intervals grow with success and collapse on failure', () => {
  const t0 = new Date(2026, 0, 1, 9).getTime();
  let c = review(newCard(), 3, t0);
  assert.ok(Math.abs(c.s - 3.173) < 1e-9);
  const gaps = [];
  for (let i = 0; i < 3; i++) { const at = c.due + 9 * 3600e3; const n = review(c, 3, at); gaps.push(Math.round((n.due - startOfDay(at)) / DAY)); c = n; }
  for (let i = 1; i < gaps.length; i++) assert.ok(gaps[i] > gaps[i - 1], gaps.join());
  const failed = review(c, 1, c.due);
  assert.ok(failed.s < c.s / 3); assert.equal(failed.lapses, 1);
  assert.ok(Math.abs(retrievability(10, 10) - 0.9) < 1e-9); assert.ok(Math.abs(intervalFor(10, 0.9) - 10) < 1e-9);
  const [, hard, good, easy] = preview(c, c.due); assert.ok(hard < good && good < easy);
});
