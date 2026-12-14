import { pick } from './core.js';
export function makeSeikatsu(r, index = 0) {
  const kind = index % 4;
  if (kind === 0) {
    const set = pick([
      ['あさ', [['おきる', '🌅'], ['かおを あらう', '🫧'], ['あさごはん', '🍞']]],
      ['ごはん', [['てを あらう', '🧼'], ['いただきます', '🍚'], ['はみがき', '🪥']]],
      ['よる', [['おふろ', '🛁'], ['パジャマ', '👕'], ['おやすみ', '😴']]],
      ['おでかけ', [['くつを はく', '👟'], ['そとで あそぶ', '🛝'], ['ただいま', '🏠']]]
    ], r);
    const order = set[1].map((x) => x[0]);
    let steps = [...set[1]];
    do { steps.sort(() => r() - .5); } while (steps.map((x) => x[0]).join() === order.join());
    return { subject: 'seikatsu', type: 'sequence', text: 'さいしょは どれかな？ じゅんばんに さわってね', steps, answer: order.join(','), content: `順番 ${set[0]}` };
  }
  if (kind === 1) { const season = pick([['はる', '🌸'], ['なつ', '🌻'], ['あき', '🍁'], ['ふゆ', '⛄']], r); return { subject: 'seikatsu', type: 'season', text: `${season[0]}の ものは どれかな？`, choices: [['はる', '🌸'], ['なつ', '🌻'], ['あき', '🍁'], ['ふゆ', '⛄']], answer: season[0], content: `季節 ${season[0]}` }; }
  if (kind === 2) {
    const q = pick([['おはよう', '☀️ あさ'], ['いただきます', '🍚 ごはんの まえ'], ['おやすみ', '🌙 ねる まえ']], r);
    const choices = [['おはよう', '☀️', 'あさ'], ['いただきます', '🍚', 'ごはんの まえ'], ['おやすみ', '🌙', 'ねる まえ']];
    return { subject: 'seikatsu', type: 'greeting', text: `「${q[0]}」は いつ いうかな？`, voice: `「${q[0]}」は いつ いうかな？ えを えらんでね`, choices, answer: q[0], answerText: q[0], content: `あいさつ ${q[0]}` };
  }
  const item = pick([['りんご', '🍎'], ['くつ', '👟'], ['えんぴつ', '✏️'], ['ぼうし', '🧢']], r); return { subject: 'seikatsu', type: 'name', text: `「${item[0]}」を さわってね`, choices: [['りんご', '🍎'], ['くつ', '👟'], ['えんぴつ', '✏️'], ['ぼうし', '🧢']], answer: item[0], content: `ものの名前 ${item[0]}` };
}
