// Everything drawn on the 1280x720 canvas: the postcard table, the twin
// panels, rings on found differences, the HUD and the menu / win overlays.
// Buttons are declared here so drawing and hit-testing can never disagree.

import { circle, fillRR, line, rr } from './art.js';
import { LEVELS, SCENE_H, SCENE_W } from './scenes.js';
import { elapsed, formatTime, levelOf, score, stars } from './state.js';

export const VIEW = { width: 1280, height: 720 };
export const PANELS = [
  { x: 28, y: 104, w: SCENE_W, h: SCENE_H, label: 'ORIGINAL' },
  { x: 652, y: 104, w: SCENE_W, h: SCENE_H, label: 'THE TWIN' },
];

const INK = '#26313d';
const PAPER = '#f7ecd7';
const CORAL = '#e5534b';
const GOLD = '#e9a13b';
const TEAL = '#2e7d8c';
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = 'system-ui, -apple-system, "Segoe UI", sans-serif';

export function buttonsFor(state) {
  if (state.screen === 'menu') {
    return LEVELS.map((lv, i) => ({
      id: `level:${i}`,
      x: 104 + i * 356,
      y: 622,
      w: 336,
      h: 76,
      title: `${i + 1}. ${lv.name}`,
      sub: `${lv.diffs.length} differences${state.best[lv.id] ? ` · best ${formatTime(state.best[lv.id])}` : ''}`,
    }));
  }
  const buttons = [];
  if (state.screen === 'play') {
    buttons.push({ id: 'hint', x: 776, y: 628, w: 150, h: 52, title: `Hint (${state.hintsLeft})`, sub: 'H' });
  }
  if (state.screen === 'win') {
    const next = state.level < LEVELS.length - 1;
    buttons.push({
      id: next ? 'next' : 'menu',
      x: 756, y: 628, w: 172, h: 52,
      title: next ? 'Next postcard ▸' : 'All done! ▸',
      sub: 'Enter',
    });
  }
  buttons.push({ id: 'restart', x: 942, y: 628, w: 140, h: 52, title: 'Restart', sub: 'R' });
  buttons.push({ id: 'menu', x: 1096, y: 628, w: 140, h: 52, title: 'Postcards', sub: 'Esc' });
  return buttons;
}

function pill(ctx, x, y, label, value, accent = TEAL) {
  ctx.font = `600 13px ${SANS}`;
  const lw = ctx.measureText(label).width;
  ctx.font = `800 21px ${SANS}`;
  const vw = ctx.measureText(value).width;
  const w = lw + vw + 34;
  fillRR(ctx, x, y, w, 42, 21, 'rgba(255,252,244,0.94)');
  ctx.strokeStyle = 'rgba(38,49,61,0.14)';
  ctx.lineWidth = 1.5;
  rr(ctx, x, y, w, 42, 21);
  ctx.stroke();
  circle(ctx, x + 16, y + 21, 5, accent);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = `600 13px ${SANS}`;
  ctx.fillStyle = '#7a6a55';
  ctx.fillText(label, x + 27, y + 22);
  ctx.font = `800 21px ${SANS}`;
  ctx.fillStyle = INK;
  ctx.fillText(value, x + 31 + lw, y + 22);
  return w;
}

function drawPanel(ctx, state, panel, variant, t, now) {
  // postcard frame + shadow
  ctx.save();
  ctx.shadowColor = 'rgba(43,32,20,0.35)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  fillRR(ctx, panel.x - 8, panel.y - 8, panel.w + 16, panel.h + 16, 14, '#fffdf6');
  ctx.restore();
  ctx.save();
  rr(ctx, panel.x, panel.y, panel.w, panel.h, 8);
  ctx.clip();
  ctx.translate(panel.x, panel.y);
  levelOf(state).draw(ctx, variant, t);
  // found rings, mirrored on both panels
  const diffs = levelOf(state).diffs;
  diffs.forEach((d, i) => {
    if (!state.found.has(i)) return;
    const pulse = Math.max(0, 1 - (now - state.lastFindAt) / 450);
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 + pulse * 7, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 7;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.82 + pulse * 7, 0, Math.PI * 2);
    ctx.strokeStyle = CORAL;
    ctx.lineWidth = 4;
    ctx.stroke();
    // tick badge on the ring
    const bx = d.x + d.r * 0.58;
    const by = d.y - d.r * 0.58;
    circle(ctx, bx, by, 11, CORAL);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 5, by);
    ctx.lineTo(bx - 1.5, by + 4);
    ctx.lineTo(bx + 5.5, by - 4.5);
    ctx.stroke();
  });
  // hint ring
  if (state.screen === 'play' && state.hintId >= 0 && now < state.hintUntil) {
    const d = diffs[state.hintId];
    const r = d.r * 0.95 + Math.sin(now / 160) * 5;
    ctx.save();
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -now / 40;
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.restore();
  }
  // wrong-click marks
  for (const mark of state.wrong) {
    if (now > mark.until) continue;
    if ((mark.panel === 1) !== variant) continue;
    const a = Math.min(1, (mark.until - now) / 500);
    ctx.globalAlpha = a;
    line(ctx, mark.x - 13, mark.y - 13, mark.x + 13, mark.y + 13, CORAL, 6);
    line(ctx, mark.x + 13, mark.y - 13, mark.x - 13, mark.y + 13, CORAL, 6);
    ctx.globalAlpha = 1;
  }
  // hover mirror + keyboard reticle
  const focus = state.reticle.active ? state.reticle : state.hover;
  if (state.screen === 'play' && focus) {
    ctx.beginPath();
    ctx.arc(focus.x, focus.y, 26, 0, Math.PI * 2);
    ctx.strokeStyle = state.reticle.active ? 'rgba(38,49,61,0.85)' : 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    circle(ctx, focus.x, focus.y, 2.6, state.reticle.active ? INK : 'rgba(255,255,255,0.9)');
  }
  ctx.restore();
  // panel label tab
  ctx.font = `800 13px ${SANS}`;
  const tw = ctx.measureText(panel.label).width + 26;
  fillRR(ctx, panel.x + 14, panel.y - 17, tw, 26, 13, variant ? CORAL : TEAL);
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(panel.label, panel.x + 14 + tw / 2, panel.y - 3);
}

function drawButton(ctx, b, primary) {
  ctx.save();
  ctx.shadowColor = 'rgba(43,32,20,0.28)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  fillRR(ctx, b.x, b.y, b.w, b.h, 14, primary ? TEAL : '#fffdf6');
  ctx.restore();
  if (!primary) {
    ctx.strokeStyle = 'rgba(38,49,61,0.18)';
    ctx.lineWidth = 1.5;
    rr(ctx, b.x, b.y, b.w, b.h, 14);
    ctx.stroke();
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = primary ? '#fff' : INK;
  ctx.font = `800 ${b.h > 60 ? 23 : 20}px ${SANS}`;
  ctx.fillText(b.title, b.x + b.w / 2, b.y + b.h / 2 - (b.sub ? 11 : 0));
  if (b.sub) {
    ctx.font = `600 13.5px ${SANS}`;
    ctx.fillStyle = primary ? 'rgba(255,255,255,0.82)' : '#8a7a63';
    ctx.fillText(b.sub, b.x + b.w / 2, b.y + b.h / 2 + 15);
  }
}

export function draw(ctx, state, t, now) {
  // table-top backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, VIEW.height);
  bg.addColorStop(0, '#f3e5c8');
  bg.addColorStop(1, '#e8d3ab');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, VIEW.width, VIEW.height);
  ctx.fillStyle = 'rgba(160,120,70,0.10)';
  for (let x = 0; x < VIEW.width; x += 64) ctx.fillRect(x, 0, 2, VIEW.height);

  // header
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.font = `700 37px ${SERIF}`;
  ctx.fillText('Twice Upon a Postcard', 30, 40);
  ctx.font = `600 16.5px ${SANS}`;
  ctx.fillStyle = '#7a6a55';
  const sub = state.screen === 'menu'
    ? 'Two postcards, almost identical. Click every difference — on either picture.'
    : `${levelOf(state).name} · ${levelOf(state).place}`;
  ctx.fillText(sub, 32, 74);

  if (state.screen !== 'menu') {
    const total = levelOf(state).diffs.length;
    const remain = total - state.found.size;
    let x = 612;
    x += pill(ctx, x, 22, 'FOUND', `${state.found.size} of ${total}`, CORAL) + 10;
    x += pill(ctx, x, 22, 'REMAIN', `${remain}`, remain ? GOLD : '#3c9a5f') + 10;
    x += pill(ctx, x, 22, 'TIME', formatTime(elapsed(state, now)), TEAL) + 10;
    pill(ctx, x, 22, 'SCORE', `${score(state, now)}`, '#7d5ba6');
  } else {
    ctx.textAlign = 'right';
    ctx.font = `700 17px ${SANS}`;
    ctx.fillStyle = TEAL;
    ctx.fillText('3 postcards · 33 differences · hints if you get stuck', 1250, 42);
    ctx.font = `600 15px ${SANS}`;
    ctx.fillStyle = '#7a6a55';
    ctx.fillText('Pick a postcard below to start spotting.', 1250, 70);
  }

  drawPanel(ctx, state, PANELS[0], false, t, now);
  drawPanel(ctx, state, PANELS[1], true, t, now);

  // footer: progress dots + message (play/win), level cards (menu)
  if (state.screen !== 'menu') {
    const total = levelOf(state).diffs.length;
    for (let i = 0; i < total; i += 1) {
      const dx = 44 + i * 30;
      circle(ctx, dx, 640, 10, state.found.has(i) ? CORAL : 'rgba(255,253,246,0.9)');
      if (state.found.has(i)) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(dx - 4.5, 640);
        ctx.lineTo(dx - 1.2, 643.6);
        ctx.lineTo(dx + 5, 636.4);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(dx, 640, 10, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(38,49,61,0.22)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }
    ctx.textAlign = 'left';
    ctx.font = `700 19px ${SANS}`;
    ctx.fillStyle = INK;
    const msg = now < state.messageUntil ? state.message
      : `${state.found.size} of ${total} found · ${total - state.found.size} remain · ${state.mistakes} mistake${state.mistakes === 1 ? '' : 's'}`;
    ctx.fillText(msg, 32, 678);
    ctx.font = `600 13.5px ${SANS}`;
    ctx.fillStyle = '#8a7a63';
    ctx.fillText('Click either picture · H hint · R restart · arrows + Enter also work · M sound', 32, 703);
  }

  const buttons = buttonsFor(state);
  buttons.forEach((b, i) => drawButton(ctx, b, i === 0));

  if (state.screen === 'win') {
    // celebration card over the seam between the twins
    const cw = 460;
    const ch = 196;
    const cx = (VIEW.width - cw) / 2;
    const cy = 262;
    ctx.save();
    ctx.shadowColor = 'rgba(43,32,20,0.4)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 8;
    fillRR(ctx, cx, cy, cw, ch, 20, 'rgba(255,253,246,0.97)');
    ctx.restore();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    rr(ctx, cx, cy, cw, ch, 20);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = INK;
    ctx.font = `700 36px ${SERIF}`;
    ctx.fillText('Postcard complete!', VIEW.width / 2, cy + 44);
    const starCount = stars(state, now);
    ctx.font = '34px sans-serif';
    for (let i = 0; i < 3; i += 1) {
      ctx.fillStyle = i < starCount ? GOLD : 'rgba(38,49,61,0.18)';
      ctx.fillText('★', VIEW.width / 2 + (i - 1) * 44, cy + 90);
    }
    ctx.font = `600 18px ${SANS}`;
    ctx.fillStyle = '#5d4f3d';
    ctx.fillText(
      `${levelOf(state).diffs.length} of ${levelOf(state).diffs.length} found in ${formatTime(elapsed(state, now))} · ${state.mistakes} mistakes · ${state.hintsUsed} hints`,
      VIEW.width / 2, cy + 128,
    );
    ctx.font = `800 21px ${SANS}`;
    ctx.fillStyle = TEAL;
    ctx.fillText(`Score ${score(state, now)}`, VIEW.width / 2, cy + 162);
  }
}
