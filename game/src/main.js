// Boot, input and the render loop. The canvas is a fixed 1280x720 logical
// stage scaled to the window; clicks are mapped back into stage coordinates,
// then into scene coordinates for whichever twin was clicked.

import { playSound } from './audio.js';
import { PANELS, VIEW, buttonsFor, draw } from './render.js';
import { SHOT_NOW, SHOT_T, stageShot } from './shots.js';
import { clickScene, createState, startLevel, toMenu, useHint } from './state.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createState();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
const staged = shot ? stageShot(state, shot) : false;

function announce() {
  status.textContent = state.message || 'Twice Upon a Postcard';
}

function act(id, now) {
  if (id.startsWith('level:')) {
    startLevel(state, Number(id.slice(6)), now);
    playSound('click', state.muted);
  } else if (id === 'hint') {
    const ev = useHint(state, now);
    if (ev === 'hint') playSound('hint', state.muted);
  } else if (id === 'restart') {
    startLevel(state, state.level, now);
    playSound('click', state.muted);
  } else if (id === 'next') {
    startLevel(state, state.level + 1, now);
    playSound('click', state.muted);
  } else if (id === 'menu') {
    toMenu(state);
    playSound('click', state.muted);
  }
  announce();
}

function stagePoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW.width,
    y: ((event.clientY - rect.top) / rect.height) * VIEW.height,
  };
}

canvas.addEventListener('pointermove', (event) => {
  const p = stagePoint(event);
  const panel = PANELS.findIndex(
    (pn) => p.x >= pn.x && p.x <= pn.x + pn.w && p.y >= pn.y && p.y <= pn.y + pn.h,
  );
  state.hover = panel === -1
    ? null
    : { x: p.x - PANELS[panel].x, y: p.y - PANELS[panel].y };
  if (state.hover) state.reticle.active = false;
});

canvas.addEventListener('pointerdown', (event) => {
  const now = performance.now();
  const p = stagePoint(event);
  const button = buttonsFor(state).find(
    (b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h,
  );
  if (button) {
    act(button.id, now);
    return;
  }
  const panel = PANELS.findIndex(
    (pn) => p.x >= pn.x && p.x <= pn.x + pn.w && p.y >= pn.y && p.y <= pn.y + pn.h,
  );
  if (panel === -1 || state.screen !== 'play') return;
  const ev = clickScene(state, p.x - PANELS[panel].x, p.y - PANELS[panel].y, panel, now);
  if (ev === 'found') playSound('found', state.muted);
  else if (ev === 'wrong') playSound('wrong', state.muted);
  else if (ev === 'win') playSound('win', state.muted);
  announce();
});

window.addEventListener('keydown', (event) => {
  const now = performance.now();
  const key = event.key.toLowerCase();
  if (key === 'm') {
    state.muted = !state.muted;
    state.message = state.muted ? 'Sound off.' : 'Sound on.';
    state.messageUntil = now + 1500;
    return;
  }
  if (state.screen === 'menu') {
    if (['1', '2', '3'].includes(key)) act(`level:${Number(key) - 1}`, now);
    else if (key === 'enter' || key === ' ') act('level:0', now);
    return;
  }
  if (key === 'h') act('hint', now);
  else if (key === 'r') act('restart', now);
  else if (key === 'escape') act('menu', now);
  else if (key === 'enter' && state.screen === 'win') act('next', now);
  else if (key.startsWith('arrow')) {
    event.preventDefault();
    const step = event.shiftKey ? 42 : 14;
    const r = state.reticle;
    r.active = true;
    if (key === 'arrowleft') r.x = Math.max(8, r.x - step);
    if (key === 'arrowright') r.x = Math.min(592, r.x + step);
    if (key === 'arrowup') r.y = Math.max(8, r.y - step);
    if (key === 'arrowdown') r.y = Math.min(492, r.y + step);
  } else if ((key === 'enter' || key === ' ') && state.reticle.active && state.screen === 'play') {
    event.preventDefault();
    const ev = clickScene(state, state.reticle.x, state.reticle.y, 0, now);
    if (ev === 'found') playSound('found', state.muted);
    else if (ev === 'wrong') playSound('wrong', state.muted);
    else if (ev === 'win') playSound('win', state.muted);
    announce();
  }
});

function frame(now) {
  if (staged) {
    draw(ctx, state, SHOT_T, SHOT_NOW);
    return; // one frozen, deterministic frame for screenshots
  }
  draw(ctx, state, now / 1000, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
announce();
