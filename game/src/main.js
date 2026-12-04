import { addWord, GOAL, newRound, TURN_MS } from './chain.js';
import { bindControls } from './input.js';
import { celebrate, feedback, guessField, renderClock, renderScreen, renderTurn } from './render.js';
import { stagedScene } from './shots.js';
import { openers } from './words.js';

const recordKey = 'linkletter-best-v1';
const staged = stagedScene(location.search);
let opener = 0;
let round = staged?.round ?? newRound(openers[opener]);
let screen = staged?.screen ?? 'start';
let record = staged ? staged.round.score : loadRecord();
let deadline = 0;
let frame = 0;
let frozen = Boolean(staged);

function loadRecord() {
  try {
    return Math.max(0, Number(localStorage.getItem(recordKey)) || 0);
  } catch {
    return 0;
  }
}

function endRound() {
  screen = 'end';
  cancelAnimationFrame(frame);
  record = Math.max(record, round.score);
  try {
    localStorage.setItem(recordKey, String(record));
  } catch {
    // The in-memory best still applies when browser storage is unavailable.
  }
  renderScreen(screen, round, record);
  document.getElementById('again').focus();
}

function startRound() {
  cancelAnimationFrame(frame);
  if (frozen) record = loadRecord();
  frozen = false;
  round = newRound(openers[opener]);
  opener = (opener + 1) % openers.length;
  screen = 'play';
  deadline = performance.now() + TURN_MS;
  renderScreen(screen, round, record);
  renderClock(TURN_MS);
  feedback('Link your first word to the snake.');
  guessField.value = '';
  guessField.focus();
  frame = requestAnimationFrame(tick);
}

function updateClock(now) {
  if (now >= deadline) {
    const elapsedTurns = 1 + Math.floor((now - deadline) / TURN_MS);
    round.lives = Math.max(0, round.lives - elapsedTurns);
    if (round.lives === 0) {
      endRound();
      return false;
    }
    deadline += elapsedTurns * TURN_MS;
    guessField.value = '';
    renderTurn(round);
    feedback(`Time’s up — ${round.lives} ${round.lives === 1 ? 'life' : 'lives'} left. Same letter.`, 'error');
    renderClock(deadline - now);
    return false;
  }
  renderClock(deadline - now);
  return true;
}

function tick(now) {
  updateClock(now);
  if (screen === 'play') frame = requestAnimationFrame(tick);
}

function submitWord(guess) {
  if (screen !== 'play' || frozen) return;
  const now = performance.now();
  if (!updateClock(now)) return;
  const result = addWord(round, guess);
  if (result.error) {
    feedback(result.error, 'error');
    guessField.focus();
    guessField.select();
    return;
  }
  guessField.value = '';
  if (result.count === GOAL) {
    endRound();
    return;
  }
  deadline = now + TURN_MS;
  renderTurn(round);
  renderClock(TURN_MS);
  celebrate(result);
  guessField.focus();
}

renderScreen(screen, round, record);
if (staged?.screen === 'play') {
  renderClock(staged.remaining);
  celebrate(staged.lastMove);
}
bindControls({ start: startRound, submit: submitWord });
