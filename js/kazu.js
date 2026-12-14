import { pick } from './core.js';
const fruits = ['🍎', '🍊', '🍇', '🍓', '🍌'];
export function makeKazu(r, index = 0) {
  if (index % 3 === 0) { const left = 1 + Math.floor(r() * 8); let right = 1 + Math.floor(r() * 8); if (right === left) right = right === 8 ? 1 : right + 1; return { subject: 'kazu', type: 'more', text: 'どっちが おおい？', left, right, answer: left > right ? 'left' : 'right', content: `皿 左${left}個・右${right}個` }; }
  if (index % 3 === 1) { const number = 1 + Math.floor(r() * 9); return { subject: 'kazu', type: 'same-number', text: `${number} と おなじ かずは どれかな？`, number, fruit: pick(fruits, r), choices: [number - 1, number, number + 1].filter((n) => n > 0).sort(() => r() - .5), answer: number, content: `数 ${number}` }; }
  const number = 1 + Math.floor(r() * 9); return { subject: 'kazu', type: 'count', text: 'いくつ あるかな？', number, choices: [number - 1, number, number + 1].filter((n) => n > 0).sort(() => r() - .5), answer: number, content: `かぞえる ${number}` , fruit: pick(fruits, r) };
}
