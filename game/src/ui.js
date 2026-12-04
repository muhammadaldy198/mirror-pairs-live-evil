// Mirror Pairs UI: renders the cover, the clue stage and the chapter
// ending, and turns keyboard and mouse input into engine moves.
// The twist, shown on the cover: every answer reads as a second real
// word backwards, so each pair is solved from two different clues.

import { CHAPTERS, TOTAL_PAIRS, TOTAL_CLUES } from "./pairs.js";
import {
  createRound, currentPair, currentWord, currentClue, totalWords,
  typeLetter, eraseLetter, useHint, submitGuess, starRating, reversed,
  HINT_COST, MAX_HINTS_PER_WORD,
} from "./engine.js";

const app = document.getElementById("app");
let round = null;
let feedback = { text: "", kind: "" };
let shakeTiles = false;
const chapterBest = new Map();

function esc(text) {
  return text.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}

function renderCover() {
  round = null;
  const cards = CHAPTERS.map((chapter, index) => {
    const best = chapterBest.get(index);
    return `
      <button class="chapter-card" data-chapter="${index}">
        <span class="num">Chapter ${index + 1}</span>
        <h3>${esc(chapter.name)}</h3>
        <p>${esc(chapter.tagline)}</p>
        <p class="meta">${chapter.pairs.length} mirror pairs · ${chapter.pairs.length * 2} clues${best ? ` · best ${best}` : ""}</p>
      </button>`;
  }).join("");
  app.innerHTML = `
    <p class="eyebrow">A word game in a mirror</p>
    <h1 class="title">LIVE <span class="slash">/</span> <span class="evil">EVIL</span></h1>
    <p class="subtitle">Mirror Pairs: ${TOTAL_PAIRS} pairs of English words where each word
      reads as another real word backwards. Solve both clues of every pair —
      the mirror does the rest.</p>
    <div class="mirror-demo" aria-hidden="true">
      <span class="front">LIVE</span><span class="glass"></span><span class="back">EVIL</span>
      <small>read it backwards:<br>LIVE becomes EVIL</small>
    </div>
    <section class="howto">
      <article><h3>1 · Read the clue</h3>
        <p>Each pair starts with a clue. Type the word it describes — the letter tiles show its length.</p></article>
      <article><h3>2 · Watch it flip</h3>
        <p>A correct word flips in the mirror. Its letters backwards spell the second word of the pair.</p></article>
      <article><h3>3 · Solve the reflection</h3>
        <p>A new clue describes the flipped word. Type it to complete the pair and keep your streak alive.</p></article>
    </section>
    <p class="eyebrow">Pick a chapter — ${TOTAL_CLUES} clues in all</p>
    <section class="chapters">${cards}</section>
    <p class="footer-note">Controls: type with the keyboard or click the on-screen keys.
      Enter checks your word, Backspace erases, and Hint reveals one letter for ${HINT_COST} points.
      Every word is worth 100 points plus a growing streak bonus.</p>`;
  app.querySelectorAll("[data-chapter]").forEach((button) => {
    button.addEventListener("click", () => startChapter(Number(button.dataset.chapter)));
  });
}

function startChapter(index) {
  round = createRound(CHAPTERS[index], index);
  feedback = { text: "First clue. Type the word it describes.", kind: "" };
  renderStage();
}

function tilesHtml() {
  const word = currentWord(round);
  const tiles = [];
  for (let i = 0; i < word.length; i += 1) {
    const typed = round.typed[i] || "";
    const hinted = round.revealed.has(i);
    const shown = typed || (hinted ? word[i] : "");
    const cls = ["tile", shown ? "filled" : "", hinted && !typed ? "hinted" : "",
      i === round.typed.length ? "cursor" : ""].join(" ");
    tiles.push(`<span class="${cls}">${shown}</span>`);
  }
  return tiles.join("");
}

function keyboardHtml() {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  const letterRows = rows.map((row) => `
    <div class="key-row">${row.split("").map((key) =>
      `<button class="key" data-key="${key}">${key}</button>`).join("")}</div>`).join("");
  return `<div class="keyboard">${letterRows}
    <div class="key-row">
      <button class="key wide" data-key="BACK">Erase</button>
      <button class="key wide" data-key="ENTER">Check word</button>
    </div></div>`;
}

function renderStage() {
  const pair = currentPair(round);
  const word = currentWord(round);
  const progress = Math.round((round.wordsSolved / totalWords(round)) * 100);
  const mirrorShown = round.side === "b" ? pair.a : "····";
  const mirrorCaption = round.side === "b"
    ? `${pair.a} flipped in the mirror. The second clue describes what it became.`
    : "Solve the first clue and this mirror will show your word flipped.";
  app.innerHTML = `
    <div class="hud">
      <span>Chapter ${round.chapterIndex + 1} · <strong>${esc(round.chapter.name)}</strong></span>
      <span>Pair <strong>${round.pairIndex + 1} of ${round.chapter.pairs.length}</strong></span>
      <span>Streak <strong>${round.streak}</strong></span>
      <span class="score">Score <strong>${round.score}</strong></span>
    </div>
    <div class="progress"><i style="width:${progress}%"></i></div>
    <section class="stage">
      <article class="clue-card">
        <p class="side-label">${round.side === "a" ? "Clue one — the front word" : "Clue two — the reflection"}</p>
        <p class="clue-text">“${esc(currentClue(round))}”</p>
        <p class="clue-note">${word.length} letters. ${round.side === "a"
          ? "Its mirror image is a different real word."
          : `It is ${pair.a} read backwards — but the clue must agree.`}</p>
      </article>
      <article class="mirror-card">
        <p class="side-label">The mirror</p>
        <p class="mirror-word">${mirrorShown}</p>
        <p class="mirror-caption">${mirrorCaption}</p>
      </article>
    </section>
    <div class="tiles ${shakeTiles ? "shake" : ""}">${tilesHtml()}</div>
    <p class="feedback ${feedback.kind}">${esc(feedback.text)}</p>
    <div class="controls">
      <button class="btn" id="check">Check word</button>
      <button class="btn secondary" id="hint" ${round.hintsUsed >= MAX_HINTS_PER_WORD ? "disabled" : ""}>
        Hint −${HINT_COST} (${MAX_HINTS_PER_WORD - round.hintsUsed} left)</button>
      <button class="btn secondary" id="quit">Chapters</button>
    </div>
    ${keyboardHtml()}`;
  shakeTiles = false;
  document.getElementById("check").addEventListener("click", checkWord);
  document.getElementById("hint").addEventListener("click", takeHint);
  document.getElementById("quit").addEventListener("click", renderCover);
  app.querySelectorAll("[data-key]").forEach((button) => {
    button.addEventListener("click", () => pressKey(button.dataset.key));
  });
}

function pressKey(key) {
  if (!round || round.finished) return;
  if (key === "ENTER") checkWord();
  else if (key === "BACK") { eraseLetter(round); renderStage(); }
  else { typeLetter(round, key); renderStage(); }
}

function takeHint() {
  const hint = useHint(round);
  feedback = hint
    ? { text: `Hint: letter ${hint.index + 1} is ${hint.letter}.`, kind: "" }
    : { text: "No hints left for this word.", kind: "bad" };
  renderStage();
}

function checkWord() {
  const result = submitGuess(round);
  if (!result.ok) {
    feedback = { text: result.message, kind: "bad" };
    shakeTiles = result.reason === "wrong";
    renderStage();
    return;
  }
  feedback = { text: `${result.message} +${result.gained} points.`, kind: "good" };
  if (result.chapterDone) renderEnd();
  else renderStage();
}

function renderEnd() {
  const stars = starRating(round);
  const best = chapterBest.get(round.chapterIndex) || 0;
  if (round.score > best) chapterBest.set(round.chapterIndex, round.score);
  const recap = round.chapter.pairs.map((pair) =>
    `<span><b>${pair.a}</b> ⇄ <i>${pair.b}</i></span>`).join("");
  const next = round.chapterIndex + 1 < CHAPTERS.length
    ? `<button class="btn" id="next">Next chapter: ${esc(CHAPTERS[round.chapterIndex + 1].name)}</button>`
    : `<button class="btn" id="next">Back to chapters</button>`;
  app.innerHTML = `
    <p class="eyebrow">Chapter ${round.chapterIndex + 1} complete</p>
    <h1 class="title" style="font-size:54px">${esc(round.chapter.name)} — solved</h1>
    <section class="end-card">
      <p class="stars">${"★".repeat(stars)}${"☆".repeat(3 - stars)}</p>
      <p class="end-score">Score <strong>${round.score}</strong></p>
      <p class="end-stats">${round.wordsSolved} words solved · best streak ${round.bestStreak} ·
        ${round.mistakes} mistake${round.mistakes === 1 ? "" : "s"}<br>
        Every pair below reads as its partner backwards — check ${round.chapter.pairs[0].a}:
        reversed it is ${reversed(round.chapter.pairs[0].a)}.</p>
      <div class="recap">${recap}</div>
      <div class="controls">${next}
        <button class="btn secondary" id="again">Replay chapter</button>
        <button class="btn secondary" id="home">All chapters</button>
      </div>
    </section>
    <p class="footer-note">Six chapters, ${TOTAL_PAIRS} mirror pairs, ${TOTAL_CLUES} clues.
      Finish them all and the mirror has shown you every word it knows.</p>`;
  document.getElementById("next").addEventListener("click", () => {
    if (round.chapterIndex + 1 < CHAPTERS.length) startChapter(round.chapterIndex + 1);
    else renderCover();
  });
  document.getElementById("again").addEventListener("click", () => startChapter(round.chapterIndex));
  document.getElementById("home").addEventListener("click", renderCover);
}

document.addEventListener("keydown", (event) => {
  if (!round || round.finished) return;
  if (event.key === "Enter") checkWord();
  else if (event.key === "Backspace") { eraseLetter(round); renderStage(); }
  else if (/^[a-zA-Z]$/.test(event.key)) { typeLetter(round, event.key); renderStage(); }
});

// First paint is the cover: title, the LIVE/EVIL flip, how to play,
// and the six chapters, so the rules are visible before any typing.
renderCover();
