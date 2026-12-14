export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

export function random(seed = Date.now()) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export const pick = (items, r) => items[Math.floor(r() * items.length)];
export const today = () => new Date().toLocaleDateString('ja-JP');
export const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const KEY = 'manabikko';
export function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    return {
      stickers: saved.stickers || [],
      records: saved.records || [],
      dailyDone: saved.dailyDone || '',
      settings: { name: '', sound: true, limit: 15, ...(saved.settings || {}) }
    };
  } catch { return { stickers: [], records: [], settings: { name: '', sound: true, limit: 15 } }; }
}
export const saveData = (data) => localStorage.setItem(KEY, JSON.stringify(data));

let voices = [];
function japaneseVoice() {
  voices = window.speechSynthesis?.getVoices?.() || voices;
  return voices.find((voice) => /ja/i.test(voice.lang) && /kyoko|o-ren|oren|japanese/i.test(voice.name))
    || voices.find((voice) => /ja/i.test(voice.lang)) || null;
}
if ('speechSynthesis' in window) window.speechSynthesis.addEventListener('voiceschanged', () => { voices = speechSynthesis.getVoices(); });
export function speak(text, data) {
  if (!data.settings.sound || !('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(String(text).replace(/<[^>]+>/g, ''));
  utterance.lang = 'ja-JP'; utterance.rate = 0.85; utterance.pitch = 1.1;
  const voice = japaneseVoice(); if (voice) utterance.voice = voice;
  speechSynthesis.speak(utterance);
}
export function beep(ok, data) {
  if (!data.settings.sound) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  const context = new Audio(); const oscillator = context.createOscillator(); const gain = context.createGain();
  oscillator.frequency.value = ok ? 660 : 190; gain.gain.value = 0.05;
  oscillator.connect(gain); gain.connect(context.destination); oscillator.start();
  oscillator.stop(context.currentTime + (ok ? 0.14 : 0.2));
}
export const subjectNames = { moji: 'もじ', kazu: 'かず', chie: 'ちえ', seikatsu: 'せいかつ・ことば' };
export const subjectTypes = {
  moji: ['trace', 'picture-word'], kazu: ['more', 'same-number', 'count'],
  chie: ['shape', 'maze', 'memory', 'color', 'category'],
  seikatsu: ['sequence', 'season', 'greeting', 'name']
};
