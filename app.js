// Calm Down — client logic (Space v5 rebuild).
// Static, no server data, no external requests. One 10-second breathing
// clock drives the globe scale, the breathe label and the count digit from
// the same timestamp, so they can never drift apart. Statements come from
// a shuffled deck of 36: no repeats until all 36 have been shown, and
// never a repeat across a reshuffle boundary either.
'use strict';

const STATEMENTS = [
  "Nothing in this moment needs you to solve it right now.",
  "You've handled worse days than this one. This one ends too.",
  "One thing at a time. Just the next small step.",
  "This feeling is a wave. It will pass whether you fight it or not.",
  "You don't have to earn rest. You can just take it.",
  "You don't need to carry the whole day. Just this minute.",
  "Slow is allowed. Nothing good comes from rushing a tired mind.",
  "Breathe out longer than you breathe in. Let your shoulders drop.",
  "The list will still be there in five minutes. So will you, steadier.",
  "You are not behind. You are in the middle of a hard moment.",
  "Let the next breath be the only job you have.",
  "It doesn't all have to be decided today.",
  "You've survived every bad day so far. That's a perfect record.",
  "Put both feet on the floor. Feel how solid the ground is.",
  "This is uncomfortable, not dangerous. It will ease.",
  "You can pause without quitting.",
  "Nobody needs a perfect version of you right now.",
  "The pressure is real. So is your ability to get through it.",
  "Drink some water. Unclench your jaw. Start there.",
  "Thoughts are weather, not instructions.",
  "You don't have to answer everything immediately.",
  "Rest is not a reward for finishing. It's part of how you finish.",
  "One email. One call. One small thing. Then reassess.",
  "Your worth isn't measured by today's output.",
  "Let it be unfinished for a little while.",
  "The day is not ruined. It's just a rough patch in it.",
  "You have time to think before you respond.",
  "Soften your hands. Loosen your shoulders. Breathe again.",
  "Hard moments feel permanent. They never are.",
  "You can be kind to yourself and still get things done.",
  "Nothing about this minute requires you to be anywhere else.",
  "Step outside if you can. Fresh air counts as a plan.",
  "You don't need everyone's approval to take a break.",
  "This will look smaller tomorrow morning.",
  "Your body is asking for a slower pace. Listen to it.",
  "It's okay to do less today. Less is still something."
];

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const homeView = $('homeView');
const calmView = $('calmView');
const statementEl = $('statement');
const globe = $('globe');
const breatheLabel = $('breatheLabel');
const breatheCount = $('breatheCount');

// ---------- 480x480 stage fit ----------
function fit() {
  const scale = Math.min(window.innerWidth, window.innerHeight) / 480;
  stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
}
window.addEventListener('resize', fit);
fit();

// ---------- Statement deck (Fisher-Yates, no repeats) ----------
let deck = [];
let lastShown = -1;

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function nextIndex() {
  if (!deck.length) {
    deck = shuffle(STATEMENTS.map((_, i) => i));
    // Never repeat across a reshuffle boundary: if the first card of the
    // new deck is the statement just shown, swap it with the last card.
    if (deck[0] === lastShown && deck.length > 1) {
      [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
    }
  }
  lastShown = deck.shift();
  return lastShown;
}

function sizeClass(text) {
  if (text.length <= 36) return 'len-short';
  if (text.length <= 54) return 'len-mid';
  return 'len-long';
}

function setStatement(text) {
  statementEl.textContent = text;
  statementEl.classList.remove('len-short', 'len-mid', 'len-long');
  statementEl.classList.add(sizeClass(text));
}

let swapping = false;

function showNextStatement(instant) {
  const text = STATEMENTS[nextIndex()];
  if (instant) {
    setStatement(text);
    return;
  }
  if (swapping) return;
  swapping = true;
  statementEl.classList.add('swapping');
  window.setTimeout(() => {
    setStatement(text);
    statementEl.classList.remove('swapping');
    swapping = false;
  }, 280);
}

// ---------- Breathing globe: one rAF clock, 10,000 ms cycle ----------
const CYCLE_MS = 10000;
const HALF_MS = 5000;
let rafId = 0;
let breathStart = 0;

function tick(now) {
  const cycle = (now - breathStart) % CYCLE_MS;
  let scale, label, count;
  if (cycle < HALF_MS) {
    // Inhale: globe expands 0.68 -> 1.00, count 1..5.
    const phase = cycle;
    const eased = (1 - Math.cos(Math.PI * phase / HALF_MS)) / 2;
    scale = 0.68 + 0.32 * eased;
    label = 'breathe in';
    count = Math.floor(phase / 1000) + 1;
  } else {
    // Exhale: globe contracts 1.00 -> 0.68, count 5..1.
    const phase = cycle - HALF_MS;
    const eased = (1 - Math.cos(Math.PI * phase / HALF_MS)) / 2;
    scale = 1.00 - 0.32 * eased;
    label = 'breathe out';
    count = 5 - Math.floor(phase / 1000);
  }
  globe.style.transform = `scale(${scale.toFixed(4)})`;
  if (breatheLabel.textContent !== label) breatheLabel.textContent = label;
  const countText = String(count);
  if (breatheCount.textContent !== countText) breatheCount.textContent = countText;
  rafId = requestAnimationFrame(tick);
}

function startBreathing() {
  stopBreathing();
  // Initial state on entering calm: "breathe in" / "1", globe scale 0.68.
  breathStart = performance.now();
  globe.style.transform = 'scale(0.68)';
  breatheLabel.textContent = 'breathe in';
  breatheCount.textContent = '1';
  rafId = requestAnimationFrame(tick);
}

function stopBreathing() {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
}

// ---------- View switching (0.45 s cross-fade) ----------
function showCalm() {
  showNextStatement(true);
  calmView.classList.remove('is-gone', 'is-hidden');
  homeView.classList.add('is-hidden');
  window.setTimeout(() => homeView.classList.add('is-gone'), 480);
  startBreathing();
}

function showHome() {
  stopBreathing();
  homeView.classList.remove('is-gone', 'is-hidden');
  calmView.classList.add('is-hidden');
  window.setTimeout(() => calmView.classList.add('is-gone'), 480);
}

$('calmBtn').addEventListener('click', showCalm);

// Tapping anywhere on the calm view shows the next statement.
calmView.addEventListener('click', () => showNextStatement(false));

// "← Start" returns home and stops the clock — it must NOT also
// trigger a new statement, so it stops propagation.
$('startBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  showHome();
});

// ---------- Pause when the page is hidden ----------
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.body.classList.add('paused');
    stopBreathing();
  } else {
    document.body.classList.remove('paused');
    if (!calmView.classList.contains('is-gone')) startBreathing();
  }
});
