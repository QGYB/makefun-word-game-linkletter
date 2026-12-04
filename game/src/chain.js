import { isWord } from './words.js';

export const TURN_MS = 20_000;
export const GOAL = 12;
export const MAX_LIVES = 3;

export function newRound(starter) {
  return { chain: [starter], score: 0, lives: MAX_LIVES, best: null };
}

export function nextLetter(round) {
  return round.chain.at(-1).at(-1);
}

export function addWord(round, guess) {
  const word = guess.trim().toUpperCase();
  const letter = nextLetter(round);
  if (!word.startsWith(letter)) return { error: `Must start with ${letter}` };
  if (word.length < 3) return { error: 'Use at least 3 letters' };
  if (round.chain.includes(word)) return { error: 'Already in the chain' };
  if (!/^[A-Z]+$/.test(word) || !isWord(word)) return { error: 'Not a word — try again' };

  const count = round.chain.length;
  const rare = (word.match(/[QZXJ]/g) ?? []).length * 20;
  const streak = count % 3 === 0 ? count * 5 : 0;
  const points = word.length * 10 + rare + streak;
  round.chain.push(word);
  round.score += points;
  if (!round.best || points > round.best.points) round.best = { word, points };
  return { word, count, points, rare, streak };
}
