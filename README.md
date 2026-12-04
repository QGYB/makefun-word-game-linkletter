# LINKLETTER: Word Chain Reaction

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/QGYB/makefun-word-game-linkletter/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/QGYB/makefun-word-game-linkletter/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## How to play

Click **Start game** or press Enter. If the current word is APPLE, type a word that starts with E, such as ECHO, and press Enter or click **Link**. ECHO then asks for an O word.

- Each guess needs at least three letters and must appear in the game's curated vocabulary. Each word can appear only once per round.
- You have 20 seconds to make each link. A miss costs one life and restarts the clock on the same letter. An invalid guess leaves the clock running.
- Add 12 words after the starter to win. The round also ends when you lose all three lives.
- Each link earns 10 points per letter, plus 20 per Q, Z, X, or J. Links 3, 6, 9, and 12 add 15, 30, 45, and 60 points respectively.
- Results show the full snake, the highest-scoring word, and your browser's saved best score.

## Run locally

Run `node serve.ts` with Node 22.18+ and open `http://localhost:8080` in Chrome. The game runs from static files with no installation or external requests. The three fixed screenshot URLs are listed in `shots.json`.

To build the local hand-in, run `MAKEFUN_OUTPUT_DIR="$PWD/out" node main.ts`.

## Why this game works

The orange tiles mark the letter shared by two words. The lime tile at the snake’s head shows what to type next, and the dashed tile shows where that word will land. In the play screenshot, OAK earns 30 letter points and 30 streak points on link six, then leaves K for the next turn.

A high-scoring word shapes the next decision. TAXI earns 60 points thanks to X and hands off to I, where a word like IGLOO can carry the chain back to O. In the browser playtest, that route reached 12 links and 730 points. A second round confirmed that running out of lives still keeps that personal best.
