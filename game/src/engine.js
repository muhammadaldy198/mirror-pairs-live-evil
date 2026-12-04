// Mirror Pairs engine: pure game state and scoring, no DOM here.
// A round walks one chapter pair by pair. Each pair is answered twice:
// first the front word from its clue, then the mirror word, which is
// the same letters read backwards, from the second clue.

export const POINTS_PER_WORD = 100;
export const STREAK_BONUS_STEP = 10;
export const HINT_COST = 25;
export const MAX_HINTS_PER_WORD = 2;

export function reversed(word) {
  return word.split("").reverse().join("");
}

export function isMirrorPair(pair) {
  return reversed(pair.a) === pair.b;
}

export function createRound(chapter, chapterIndex) {
  return {
    chapter,
    chapterIndex,
    pairIndex: 0,
    side: "a",
    typed: "",
    hintsUsed: 0,
    revealed: new Set(),
    score: 0,
    streak: 0,
    bestStreak: 0,
    wordsSolved: 0,
    mistakes: 0,
    finished: false,
    lastFeedback: null,
  };
}

export function currentPair(round) {
  return round.chapter.pairs[round.pairIndex];
}

export function currentWord(round) {
  const pair = currentPair(round);
  return round.side === "a" ? pair.a : pair.b;
}

export function currentClue(round) {
  const pair = currentPair(round);
  return round.side === "a" ? pair.clueA : pair.clueB;
}

export function totalWords(round) {
  return round.chapter.pairs.length * 2;
}

export function typeLetter(round, letter) {
  const word = currentWord(round);
  if (round.finished || round.typed.length >= word.length) return round;
  const clean = letter.toUpperCase().replace(/[^A-Z]/g, "");
  if (clean.length !== 1) return round;
  round.typed += clean;
  return round;
}

export function eraseLetter(round) {
  round.typed = round.typed.slice(0, -1);
  return round;
}

export function useHint(round) {
  const word = currentWord(round);
  if (round.finished || round.hintsUsed >= MAX_HINTS_PER_WORD) return null;
  for (let i = 0; i < word.length; i += 1) {
    if (!round.revealed.has(i)) {
      round.revealed.add(i);
      round.hintsUsed += 1;
      round.score = Math.max(0, round.score - HINT_COST);
      return { index: i, letter: word[i] };
    }
  }
  return null;
}

export function submitGuess(round) {
  const word = currentWord(round);
  const guess = round.typed.toUpperCase();
  if (round.finished) return { ok: false, reason: "finished" };
  if (guess.length < word.length) {
    return { ok: false, reason: "short", message: `The mirror word has ${word.length} letters.` };
  }
  if (guess !== word) {
    round.mistakes += 1;
    round.streak = 0;
    round.typed = "";
    const shared = guess.split("").filter((letter, i) => letter === word[i]).length;
    return {
      ok: false,
      reason: "wrong",
      message: shared > 0
        ? `Not quite — ${shared} letter${shared === 1 ? "" : "s"} in the right place. Read the clue again.`
        : "Not the mirror word. Read the clue again.",
    };
  }
  round.streak += 1;
  round.bestStreak = Math.max(round.bestStreak, round.streak);
  const gained = POINTS_PER_WORD + (round.streak - 1) * STREAK_BONUS_STEP;
  round.score += gained;
  round.wordsSolved += 1;
  const solvedSide = round.side;
  const pair = currentPair(round);
  round.typed = "";
  round.hintsUsed = 0;
  round.revealed = new Set();
  if (round.side === "a") {
    round.side = "b";
  } else if (round.pairIndex + 1 < round.chapter.pairs.length) {
    round.pairIndex += 1;
    round.side = "a";
  } else {
    round.finished = true;
  }
  return {
    ok: true,
    gained,
    solvedSide,
    pair,
    flipped: solvedSide === "a",
    chapterDone: round.finished,
    message: solvedSide === "a"
      ? `${pair.a} flips in the mirror to ${pair.b}. Now clue two.`
      : `${pair.b} — pair complete. The mirror is satisfied.`,
  };
}

export function starRating(round) {
  const perfect = totalWords(round) * POINTS_PER_WORD;
  if (round.mistakes === 0 && round.score >= perfect) return 3;
  if (round.mistakes <= 3) return 2;
  return 1;
}
