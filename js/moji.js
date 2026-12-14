import { pick } from './core.js';
const hiragana = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const wordPictures = [
  ['りんご', '🍎', 'り'], ['ねこ', '🐱', 'ね'], ['くるま', '🚗', 'く'], ['さかな', '🐟', 'さ'], ['はな', '🌸', 'は'], ['ひこうき', '✈️', 'ひ']
];
export function makeMoji(r, index = 0) {
  if (index % 2 === 0) { const character = hiragana[Math.floor(r() * hiragana.length)]; return { subject: 'moji', type: 'trace', text: `「${character}」を なぞろう`, answer: character, draw: character, content: `文字「${character}」` }; }
  const item = pick(wordPictures, r); const others = wordPictures.filter((x) => x[2] !== item[2]).slice(0, 2);
  return { subject: 'moji', type: 'picture-word', text: `「${item[2]}」で はじまるのは？`, choices: [item, ...others].sort(() => r() - .5), answer: item[0], content: `「${item[2]}」で始まる絵` };
}
