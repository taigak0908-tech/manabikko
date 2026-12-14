import { pick } from './core.js';
const colors = [['あか', '🔴'], ['あお', '🔵'], ['きいろ', '🟡'], ['みどり', '🟢']];
const shapes = [['まる', 'circle'], ['さんかく', 'triangle'], ['しかく', 'square'], ['ほし', 'star']];
const objects = [['りんご', '🍎', 'くだもの'], ['バナナ', '🍌', 'くだもの'], ['くるま', '🚗', 'のりもの'], ['でんしゃ', '🚃', 'のりもの'], ['ねこ', '🐱', 'どうぶつ'], ['いぬ', '🐶', 'どうぶつ']];
export function makeChie(r, index = 0) {
  const kind = index % 5;
  if (kind === 0) { const shape = pick(shapes, r); return { subject: 'chie', type: 'shape', text: `${shape[0]}は どれかな？`, choices: shapes, answer: shape[1], content: `形 ${shape[0]}` }; }
  if (kind === 1) { return { subject: 'chie', type: 'maze', text: '道を なぞって ゴールへ いこう', maze: makeMaze(r), answer: 'goal', content: '5×5 めいろ' }; }
  if (kind === 2) { const pair = pick(objects, r); const others = objects.filter((x) => x[0] !== pair[0]).sort(() => r() - .5).slice(0, 4); const cards = [pair, pair, ...others].sort(() => r() - .5); return { subject: 'chie', type: 'memory', text: 'おなじ ものを 2まい さがそう', cards, answer: pair[0], content: `同じもの ${pair[0]}` }; }
  if (kind === 3) { const color = pick(colors, r); return { subject: 'chie', type: 'color', text: `${color[0]}は どれかな？`, choices: colors, answer: color[0], content: `色 ${color[0]}` }; }
  const group = pick(['くだもの', 'のりもの', 'どうぶつ'], r); const target = pick(objects.filter((x) => x[2] === group), r); return { subject: 'chie', type: 'category', text: `${group}の なかまは どれかな？`, choices: objects, answer: target[0], content: `仲間分け ${group}` };
}
// スタート(0)からゴール(24)まで、同じマスを2度通らず、自分の道に横から触れない1本道を作る（どこを押せばよいか迷わないように）
function makeMaze(r) {
  const cells = Array.from({ length: 25 }, (_, i) => i);
  const near = (c) => { const row = Math.floor(c / 5), col = c % 5, n = []; if (col < 4) n.push(c + 1); if (row < 4) n.push(c + 5); if (col > 0) n.push(c - 1); if (row > 0) n.push(c - 5); return n; };
  for (let tries = 0; tries < 200; tries++) {
    const path = [0]; const used = new Set(path); let current = 0;
    while (current !== 24) {
      const options = near(current).filter((c) => !used.has(c) && near(c).filter((x) => used.has(x)).length === 1);
      if (!options.length) break;
      current = options[Math.floor(r() * options.length)]; path.push(current); used.add(current);
    }
    if (current === 24 && path.length >= 9) return { cells, path, start: 0, goal: 24 };
  }
  const path = [0, 1, 2, 3, 4, 9, 14, 19, 24];
  return { cells, path, start: 0, goal: 24 };
}
