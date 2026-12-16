// Game rules and state: levels, found differences, mistakes, hints, timing
// and score. Rendering and input live elsewhere; this file only decides
// what a click means.

import { LEVELS } from './scenes.js';

export const HINTS_PER_LEVEL = 3;
const BEST_KEY = 'twice-upon-a-postcard.best';

export function createState() {
  return {
    screen: 'menu', // menu | play | win
    level: 0,
    found: new Set(),
    mistakes: 0,
    hintsLeft: HINTS_PER_LEVEL,
    hintsUsed: 0,
    hintId: -1,
    hintUntil: 0,
    wrong: [], // {x, y, panel, until} scene coords
    message: '',
    messageUntil: 0,
    startedAt: 0,
    frozenElapsed: null, // set for screenshot staging / win screen
    hover: null, // {x, y} scene coords, mirrored on both panels
    reticle: { x: 300, y: 250, active: false },
    muted: false,
    best: loadBest(),
    lastFindAt: 0,
  };
}

function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveBest(state) {
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(state.best));
  } catch {
    /* storage is a nicety, never a requirement */
  }
}

export function levelOf(state) {
  return LEVELS[state.level];
}

export function elapsed(state, now) {
  if (state.frozenElapsed !== null) return state.frozenElapsed;
  if (state.screen !== 'play') return 0;
  return Math.max(0, (now - state.startedAt) / 1000);
}

export function score(state, now) {
  const base = state.found.size * 100 - state.mistakes * 25 - state.hintsUsed * 50;
  if (state.screen !== 'win') return Math.max(0, base);
  const timeBonus = Math.max(0, 300 - Math.floor(elapsed(state, now)) * 2);
  return Math.max(0, base + timeBonus);
}

export function startLevel(state, index, now) {
  state.level = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.screen = 'play';
  state.found = new Set();
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_LEVEL;
  state.hintsUsed = 0;
  state.hintId = -1;
  state.wrong = [];
  state.frozenElapsed = null;
  state.startedAt = now;
  state.message = `${levelOf(state).name}: ${levelOf(state).diffs.length} differences hide between the twins.`;
  state.messageUntil = now + 4200;
  state.reticle = { x: 300, y: 250, active: false };
}

export function toMenu(state) {
  state.screen = 'menu';
  state.found = new Set();
  state.hintId = -1;
  state.wrong = [];
  state.frozenElapsed = null;
  state.message = '';
}

/** A click at scene coordinates (x, y) on either panel. Returns an event name. */
export function clickScene(state, x, y, panel, now) {
  if (state.screen !== 'play') return null;
  const diffs = levelOf(state).diffs;
  // Nearest unfound difference whose ring contains the click wins, so
  // neighbouring differences never steal each other's clicks.
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best === -1) {
    // Clicking an already-found ring is not a mistake.
    const already = diffs.some((d, i) => state.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r);
    if (already) {
      state.message = 'Already circled — keep hunting.';
      state.messageUntil = now + 1800;
      return 'already';
    }
    state.mistakes += 1;
    state.wrong.push({ x, y, panel, until: now + 900 });
    state.message = 'Not there — that bit matches. (−25)';
    state.messageUntil = now + 2000;
    return 'wrong';
  }
  state.found.add(best);
  state.lastFindAt = now;
  if (state.hintId === best) state.hintId = -1;
  const remain = diffs.length - state.found.size;
  if (remain === 0) {
    state.frozenElapsed = elapsed(state, now);
    state.screen = 'win';
    const id = levelOf(state).id;
    const secs = Math.round(state.frozenElapsed);
    if (!state.best[id] || secs < state.best[id]) {
      state.best[id] = secs;
      saveBest(state);
    }
    state.message = 'Every difference found!';
    return 'win';
  }
  state.message = `Found ${diffs[best].label}! ${remain} to go.`;
  state.messageUntil = now + 2600;
  return 'found';
}

export function useHint(state, now) {
  if (state.screen !== 'play') return null;
  if (state.hintsLeft <= 0) {
    state.message = 'No hints left on this postcard.';
    state.messageUntil = now + 2000;
    return 'none';
  }
  const remaining = levelOf(state).diffs
    .map((d, i) => i)
    .filter((i) => !state.found.has(i));
  if (!remaining.length) return null;
  // Hint the difference the player has been closest to overlooking longest:
  // simply the first remaining in a shuffled-by-level order.
  const pick = remaining[(state.hintsUsed * 3 + state.level) % remaining.length];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.hintId = pick;
  state.hintUntil = now + 3500;
  state.message = 'A gold ring is circling one difference… (−50)';
  state.messageUntil = now + 2600;
  return 'hint';
}

export function stars(state, now) {
  const secs = elapsed(state, now);
  let n = 3;
  if (state.mistakes > 2 || state.hintsUsed > 1) n -= 1;
  if (state.mistakes > 5 || state.hintsUsed > 2 || secs > 300) n -= 1;
  return Math.max(1, n);
}

export function formatTime(secs) {
  const s = Math.floor(secs);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
