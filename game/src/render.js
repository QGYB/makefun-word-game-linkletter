import { GOAL, MAX_LIVES, TURN_MS, nextLetter } from './chain.js';

const shell = document.querySelector('.shell');
const byId = id => document.getElementById(id);
const demo = ['APPLE', 'ECHO', 'OTTER', 'ROBOT', 'TAXI', 'IGLOO'];
export const guessField = byId('guess');

function drawSnake(words, pending) {
  const fragment = document.createDocumentFragment();
  const cells = pending ? [...words, pending] : words;
  for (const [index, word] of cells.entries()) {
    const row = Math.floor(index / 3);
    const offset = index % 3;
    const across = row % 2 === 0;
    const isPending = index === words.length;
    const cell = document.createElement('div');
    cell.className = isPending ? 'link pending' : 'link';
    cell.setAttribute('role', 'listitem');
    cell.setAttribute('aria-label', isPending ? `Next starts with ${word}` : word);
    cell.style.setProperty('--row', row + 1);
    cell.style.setProperty('--col', across ? offset + 1 : 3 - offset);
    if (index < cells.length - 1) {
      cell.dataset.join = offset === 2 ? 'down' : across ? 'right' : 'left';
    }
    const tiles = document.createElement('div');
    tiles.className = 'tiles';
    tiles.setAttribute('aria-hidden', 'true');
    if (word.length > 6) tiles.classList.add('long');
    if (index === words.length - 1 && pending) tiles.classList.add('head');
    if (isPending) {
      tiles.textContent = `${word} ···`;
    } else {
      for (const [position, character] of [...word].entries()) {
        const tile = document.createElement('span');
        const incoming = index > 0 && position === 0;
        const outgoing = position === word.length - 1 && index < cells.length - 1;
        tile.className = incoming || outgoing ? 'letter handoff' : 'letter';
        tile.textContent = character;
        tiles.append(tile);
      }
    }
    cell.append(tiles);
    fragment.append(cell);
  }
  byId('trail').replaceChildren(fragment);
}

export function renderScreen(screen, round, record) {
  shell.dataset.screen = screen;
  for (const name of ['start', 'play', 'end']) byId(`${name}-panel`).hidden = screen !== name;
  byId('intro').hidden = screen !== 'start';
  byId('board-heading').hidden = screen === 'start';
  byId('record').textContent = record;
  const count = round.chain.length - 1;
  byId('count').textContent = count;
  byId('board-title').textContent = screen === 'end' ? 'Your full chain' : 'The snake';
  byId('board-caption').textContent = screen === 'start' ? 'EXAMPLE CHAIN' : `STARTED WITH ${round.chain[0]}`;

  if (screen === 'start') {
    drawSnake(demo, 'O');
  } else if (screen === 'play') {
    renderTurn(round);
  } else {
    drawSnake(round.chain);
    byId('end-title').textContent = count === GOAL ? 'Chain complete!' : 'Out of lives';
    byId('end-detail').textContent = count === GOAL
      ? `${round.chain.at(-1)} made link 12.`
      : `You linked ${count} of 12 words.`;
    byId('end-score').textContent = round.score;
    byId('best-word').textContent = round.best ? `${round.best.word} +${round.best.points}` : '—';
    byId('best-score').textContent = record;
  }
}

export function renderTurn(round) {
  const letter = nextLetter(round);
  drawSnake(round.chain, letter);
  byId('count').textContent = round.chain.length - 1;
  byId('score').textContent = round.score;
  byId('current').textContent = round.chain.at(-1);
  byId('next').textContent = letter;
  const lives = byId('lives');
  lives.setAttribute('aria-label', `${round.lives} ${round.lives === 1 ? 'life' : 'lives'} left`);
  lives.replaceChildren(...Array.from({ length: MAX_LIVES }, (_, index) => {
    const heart = document.createElement('i');
    heart.className = index < round.lives ? 'heart' : 'heart lost';
    heart.textContent = index < round.lives ? '♥' : '♡';
    return heart;
  }));
}

export function renderClock(ms) {
  const seconds = `${Math.ceil(ms / 1000)}s`;
  if (byId('seconds').textContent !== seconds) byId('seconds').textContent = seconds;
  const fill = byId('time-fill');
  fill.style.transform = `scaleX(${ms / TURN_MS})`;
  fill.classList.toggle('urgent', ms <= 5_000);
}

export function feedback(message, tone = 'ok') {
  const element = byId('feedback');
  element.textContent = message;
  element.dataset.tone = tone;
}

export function celebrate({ word, points, count, rare, streak }) {
  const bonus = [rare ? `rare +${rare}` : '', streak ? `streak +${streak}` : ''].filter(Boolean).join(' · ');
  feedback(`${word} +${points} — chain ×${count}${bonus ? ` · ${bonus}` : ''}`);
}
