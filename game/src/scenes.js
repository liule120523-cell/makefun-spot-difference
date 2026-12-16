// The three postcards. Each scene is painted twice from the same code: the
// left panel with variant=false, the right with variant=true. Every place
// where the painting branches on `v` is one listed difference, and the diff
// coordinates are in scene space (600x500) so clicks and rings line up.

import {
  barrel, bird, bunting, cat, circle, cloud, crate, ellipse, fillRR,
  flowers, house, lampPost, line, poly, signBoard, sky, stars, tree,
} from './art.js';

export const SCENE_W = 600;
export const SCENE_H = 500;

/* ---------------- Level 1: Harbor Morning ---------------- */

function drawHarbor(ctx, v, t) {
  sky(ctx, SCENE_W, SCENE_H, [[0, '#7ec8e8'], [0.45, '#bfe6f2'], [0.72, '#fdeecb'], [1, '#fdeecb']]);
  // sun with soft rays
  const sunG = ctx.createRadialGradient(86, 74, 8, 86, 74, 86);
  sunG.addColorStop(0, 'rgba(255,224,130,0.95)');
  sunG.addColorStop(1, 'rgba(255,224,130,0)');
  ctx.fillStyle = sunG;
  ctx.fillRect(0, 0, 190, 175);
  circle(ctx, 86, 74, 30, '#ffd968');
  circle(ctx, 86, 74, 24, '#ffe79a');
  cloud(ctx, 215, 62, 0.95);
  cloud(ctx, 345, 96, 0.7, 'rgba(255,255,255,0.85)');
  if (!v) cloud(ctx, 438, 54, 0.62); // DIFF 1: small cloud vanishes
  bird(ctx, 268, 122, 1);
  bird(ctx, 398, 132, 0.8);
  if (v) bird(ctx, 312, 92, 0.9); // DIFF 2: an extra gull
  // distant headland
  poly(ctx, [[0, 300], [120, 238], [255, 282], [380, 246], [600, 300], [600, 360], [0, 360]], '#8fb8a8');
  poly(ctx, [[0, 322], [170, 272], [340, 308], [600, 322], [600, 360], [0, 360]], '#74a78f');
  // harbour houses on the quay (ground line y=352)
  house(ctx, 16, 352, 106, 112, '#f6c177', '#c65d4e', {
    door: '#7a4a34', shutters: '#3e7d74', lit: v ? [] : [0], // DIFF 5: lit window goes dark
  });
  house(ctx, 136, 352, 96, 138, '#a8d8c8', v ? '#7d5ba6' : '#2e7d8c', { // DIFF 4: roof colour
    chimney: true, door: '#33566b', flowerBox: true,
  });
  house(ctx, 246, 352, 112, 102, '#f2e3c6', '#b85c48', {
    door: '#8c4a3a', shutters: '#c98a3d', lit: [1, 3],
  });
  signBoard(ctx, 262, 292, 80, 26, v ? 'FISH · 1' : 'FISH · 7', '#33566b', '#ffe9c4', 16); // DIFF 8
  // lighthouse
  poly(ctx, [[512, 352], [522, 196], [548, 196], [558, 352]], '#f7f3ea');
  poly(ctx, [[518, 262], [552, 262], [555, 300], [515, 300]], '#d95f4b');
  poly(ctx, [[521, 208], [549, 208], [551, 238], [519, 238]], '#d95f4b');
  fillRR(ctx, 524, 318, 22, 34, 9, '#33566b');
  fillRR(ctx, 518, 176, 34, 22, 3, '#33566b');
  circle(ctx, 535, 187, 8, v ? '#5b7183' : '#ffd968'); // DIFF 3: lamp lit / dark
  poly(ctx, [[514, 176], [535, 158], [556, 176]], '#b8452f');
  circle(ctx, 535, 155, 4, '#b8452f');
  // quay
  ctx.fillStyle = '#c9b18c';
  ctx.fillRect(0, 352, SCENE_W, 34);
  ctx.fillStyle = 'rgba(120,90,55,0.35)';
  for (let x = 8; x < SCENE_W; x += 46) ctx.fillRect(x, 352, 3, 34);
  ctx.fillRect(0, 352, SCENE_W, 4);
  lampPost(ctx, 378, 356, 0.92);
  lampPost(ctx, 478, 356, 0.92);
  bunting(ctx, 378, 268, 478, 268, ['#e85d75', '#f4a259', '#57b877', '#4f9db8', '#f7d154', '#e85d75'], 22, t);
  crate(ctx, 384, 356, 0.95, '#e85d75');
  crate(ctx, 428, 356, 0.8);
  barrel(ctx, 468, 358, 0.85);
  cat(ctx, 405, 324, 0.92, v ? '#8d99ae' : '#e8913a'); // DIFF 7: cat's coat
  // water
  const wg = ctx.createLinearGradient(0, 386, 0, 500);
  wg.addColorStop(0, '#4f9db8');
  wg.addColorStop(1, '#2e6f8e');
  ctx.fillStyle = wg;
  ctx.fillRect(0, 386, SCENE_W, 114);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2.4;
  for (let row = 0; row < 4; row += 1) {
    for (let i = 0; i < 9; i += 1) {
      const wx = ((i * 73 + row * 31 + Math.sin(t * 1.4 + row) * 6) % 620) - 10;
      const wy = 402 + row * 25;
      ctx.beginPath();
      ctx.arc(wx, wy, 13, Math.PI * 1.08, Math.PI * 1.55);
      ctx.stroke();
    }
  }
  // sailboat 1
  sailboat(ctx, 148, 452, 1.05, v ? '#7d5ba6' : '#e85d75', '#f7f3ea', t); // DIFF 6: sail stripe
  // sailboat 2 with pennant
  sailboat(ctx, 392, 466, 0.78, '#2e7d8c', '#fdf3d8', t + 2);
  const wave = Math.sin(t * 3) * 3;
  poly(ctx, [[392, 402], [392, 418], [414, 410 + wave]], v ? '#57b877' : '#e5534b'); // DIFF 9: pennant
  // rowboat
  poly(ctx, [[252, 468], [322, 468], [308, 486], [264, 486]], '#8a5a36');
  fillRR(ctx, 258, 462, 58, 8, 3, '#a9713f');
  line(ctx, 292, 466, 330, 446, '#6b4632', 4);
  // buoy
  ellipse(ctx, 528, 466, 17, 6, 'rgba(255,255,255,0.45)');
  poly(ctx, [[514, 466], [542, 466], [536, 446], [520, 446]], v ? '#3c9a5f' : '#e5534b'); // DIFF 10
  fillRR(ctx, 517, 454, 22, 6, 2, '#f7f3ea');
  circle(ctx, 528, 442, 5, '#f4c95d');
}

function sailboat(ctx, x, y, s, stripe, sail, t) {
  const bob = Math.sin(t * 1.6 + x) * 2.4;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s, s);
  ellipse(ctx, 0, 16, 52, 7, 'rgba(255,255,255,0.35)');
  line(ctx, 0, -78, 0, 8, '#6b4632', 4);
  poly(ctx, [[4, -76], [4, -8], [44, -8]], sail);
  poly(ctx, [[4, -52], [4, -34], [30, -34], [34, -52]], stripe);
  poly(ctx, [[-4, -70], [-4, -8], [-36, -8]], '#fdf3d8');
  poly(ctx, [[-46, 2], [48, 2], [36, 20], [-34, 20]], '#b8452f');
  fillRR(ctx, -48, -3, 98, 8, 3, '#8c4a3a');
  circle(ctx, -18, 11, 4.5, '#f7f3ea');
  circle(ctx, 4, 11, 4.5, '#f7f3ea');
  circle(ctx, 26, 11, 4.5, '#f7f3ea');
  ctx.restore();
}

/* ---------------- Level 2: Market Lane ---------------- */

function stall(ctx, x, y, w, awningA, awningB) {
  // counter
  fillRR(ctx, x, y - 52, w, 52, 4, '#8a5a36');
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  for (let i = 1; i < 4; i += 1) ctx.fillRect(x + (w / 4) * i, y - 52, 3, 52);
  fillRR(ctx, x - 6, y - 60, w + 12, 10, 3, '#a9713f');
  line(ctx, x + 8, y - 58, x + 8, y - 128, '#6b4632', 6);
  line(ctx, x + w - 8, y - 58, x + w - 8, y - 128, '#6b4632', 6);
  // striped awning with scalloped edge
  for (let i = 0; i < 7; i += 1) {
    const ax = x - 12 + ((w + 24) / 7) * i;
    poly(ctx, [[ax, y - 126], [ax + (w + 24) / 7, y - 126], [ax + (w + 24) / 7 + 4, y - 94], [ax + 4, y - 94]],
      i % 2 ? awningB : awningA);
    circle(ctx, ax + (w + 24) / 14 + 4, y - 94, (w + 24) / 14, i % 2 ? awningB : awningA);
  }
}

function drawMarket(ctx, v, t) {
  sky(ctx, SCENE_W, SCENE_H, [[0, '#8ec9e8'], [0.5, '#cdeef5'], [0.78, '#fdeed3'], [1, '#fdeed3']]);
  circle(ctx, 540, 62, 26, '#ffd968');
  cloud(ctx, 110, 56, 0.85);
  cloud(ctx, 420, 44, 0.65, 'rgba(255,255,255,0.85)');
  // back buildings
  house(ctx, -14, 420, 128, 196, '#f2c9a0', '#b85c48', {
    shutters: v ? '#7d5ba6' : '#3e7d74', // DIFF 10: shutter colour
    windows: [[0.32, 0.78], [0.72, 0.78], [0.32, 0.52], [0.72, 0.52]], door: '#7a4a34',
  });
  house(ctx, 452, 420, 140, 210, '#f6e3c2', '#8c5a72', {
    chimney: true, flowerBox: true,
    windows: [[0.28, 0.8], [0.68, 0.8], [0.28, 0.55], [0.68, 0.55]], door: '#5b3a2e',
  });
  if (!v) { // DIFF 12->11: chimney smoke
    circle(ctx, 556, 158, 9, 'rgba(255,255,255,0.8)');
    circle(ctx, 566, 140, 12, 'rgba(255,255,255,0.65)');
    circle(ctx, 580, 120, 15, 'rgba(255,255,255,0.5)');
  }
  // clock tower centre-back
  fillRR(ctx, 262, 150, 76, 270, 4, '#e8d3ae');
  ctx.fillStyle = 'rgba(140,100,60,0.25)';
  for (let y = 190; y < 410; y += 34) ctx.fillRect(262, y, 76, 3);
  poly(ctx, [[254, 152], [300, 92], [346, 152]], '#3e7d74');
  circle(ctx, 300, 88, 6, '#f4c95d');
  line(ctx, 300, 88, 300, 66, '#33566b', 3);
  poly(ctx, [[300, 66], [300, 80], [320, 73 + Math.sin(t * 3) * 2]], '#e85d75');
  circle(ctx, 300, 196, 30, '#fff7e8');
  ctx.beginPath(); ctx.arc(300, 196, 30, 0, Math.PI * 2);
  ctx.strokeStyle = '#8a5a36'; ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 300 + Math.sin(a) * 23, 196 - Math.cos(a) * 23, 2, '#8a5a36');
  }
  // DIFF 3: clock hands (10:10 vs 4:35)
  const hourA = (v ? 4.58 : 10.17) / 12 * Math.PI * 2;
  const minA = (v ? 35 : 10) / 60 * Math.PI * 2;
  line(ctx, 300, 196, 300 + Math.sin(hourA) * 15, 196 - Math.cos(hourA) * 15, '#33566b', 5);
  line(ctx, 300, 196, 300 + Math.sin(minA) * 22, 196 - Math.cos(minA) * 22, '#33566b', 3.4);
  circle(ctx, 300, 196, 3.6, '#b8452f');
  fillRR(ctx, 284, 356, 32, 64, 14, '#6b4632');
  // street
  ctx.fillStyle = '#d9c39a';
  ctx.fillRect(0, 420, SCENE_W, 80);
  ctx.fillStyle = 'rgba(140,105,65,0.35)';
  for (let row = 0; row < 3; row += 1) {
    for (let i = 0; i < 10; i += 1) {
      ellipse(ctx, 30 + i * 62 + (row % 2) * 28, 438 + row * 24, 24, 7, 'rgba(140,105,65,0.22)');
    }
  }
  // bunting across the lane; DIFF 4: one flag's colour
  const flags = ['#e85d75', '#f4a259', '#57b877', '#4f9db8', '#f7d154', '#e85d75', '#57b877', '#f4a259', '#4f9db8'];
  if (v) flags[6] = '#7d5ba6';
  bunting(ctx, 96, 196, 504, 196, flags, 40, t);
  lampPost(ctx, 96, 424, 0.95);
  lampPost(ctx, 504, 424, 0.95);
  // fruit stall (left); DIFF 1: awning stripes
  stall(ctx, 34, 424, 168, v ? '#3e7d74' : '#e85d75', '#fff3e0');
  crate(ctx, 46, 372, 1.0, v ? '#8fce62' : '#e5534b'); // DIFF 2: apples ripen green
  crate(ctx, 98, 372, 1.0, '#f49c3d');
  crate(ctx, 150, 372, 1.0, '#f7d154');
  crate(ctx, 70, 424, 0.9, '#b565a7');
  barrel(ctx, 222, 426, 0.9);
  cat(ctx, 222, 386, 0.85, v ? '#4a4e69' : '#e8913a', -1); // DIFF 9: cat's coat
  // flower cart (centre)
  fillRR(ctx, 252, 382, 96, 16, 4, '#7a4a34');
  circle(ctx, 268, 412, 13, '#5b3a2e'); circle(ctx, 268, 412, 5, '#c9b18c');
  circle(ctx, 332, 412, 13, '#5b3a2e'); circle(ctx, 332, 412, 5, '#c9b18c');
  flowers(ctx, 258, 384, 6, ['#e85d75', '#f4a259', '#b565a7'], 15);
  flowers(ctx, 264, 368, 5, ['#f7d154', '#e85d75', '#57b877'], 15);
  // bread stall (right)
  stall(ctx, 398, 424, 168, '#f4a259', '#fff3e0');
  signBoard(ctx, 440, 300, 84, 27, v ? 'BREAD 1' : 'BREAD 7', '#7a4a34', '#ffe9c4', 16); // DIFF 8
  // loaves on the counter; DIFF 7: one loaf missing
  const loaves = v ? [0, 1, 3] : [0, 1, 2, 3];
  for (const i of loaves) {
    const lx = 424 + i * 36;
    ellipse(ctx, lx, 358, 17, 10, '#d99a4e');
    ctx.strokeStyle = 'rgba(122,74,52,0.7)'; ctx.lineWidth = 2;
    for (let sLine = -1; sLine <= 1; sLine += 1) {
      ctx.beginPath(); ctx.moveTo(lx + sLine * 8 - 3, 352); ctx.lineTo(lx + sLine * 8 + 3, 358); ctx.stroke();
    }
  }
  crate(ctx, 416, 424, 0.9, '#e8b04b');
  // bicycle leaning by the flower cart; DIFF 6: basket of flowers
  const bx = 150; const by = 472;
  ctx.strokeStyle = v ? '#b8452f' : '#2e7d8c';
  ctx.lineWidth = 4;
  for (const wx of [bx - 34, bx + 36]) {
    ctx.beginPath(); ctx.arc(wx, by, 21, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, wx, by, 3.4, '#33566b');
  }
  line(ctx, bx - 34, by, bx - 4, by - 30, v ? '#b8452f' : '#2e7d8c', 4);
  line(ctx, bx - 4, by - 30, bx + 36, by, v ? '#b8452f' : '#2e7d8c', 4);
  line(ctx, bx - 4, by - 30, bx + 2, by, v ? '#b8452f' : '#2e7d8c', 4);
  line(ctx, bx - 12, by - 38, bx + 2, by - 38, '#5b3a2e', 5); // saddle
  line(ctx, bx + 30, by - 34, bx + 40, by - 40, '#33566b', 4); // handlebar
  if (!v) {
    fillRR(ctx, bx + 34, by - 34, 26, 20, 3, '#a9713f');
    flowers(ctx, bx + 38, by - 32, 3, ['#e85d75', '#f7d154'], 8);
  }
  // pigeons; DIFF 5: an extra pigeon
  pigeon(ctx, 452, 478, 1);
  pigeon(ctx, 486, 486, 0.85);
  if (v) pigeon(ctx, 520, 474, 0.95);
}

function pigeon(ctx, x, y, s) {
  ellipse(ctx, x, y - 8 * s, 13 * s, 9 * s, '#9aa7b8');
  poly(ctx, [[x - 12 * s, y - 12 * s], [x - 26 * s, y - 18 * s], [x - 20 * s, y - 4 * s]], '#7d8ca3');
  circle(ctx, x + 12 * s, y - 16 * s, 6.5 * s, '#6b7f9e');
  poly(ctx, [[x + 18 * s, y - 16 * s], [x + 25 * s, y - 14 * s], [x + 18 * s, y - 12 * s]], '#f4a259');
  circle(ctx, x + 13 * s, y - 18 * s, 1.7 * s, '#26313d');
  line(ctx, x - 2 * s, y, x - 2 * s, y + 5 * s, '#d96a7b', 2);
  line(ctx, x + 5 * s, y, x + 5 * s, y + 5 * s, '#d96a7b', 2);
}

/* ---------------- Level 3: Observatory Hill ---------------- */

function pine(ctx, x, y, s, dark = '#1e4d3a') {
  fillRR(ctx, x - 4 * s, y - 26 * s, 8 * s, 28 * s, 3, '#4a3226');
  poly(ctx, [[x - 30 * s, y - 22 * s], [x, y - 86 * s], [x + 30 * s, y - 22 * s]], dark);
  poly(ctx, [[x - 24 * s, y - 52 * s], [x, y - 108 * s], [x + 24 * s, y - 52 * s]], dark);
  poly(ctx, [[x - 17 * s, y - 80 * s], [x, y - 128 * s], [x + 17 * s, y - 80 * s]], dark);
}

function drawHill(ctx, v, t) {
  sky(ctx, SCENE_W, SCENE_H, [[0, '#141c3a'], [0.55, '#26355e'], [0.8, '#4a4a72'], [1, '#4a4a72']]);
  stars(ctx, SCENE_W, 300, 11, 110);
  // a bright constellation; DIFF 2: its middle star
  const cons = [[96, 66], [132, 92], [168, 78], [204, 104], [240, 88]];
  ctx.strokeStyle = 'rgba(255,246,216,0.4)'; ctx.lineWidth = 1.4;
  ctx.beginPath();
  cons.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.stroke();
  cons.forEach(([x, y], i) => {
    if (i === 2 && v) return;
    circle(ctx, x, y, i === 2 ? 4.4 : 3, '#fff6d8');
  });
  // moon; DIFF 1: full vs crescent
  const mg = ctx.createRadialGradient(508, 74, 10, 508, 74, 80);
  mg.addColorStop(0, 'rgba(255,240,190,0.55)');
  mg.addColorStop(1, 'rgba(255,240,190,0)');
  ctx.fillStyle = mg;
  ctx.fillRect(420, 0, 180, 165);
  circle(ctx, 508, 74, 31, '#f7ead0');
  circle(ctx, 496, 64, 6, 'rgba(200,180,150,0.5)');
  circle(ctx, 518, 86, 8, 'rgba(200,180,150,0.45)');
  circle(ctx, 522, 58, 4.5, 'rgba(200,180,150,0.5)');
  if (v) circle(ctx, 528, 62, 27, '#1a2447');
  // hills
  poly(ctx, [[0, 330], [150, 268], [330, 312], [600, 262], [600, 500], [0, 500]], '#2c4a4a');
  poly(ctx, [[0, 396], [190, 344], [410, 384], [600, 352], [600, 500], [0, 500]], '#22403a');
  ctx.fillStyle = '#1b352f';
  ctx.fillRect(0, 452, SCENE_W, 48);
  pine(ctx, 36, 392, 1.15);
  pine(ctx, 566, 386, 1.3);
  pine(ctx, 522, 404, 0.9);
  pine(ctx, 250, 372, 0.75, '#26503e');
  // cabin (left)
  house(ctx, 66, 420, 116, 104, '#7a5240', '#4a3226', {
    chimney: true, door: '#3d2a20',
    windows: [[0.24, 0.55], [0.76, 0.55], [0.5, 0.82]],
    lit: v ? [1, 2] : [0, 1, 2], // DIFF 3: one window dark
  });
  if (!v) { // DIFF 4: chimney smoke
    circle(ctx, 152, 268, 8, 'rgba(230,235,245,0.55)');
    circle(ctx, 162, 250, 11, 'rgba(230,235,245,0.4)');
    circle(ctx, 176, 230, 14, 'rgba(230,235,245,0.28)');
  }
  signBoard(ctx, 10, 436, 78, 26, v ? 'CAMP 1' : 'CAMP 7', '#3d2a20', '#ffe9c4', 14); // DIFF 12
  // owl on a branch; DIFF 8: eyes open / asleep
  line(ctx, 196, 252, 262, 238, '#4a3226', 7);
  ellipse(ctx, 232, 224, 17, 21, '#8a6a4a');
  ellipse(ctx, 232, 232, 11, 13, '#e8d3ae');
  circle(ctx, 225, 212, 8, '#e8d3ae');
  circle(ctx, 239, 212, 8, '#e8d3ae');
  if (v) {
    ctx.strokeStyle = '#3d2a20'; ctx.lineWidth = 2.4;
    for (const ex of [225, 239]) {
      ctx.beginPath(); ctx.arc(ex, 210, 4.6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    }
  } else {
    circle(ctx, 225, 212, 3.6, '#26313d');
    circle(ctx, 239, 212, 3.6, '#26313d');
    circle(ctx, 226.4, 210.6, 1.3, '#fff');
    circle(ctx, 240.4, 210.6, 1.3, '#fff');
  }
  poly(ctx, [[228, 218], [236, 218], [232, 224]], '#f4a259');
  poly(ctx, [[218, 198], [222, 188], [227, 197]], '#8a6a4a');
  poly(ctx, [[237, 197], [242, 188], [246, 198]], '#8a6a4a');
  // lantern string; DIFF 11: one lantern's colour
  const lanterns = ['#ffd968', '#f49c3d', '#ffd968', '#f49c3d', '#ffd968'];
  if (v) lanterns[2] = '#7fd4c1';
  ctx.beginPath();
  ctx.moveTo(196, 252);
  ctx.quadraticCurveTo(320, 300, 452, 268);
  ctx.strokeStyle = 'rgba(240,230,210,0.5)'; ctx.lineWidth = 1.8; ctx.stroke();
  lanterns.forEach((color, i) => {
    const u = (i + 0.5) / lanterns.length;
    const px = (1 - u) * (1 - u) * 196 + 2 * (1 - u) * u * 320 + u * u * 452;
    const py = (1 - u) * (1 - u) * 252 + 2 * (1 - u) * u * 300 + u * u * 268;
    const glow = ctx.createRadialGradient(px, py + 12, 2, px, py + 12, 30);
    glow.addColorStop(0, 'rgba(255,205,110,0.5)');
    glow.addColorStop(1, 'rgba(255,205,110,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(px - 32, py - 20, 64, 64);
    ellipse(ctx, px, py + 12, 9, 11, color);
    fillRR(ctx, px - 5, py - 1, 10, 4, 1.5, '#3d2a20');
    fillRR(ctx, px - 5, py + 21, 10, 4, 1.5, '#3d2a20');
  });
  // telescope on tripod; DIFF 5: brass vs teal tube
  const tx = 352; const ty = 392;
  line(ctx, tx, ty - 52, tx - 34, ty + 26, '#5b4632', 6);
  line(ctx, tx, ty - 52, tx + 36, ty + 26, '#5b4632', 6);
  line(ctx, tx, ty - 52, tx + 2, ty + 28, '#5b4632', 6);
  ctx.save();
  ctx.translate(tx, ty - 58);
  ctx.rotate(-0.62);
  fillRR(ctx, -52, -13, 104, 26, 12, v ? '#2e7d8c' : '#c9963c');
  fillRR(ctx, 34, -16, 22, 32, 6, v ? '#256a76' : '#a87c2e');
  fillRR(ctx, -64, -8, 16, 16, 5, '#5b4632');
  ellipse(ctx, 56, 0, 5, 13, '#bfe6f2');
  ctx.restore();
  circle(ctx, tx, ty - 58, 9, '#5b4632');
  // tent; DIFF 6: door glowing open / zipped shut
  poly(ctx, [[420, 440], [486, 352], [552, 440]], '#d97b4f');
  poly(ctx, [[486, 352], [552, 440], [486, 440]], 'rgba(0,0,0,0.14)');
  if (v) {
    poly(ctx, [[462, 440], [486, 384], [510, 440]], '#6b4632');
    line(ctx, 486, 384, 486, 440, '#4a3226', 3);
  } else {
    poly(ctx, [[462, 440], [486, 384], [510, 440]], '#ffd968');
    poly(ctx, [[486, 384], [510, 440], [486, 440]], '#f4b84f');
  }
  line(ctx, 486, 352, 486, 338, '#5b4632', 3);
  poly(ctx, [[486, 338], [486, 350], [504, 344]], '#e85d75');
  // campfire; DIFF 7: tall flames / embers only
  ellipse(ctx, 296, 462, 44, 10, 'rgba(0,0,0,0.3)');
  for (const a of [-0.5, 0.1, 0.6]) {
    ctx.save();
    ctx.translate(296, 458);
    ctx.rotate(a);
    fillRR(ctx, -30, -5, 60, 10, 5, '#6b4632');
    ctx.restore();
  }
  const flick = 1 + Math.sin(t * 9) * 0.08;
  if (v) {
    ellipse(ctx, 296, 450, 15, 8, '#e8734a');
    ellipse(ctx, 296, 446, 8, 5, '#f4a259');
  } else {
    poly(ctx, [[276, 456], [296, 402 * flick + 8], [316, 456]], '#e8734a');
    poly(ctx, [[284, 456], [296, 420 * flick + 6], [308, 456]], '#f4a259');
    poly(ctx, [[290, 456], [296, 436], [302, 456]], '#ffd968');
  }
  const fireGlow = ctx.createRadialGradient(296, 448, 6, 296, 448, 96);
  fireGlow.addColorStop(0, v ? 'rgba(255,160,80,0.20)' : 'rgba(255,160,80,0.34)');
  fireGlow.addColorStop(1, 'rgba(255,160,80,0)');
  ctx.fillStyle = fireGlow;
  ctx.fillRect(196, 352, 200, 148);
  // log seats + mug
  fillRR(ctx, 226, 462, 44, 13, 6, '#7a5240');
  fillRR(ctx, 330, 462, 44, 13, 6, '#7a5240');
  // fox; DIFF 9: white tail tip
  fox(ctx, 170, 472, v);
  // mushrooms; DIFF 10: an extra toadstool
  mushroom(ctx, 540, 478, 1);
  mushroom(ctx, 566, 484, 0.75);
  if (v) mushroom(ctx, 512, 486, 0.85);
  // fence + fireflies
  for (let x = 8; x < 200; x += 34) fillRR(ctx, x, 470, 7, 26, 2, '#54402e');
  fillRR(ctx, 4, 478, 196, 5, 2, '#54402e');
  const flies = 9;
  for (let i = 0; i < flies; i += 1) {
    const fx = 60 + ((i * 67) % 480) + Math.sin(t * 1.3 + i * 2.1) * 9;
    const fy = 330 + ((i * 41) % 120) + Math.cos(t * 1.7 + i) * 7;
    circle(ctx, fx, fy, 5.5, 'rgba(255,240,160,0.22)');
    circle(ctx, fx, fy, 2.1, '#fff0a0');
  }
}

function fox(ctx, x, y, v) {
  ellipse(ctx, x, y - 16, 30, 17, '#d97b4f');
  // tail sweeping behind; tip colour is the difference
  ctx.beginPath();
  ctx.moveTo(x - 24, y - 22);
  ctx.quadraticCurveTo(x - 58, y - 30, x - 62, y - 6);
  ctx.quadraticCurveTo(x - 44, y + 2, x - 24, y - 6);
  ctx.closePath();
  ctx.fillStyle = '#d97b4f';
  ctx.fill();
  if (!v) {
    ctx.beginPath();
    ctx.moveTo(x - 62, y - 6);
    ctx.quadraticCurveTo(x - 58, y - 22, x - 46, y - 24);
    ctx.quadraticCurveTo(x - 50, y - 8, x - 44, y - 1);
    ctx.closePath();
    ctx.fillStyle = '#fff3e0';
    ctx.fill();
  }
  circle(ctx, x + 30, y - 34, 16, '#d97b4f');
  poly(ctx, [[x + 18, y - 46], [x + 20, y - 62], [x + 29, y - 49]], '#d97b4f');
  poly(ctx, [[x + 34, y - 49], [x + 43, y - 62], [x + 45, y - 45]], '#d97b4f');
  poly(ctx, [[x + 40, y - 34], [x + 58, y - 27], [x + 40, y - 20]], '#e8913a');
  circle(ctx, x + 57, y - 27, 3.4, '#26313d');
  circle(ctx, x + 34, y - 37, 2.6, '#26313d');
  ellipse(ctx, x + 8, y - 8, 18, 10, 'rgba(255,243,224,0.55)');
  for (const lx of [-16, 14]) fillRR(ctx, x + lx, y - 14, 8, 15, 3, '#b85c38');
}

function mushroom(ctx, x, y, s) {
  fillRR(ctx, x - 4 * s, y - 14 * s, 8 * s, 14 * s, 3, '#f2e3c6');
  ctx.beginPath();
  ctx.arc(x, y - 13 * s, 13 * s, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#d95f4b';
  ctx.fill();
  circle(ctx, x - 5 * s, y - 20 * s, 2.6 * s, '#fff3e0');
  circle(ctx, x + 5 * s, y - 17 * s, 2 * s, '#fff3e0');
}

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor Morning',
    place: 'Postcard No. 1 · the quay at first light',
    draw: drawHarbor,
    diffs: [
      { x: 438, y: 54, r: 40, label: 'the small cloud' },
      { x: 312, y: 92, r: 30, label: 'the extra gull' },
      { x: 535, y: 187, r: 32, label: 'the lighthouse lamp' },
      { x: 186, y: 196, r: 44, label: 'the mint house roof' },
      { x: 42, y: 282, r: 32, label: 'the lit window' },
      { x: 164, y: 408, r: 40, label: 'the sail stripe' },
      { x: 405, y: 302, r: 36, label: "the cat's coat" },
      { x: 302, y: 305, r: 42, label: 'the fish sign number' },
      { x: 403, y: 410, r: 34, label: 'the pennant flag' },
      { x: 528, y: 456, r: 34, label: 'the buoy colour' },
    ],
  },
  {
    id: 'market',
    name: 'Market Lane',
    place: 'Postcard No. 2 · stalls under the clock tower',
    draw: drawMarket,
    diffs: [
      { x: 118, y: 306, r: 52, label: 'the fruit-stall awning' },
      { x: 68, y: 352, r: 36, label: 'the apple crate' },
      { x: 300, y: 196, r: 40, label: 'the clock hands' },
      { x: 391, y: 222, r: 36, label: 'a bunting flag' },
      { x: 520, y: 462, r: 36, label: 'the extra pigeon' },
      { x: 150, y: 448, r: 52, label: 'the bicycle' },
      { x: 496, y: 358, r: 38, label: 'the missing loaf' },
      { x: 482, y: 313, r: 44, label: 'the bread sign number' },
      { x: 222, y: 366, r: 36, label: "the cat's coat" },
      { x: 64, y: 278, r: 46, label: 'the window shutters' },
      { x: 566, y: 140, r: 42, label: 'the chimney smoke' },
    ],
  },
  {
    id: 'hill',
    name: 'Observatory Hill',
    place: 'Postcard No. 3 · a night under the stars',
    draw: drawHill,
    diffs: [
      { x: 508, y: 74, r: 46, label: 'the moon' },
      { x: 168, y: 78, r: 34, label: 'the constellation star' },
      { x: 94, y: 363, r: 34, label: 'the cabin window' },
      { x: 164, y: 246, r: 44, label: 'the chimney smoke' },
      { x: 366, y: 322, r: 52, label: 'the telescope tube' },
      { x: 486, y: 408, r: 44, label: 'the tent door' },
      { x: 296, y: 434, r: 46, label: 'the campfire flames' },
      { x: 232, y: 214, r: 38, label: "the owl's eyes" },
      { x: 112, y: 462, r: 38, label: "the fox's tail tip" },
      { x: 512, y: 472, r: 34, label: 'the extra toadstool' },
      { x: 324, y: 288, r: 36, label: 'the middle lantern' },
      { x: 49, y: 449, r: 40, label: 'the camp sign number' },
    ],
  },
];
