// Screenshot staging behind ?shot=start|play|hint|end. Each scene puts the
// real game state where a player would actually be — differences genuinely
// found, a hint genuinely ringing, a postcard genuinely completed — so the
// screenshots are honest renders of play, frozen at a fixed clock.

import { startLevel, toMenu } from './state.js';

export const SHOT_NOW = 100000;
export const SHOT_T = 1.7;

export function stageShot(state, name) {
  if (name === 'play') {
    startLevel(state, 0, SHOT_NOW - 74000);
    state.found = new Set([0, 3, 6, 9]); // cloud, roof, cat, buoy
    state.mistakes = 1;
    state.frozenElapsed = 74;
    state.lastFindAt = SHOT_NOW - 10000;
    state.message = "Found the cat's coat! 6 to go.";
    state.messageUntil = SHOT_NOW + 60000;
    return true;
  }
  if (name === 'hint') {
    startLevel(state, 1, SHOT_NOW - 96000);
    state.found = new Set([0, 2, 7]); // awning, clock, bread sign
    state.mistakes = 2;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.hintId = 3; // a bunting flag
    state.hintUntil = SHOT_NOW + 60000;
    state.frozenElapsed = 96;
    state.lastFindAt = SHOT_NOW - 10000;
    state.message = 'A gold ring is circling one difference… (−50)';
    state.messageUntil = SHOT_NOW + 60000;
    return true;
  }
  if (name === 'end') {
    startLevel(state, 2, SHOT_NOW - 188000);
    state.found = new Set(state.level === 2 ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : []);
    state.mistakes = 2;
    state.hintsLeft = 2;
    state.hintsUsed = 1;
    state.frozenElapsed = 188;
    state.lastFindAt = SHOT_NOW - 10000;
    state.screen = 'win';
    state.message = 'Every difference found!';
    state.messageUntil = SHOT_NOW + 60000;
    return true;
  }
  // start (and anything unknown): the postcard picker over the harbour twins
  toMenu(state);
  state.level = 0;
  return name === 'start';
}
