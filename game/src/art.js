// Small canvas painting helpers shared by every postcard scene. All art is
// drawn with paths at runtime: no images, no fonts, no network requests.

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function sky(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function cloud(ctx, x, y, s, color = 'rgba(255,255,255,0.92)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 10 * s, 22 * s, 14 * s, color);
}

export function bird(ctx, x, y, s, color = '#33506b') {
  ctx.beginPath();
  ctx.arc(x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.arc(x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function tree(ctx, x, y, s, greens = ['#2e7d4f', '#3c9a5f', '#57b877']) {
  fillRR(ctx, x - 5 * s, y - 46 * s, 10 * s, 48 * s, 4 * s, '#6b4632');
  circle(ctx, x, y - 78 * s, 34 * s, greens[0]);
  circle(ctx, x - 26 * s, y - 58 * s, 24 * s, greens[1]);
  circle(ctx, x + 27 * s, y - 60 * s, 25 * s, greens[1]);
  circle(ctx, x - 8 * s, y - 88 * s, 20 * s, greens[2]);
  circle(ctx, x + 16 * s, y - 80 * s, 16 * s, greens[2]);
}

export function house(ctx, x, y, w, h, body, roof, opts = {}) {
  // y is the ground line.
  ctx.fillStyle = 'rgba(60,40,30,0.16)';
  ctx.beginPath();
  ctx.ellipse(x + w / 2, y + 4, w * 0.56, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  fillRR(ctx, x, y - h, w, h, 3, body);
  // subtle siding
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (let i = 1; i < 5; i += 1) ctx.fillRect(x + 3, y - h + (h / 5) * i, w - 6, 2);
  poly(ctx, [[x - 8, y - h + 4], [x + w / 2, y - h - h * 0.42], [x + w + 8, y - h + 4]], roof);
  poly(ctx, [[x + w / 2, y - h - h * 0.42], [x + w + 8, y - h + 4], [x + w / 2, y - h + 4]], 'rgba(0,0,0,0.13)');
  if (opts.chimney) {
    fillRR(ctx, x + w * 0.68, y - h - h * 0.34, 13, 30, 2, '#9a5b4f');
    fillRR(ctx, x + w * 0.68 - 2, y - h - h * 0.34 - 5, 17, 7, 2, '#7c463c');
  }
  const doorW = Math.max(18, w * 0.2);
  fillRR(ctx, x + w / 2 - doorW / 2, y - h * 0.44, doorW, h * 0.44, 8, opts.door || '#5b3a2e');
  circle(ctx, x + w / 2 + doorW / 2 - 5, y - h * 0.22, 2.4, '#f4c95d');
  const wins = opts.windows || [[0.2, 0.62], [0.8, 0.62], [0.2, 0.3], [0.8, 0.3]];
  wins.forEach(([fx, fy], i) => {
    const wx = x + w * fx - 10;
    const wy = y - h * fy - 12;
    const lit = opts.lit && opts.lit.includes(i);
    fillRR(ctx, wx - 2, wy - 2, 24, 28, 3, '#fff7e8');
    fillRR(ctx, wx, wy, 20, 24, 2, lit ? '#ffd968' : '#8fc7dd');
    line(ctx, wx + 10, wy, wx + 10, wy + 24, '#fff7e8', 2.4);
    line(ctx, wx, wy + 12, wx + 20, wy + 12, '#fff7e8', 2.4);
    if (opts.shutters) {
      fillRR(ctx, wx - 9, wy, 7, 24, 2, opts.shutters);
      fillRR(ctx, wx + 22, wy, 7, 24, 2, opts.shutters);
    }
    if (opts.flowerBox) {
      fillRR(ctx, wx - 3, wy + 25, 26, 7, 2, '#7a4a34');
      for (let f = 0; f < 4; f += 1) circle(ctx, wx + 2 + f * 6, wy + 24, 3.4, ['#e85d75', '#f4a259', '#e85d75', '#f7d154'][f]);
    }
  });
}

export function lampPost(ctx, x, y, s = 1, lit = false) {
  line(ctx, x, y, x, y - 74 * s, '#31404f', 5 * s);
  fillRR(ctx, x - 9 * s, y - 4 * s, 18 * s, 6 * s, 2, '#31404f');
  if (lit) {
    const g = ctx.createRadialGradient(x, y - 84 * s, 2, x, y - 84 * s, 44 * s);
    g.addColorStop(0, 'rgba(255,214,120,0.75)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - 46 * s, y - 130 * s, 92 * s, 92 * s);
  }
  poly(ctx, [[x - 11 * s, y - 94 * s], [x + 11 * s, y - 94 * s], [x + 8 * s, y - 72 * s], [x - 8 * s, y - 72 * s]], lit ? '#ffd968' : '#dfe9ee');
  poly(ctx, [[x - 13 * s, y - 94 * s], [x, y - 106 * s], [x + 13 * s, y - 94 * s]], '#31404f');
  circle(ctx, x, y - 108 * s, 3 * s, '#31404f');
}

export function crate(ctx, x, y, s = 1, fruit = null) {
  fillRR(ctx, x, y - 30 * s, 44 * s, 30 * s, 3, '#a9713f');
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(x, y - 21 * s, 44 * s, 3 * s);
  ctx.fillRect(x, y - 11 * s, 44 * s, 3 * s);
  line(ctx, x + 3 * s, y - 29 * s, x + 41 * s, y - 2 * s, 'rgba(90,55,25,0.45)', 3 * s);
  if (fruit) {
    for (let i = 0; i < 5; i += 1) {
      circle(ctx, x + (8 + i * 8) * s, y - 33 * s - (i % 2) * 4 * s, 6.5 * s, fruit);
      circle(ctx, x + (6 + i * 8) * s, y - 36 * s - (i % 2) * 4 * s, 2 * s, 'rgba(255,255,255,0.5)');
    }
  }
}

export function barrel(ctx, x, y, s = 1, color = '#8a5a36') {
  ctx.beginPath();
  ctx.moveTo(x - 15 * s, y);
  ctx.quadraticCurveTo(x - 20 * s, y - 20 * s, x - 14 * s, y - 40 * s);
  ctx.lineTo(x + 14 * s, y - 40 * s);
  ctx.quadraticCurveTo(x + 20 * s, y - 20 * s, x + 15 * s, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ellipse(ctx, x, y - 40 * s, 14 * s, 4.5 * s, '#c08b52');
  ctx.strokeStyle = 'rgba(50,30,18,0.55)';
  ctx.lineWidth = 3 * s;
  for (const fy of [-30, -12]) {
    ctx.beginPath();
    ctx.moveTo(x - 18 * s, y + fy * s);
    ctx.quadraticCurveTo(x, y + (fy + 4) * s, x + 18 * s, y + fy * s);
    ctx.stroke();
  }
}

export function cat(ctx, x, y, s = 1, color = '#e8913a', flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  // tail
  ctx.beginPath();
  ctx.moveTo(-14, -4);
  ctx.quadraticCurveTo(-30, -6, -28, -26);
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.stroke();
  ellipse(ctx, 0, -14, 17, 15, color); // body
  ellipse(ctx, 4, -8, 10, 9, 'rgba(255,255,255,0.35)');
  circle(ctx, 8, -34, 12, color); // head
  poly(ctx, [[-1, -42], [1, -54], [8, -44]], color);
  poly(ctx, [[11, -44], [18, -54], [19, -41]], color);
  poly(ctx, [[1, -45], [2, -51], [6, -45]], '#f6b8c1');
  poly(ctx, [[13, -45], [17, -51], [18, -44]], '#f6b8c1');
  circle(ctx, 4, -35, 2, '#26313d');
  circle(ctx, 13, -35, 2, '#26313d');
  poly(ctx, [[7, -30], [11, -30], [9, -27]], '#d96a7b');
  ctx.strokeStyle = 'rgba(38,49,61,0.5)';
  ctx.lineWidth = 1.2;
  for (const dy of [-32, -29]) {
    ctx.beginPath(); ctx.moveTo(-4, dy); ctx.lineTo(2, dy + 1); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15, dy + 1); ctx.lineTo(21, dy); ctx.stroke();
  }
  ellipse(ctx, 8, -2, 9, 4, color);
  ctx.restore();
}

export function bunting(ctx, x1, y1, x2, y2, colors, sag = 26, t = 0) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.strokeStyle = 'rgba(60,50,45,0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const n = colors.length;
  for (let i = 0; i < n; i += 1) {
    const u = (i + 0.5) / n;
    const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag) + u * u * y2;
    const sway = Math.sin(t * 2 + i * 1.3) * 2;
    poly(ctx, [[px - 9, py], [px + 9, py], [px + sway, py + 20]], colors[i]);
  }
}

export function signBoard(ctx, x, y, w, h, text, bg = '#7a4a34', fg = '#ffe9c4', fontPx = 17) {
  fillRR(ctx, x - 3, y - 3, w + 6, h + 6, 5, 'rgba(0,0,0,0.18)');
  fillRR(ctx, x, y, w, h, 4, bg);
  ctx.fillStyle = fg;
  ctx.font = `700 ${fontPx}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function flowers(ctx, x, y, count, colors, spread = 8) {
  for (let i = 0; i < count; i += 1) {
    const fx = x + i * spread;
    line(ctx, fx, y, fx, y - 12, '#3c8a52', 2);
    for (let p = 0; p < 5; p += 1) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 3.4, y - 15 + Math.sin(a) * 3.4, 3, colors[i % colors.length]);
    }
    circle(ctx, fx, y - 15, 2.4, '#f7d154');
  }
}

export function stars(ctx, w, h, seed = 7, count = 90) {
  let s = seed * 2654435761 % 4294967296;
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  for (let i = 0; i < count; i += 1) {
    const x = rnd() * w;
    const y = rnd() * h;
    const r = 0.8 + rnd() * 1.7;
    ctx.globalAlpha = 0.45 + rnd() * 0.55;
    circle(ctx, x, y, r, '#fff6d8');
  }
  ctx.globalAlpha = 1;
}
