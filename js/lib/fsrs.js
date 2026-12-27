// FSRS-5 spaced-repetition scheduler (https://github.com/open-spaced-repetition).
// Predicts when each memory is about to fade and schedules the review just before that.

const W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
  1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621,
];
const DECAY = -0.5;
const FACTOR = 19 / 81;
export const DAY = 86400000;
export const AGAIN = 1, HARD = 2, GOOD = 3, EASY = 4;

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const initD = (g) => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);

/** Probability of recalling the card `days` after its last review. */
export const retrievability = (days, stability) => (1 + (FACTOR * days) / stability) ** DECAY;
/** Days until recall probability falls to `retention`. */
export const intervalFor = (stability, retention) => (stability / FACTOR) * (retention ** (1 / DECAY) - 1);

/** Local midnight that starts the day containing `ms`. */
export function startOfDay(ms) {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
/** Local midnight `n` calendar days later (safe across daylight-saving changes). */
export function addDays(ms, n) {
  const d = new Date(startOfDay(ms));
  d.setDate(d.getDate() + n);
  return d.getTime();
}

export const newCard = () => ({ s: 0, d: 0, due: 0, last: 0, n: 0, lapses: 0 });

/**
 * Apply a rating and return the next card state. Pure: the input is not modified.
 * card: s = stability (days), d = difficulty 1–10, due/last = timestamps, n = reviews, lapses.
 */
export function review(card, rating, now = Date.now(), { retention = 0.9, maxInterval = 365, fuzz = 0 } = {}) {
  const c = { ...card, n: card.n + 1, last: now };
  if (!card.n) {
    c.s = W[rating - 1];
    c.d = initD(rating);
  } else {
    const days = Math.max(0, (now - card.last) / DAY);
    const r = retrievability(days, card.s);
    const damped = card.d - W[6] * (rating - 3) * ((10 - card.d) / 9);
    c.d = clamp(W[7] * initD(4) + (1 - W[7]) * damped, 1, 10);
    if (startOfDay(now) === startOfDay(card.last)) {
      c.s = card.s * Math.exp(W[17] * (rating - 3 + W[18]));
    } else if (rating === AGAIN) {
      c.s = Math.min(card.s, W[11] * card.d ** -W[12] * ((card.s + 1) ** W[13] - 1) * Math.exp(W[14] * (1 - r)));
      c.lapses = card.lapses + 1;
    } else {
      const bonus = (rating === HARD ? W[15] : 1) * (rating === EASY ? W[16] : 1);
      c.s = card.s * (Math.exp(W[8]) * (11 - card.d) * card.s ** -W[9] * (Math.exp(W[10] * (1 - r)) - 1) * bonus + 1);
    }
  }
  c.s = clamp(c.s, 0.1, 36500);
  if (rating === AGAIN) { c.due = now; return c; }
  let days = intervalFor(c.s, retention);
  if (days > 3) days *= 1 + fuzz * 0.1;
  c.due = addDays(now, clamp(Math.round(days), 1, maxInterval));
  return c;
}

/** Days until each rating would bring the card back, for the grade buttons. */
export function preview(card, now = Date.now(), opts = {}) {
  return [AGAIN, HARD, GOOD, EASY].map((g) => {
    const c = review(card, g, now, { ...opts, fuzz: 0 });
    return g === AGAIN ? 0 : Math.round((c.due - startOfDay(now)) / DAY);
  });
}
