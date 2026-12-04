import { addWord, newRound } from './chain.js';

const routes = [
  ['APPLE', 'ECHO', 'OTTER', 'ROBOT', 'TAXI', 'IGLOO', 'OAK', 'KITE', 'EMBER', 'RIVER', 'RABBIT', 'TRAIL', 'LEMON'],
  ['APPLE', 'ELBOW', 'WATER', 'ROSE', 'EAGLE', 'EXPERT', 'TULIP', 'PIZZA', 'ARROW', 'WOLF', 'FOX', 'XYLOPHONE', 'ELM'],
];

export function stagedScene(search) {
  const params = new URLSearchParams(search);
  const screen = params.get('shot');
  if (!['start', 'play', 'end'].includes(screen)) return null;

  const index = ((Number.parseInt(params.get('seed'), 10) || 1) % routes.length + routes.length - 1) % routes.length;
  const [starter, ...words] = routes[index];
  const round = newRound(starter);
  const count = { start: 0, play: 6, end: 12 }[screen];
  let lastMove;
  for (const word of words.slice(0, count)) lastMove = addWord(round, word);
  return { screen, round, lastMove, remaining: 13_000 };
}
