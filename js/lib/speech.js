// Speaking (text-to-speech), listening (speech recognition) and recording, with graceful fallbacks.
import { similarity, compose, CHO, JUNG } from './hangul.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
const Recognition = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
// macOS ships novelty voices that are poor models of pronunciation.
const NOVELTY = /Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley/;
const score = (v) => (/Natural|Premium|Enhanced|Neural/i.test(v.name) ? 4 : 0) + (/Google|Yuna|SunHi|InJoon|Sora/i.test(v.name) ? 2 : 0) - (NOVELTY.test(v.name) ? 5 : 0);

export function koreanVoices() {
  return synth ? synth.getVoices().filter((v) => /^ko([-_]|$)/i.test(v.lang)).sort((a, b) => score(b) - score(a)) : [];
}
export const hasVoice = () => koreanVoices().length > 0;

/** Voices load late in most browsers; resolves once they arrive, or after 1.5 s without any. */
export const voicesReady = new Promise((resolve) => {
  if (!synth || hasVoice()) { resolve(); return; }
  synth.addEventListener?.('voiceschanged', () => hasVoice() && resolve());
  setTimeout(resolve, 1500);
});

export const prefs = { rate: 0.9, voice: '' };
let token = 0;

/** A lone letter can't be spoken, so say it inside a syllable: ㄱ → 가, ㅏ → 아 */
const speakable = (t) => (t.length === 1 && CHO.includes(t) ? compose(t, 'ㅏ') : t.length === 1 && JUNG.includes(t) ? compose('ㅇ', t) : t);

export function stop() { token++; synth?.cancel(); }

/** Speak Korean. Resolves true when finished, false if interrupted or unavailable. */
export function speak(text, { rate = 1, second = false } = {}) {
  if (!hasVoice()) return Promise.resolve(false);
  stop();
  const mine = token;
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(speakable(text).replace(/[“”"]/g, ''));
    const voices = koreanVoices();
    const main = voices.find((v) => v.name === prefs.voice) || voices[0];
    const other = voices.find((v) => v !== main && score(v) >= 0);
    u.lang = 'ko-KR';
    u.voice = (second && other) || main || null;
    u.rate = prefs.rate * rate;
    if (second && !other) u.pitch = 0.8;
    const done = (ok) => { clearTimeout(guard); resolve(ok && mine === token); };
    // Some browsers never fire `end`; don't let a queue of lines hang on it.
    const guard = setTimeout(() => done(true), 2500 + (text.length * 320) / u.rate);
    u.onend = () => done(true);
    u.onerror = () => done(false);
    // Chrome drops speech that starts in the same tick as cancel().
    setTimeout(() => (mine === token ? synth.speak(u) : done(false)), 40);
  });
}

export const canListen = !!Recognition;

/** Listen once. Returns {result: Promise<{text, score}>, stop}. Rejects with a code: denied | silence | unavailable */
export function listen(target, onPartial = () => {}) {
  stop();
  const r = new Recognition();
  r.lang = 'ko-KR'; r.interimResults = true; r.maxAlternatives = 5;
  let best = null;
  const result = new Promise((resolve, reject) => {
    r.onresult = (e) => {
      const res = e.results[e.results.length - 1];
      for (const alt of res) { const s = similarity(target, alt.transcript); if (!best || s > best.score || (res.isFinal && !best.final)) best = { text: alt.transcript, score: s, final: res.isFinal }; }
      onPartial(res[0].transcript);
    };
    r.onerror = (e) => reject(new Error(e.error === 'not-allowed' ? 'denied' : e.error === 'no-speech' ? 'silence' : 'unavailable'));
    r.onend = () => (best ? resolve(best) : reject(new Error('silence')));
    try { r.start(); } catch { reject(new Error('unavailable')); }
  });
  return { result, stop: () => r.stop() };
}

export const canRecord = typeof navigator !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== 'undefined';
/** Record the microphone. The audio stays in memory on this device. */
export async function record() {
  stop();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const rec = new MediaRecorder(stream);
  const chunks = [];
  rec.ondataavailable = (e) => chunks.push(e.data);
  rec.start();
  return () => new Promise((resolve) => {
    rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))); };
    rec.stop();
  });
}
