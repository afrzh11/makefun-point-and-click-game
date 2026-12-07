// scene.js — paints the dusk warung backdrop on the canvas.
// One job: the static painted world (sky, warung, props). No game logic.
import { CANVAS_W, CANVAS_H } from "./config.js";

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, "#2b1e4f");
  sky.addColorStop(0.45, "#7a3b6e");
  sky.addColorStop(0.8, "#e2703a");
  sky.addColorStop(1, "#f7b267");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, CANVAS_W, 440);
  // low sun
  const sun = ctx.createRadialGradient(980, 330, 8, 980, 330, 120);
  sun.addColorStop(0, "rgba(255,236,180,0.95)");
  sun.addColorStop(0.35, "rgba(255,190,90,0.55)");
  sun.addColorStop(1, "rgba(255,190,90,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(830, 180, 300, 300);
  ctx.fillStyle = "#ffe9b0";
  ctx.beginPath();
  ctx.arc(980, 330, 34, 0, Math.PI * 2);
  ctx.fill();
  // stars
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const stars = [
    [60, 60], [180, 40], [300, 90], [430, 50], [560, 80], [700, 45],
    [820, 90], [1120, 60], [1210, 110], [120, 150], [520, 130], [900, 150],
    [240, 130], [380, 170], [660, 120], [780, 170], [1020, 140], [1180, 180],
    [40, 220], [1240, 200], [960, 60], [150, 100],
  ];
  for (const [x, y] of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t / 500 + x);
    ctx.globalAlpha = 0.35 + 0.5 * tw;
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // crescent moon
  ctx.fillStyle = "#fdf6d8";
  ctx.beginPath();
  ctx.arc(1150, 82, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#2b1e4f";
  ctx.beginPath();
  ctx.arc(1162, 74, 22, 0, Math.PI * 2);
  ctx.fill();
  const moonGlow = ctx.createRadialGradient(1150, 82, 10, 1150, 82, 60);
  moonGlow.addColorStop(0, "rgba(253,246,216,0.35)");
  moonGlow.addColorStop(1, "rgba(253,246,216,0)");
  ctx.fillStyle = moonGlow;
  ctx.fillRect(1090, 22, 120, 120);
}

function drawDistantTown(ctx) {
  ctx.fillStyle = "#3a2350";
  // rooftops
  ctx.beginPath();
  ctx.moveTo(0, 440); ctx.lineTo(0, 400);
  ctx.lineTo(70, 372); ctx.lineTo(150, 400); ctx.lineTo(210, 378);
  ctx.lineTo(300, 402); ctx.lineTo(420, 372); ctx.lineTo(520, 400);
  ctx.lineTo(640, 380); ctx.lineTo(760, 402); ctx.lineTo(880, 376);
  ctx.lineTo(1000, 400); ctx.lineTo(1120, 378); ctx.lineTo(1280, 400);
  ctx.lineTo(1280, 440); ctx.closePath();
  ctx.fill();
  // lit windows
  ctx.fillStyle = "rgba(255,205,110,0.9)";
  const wins = [[95, 388, 10, 12], [250, 392, 10, 12], [470, 388, 10, 12], [700, 392, 10, 12], [940, 390, 10, 12], [1160, 390, 10, 12]];
  for (const [x, y, w, h] of wins) ctx.fillRect(x, y, w, h);
  // banyan silhouette
  ctx.fillStyle = "#241536";
  ctx.beginPath();
  ctx.arc(90, 330, 70, 0, Math.PI * 2);
  ctx.arc(160, 350, 50, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(78, 350, 18, 90);
}

function drawGround(ctx) {
  const g = ctx.createLinearGradient(0, 440, 0, CANVAS_H);
  g.addColorStop(0, "#8a5a33");
  g.addColorStop(1, "#4a2c17");
  ctx.fillStyle = g;
  ctx.fillRect(0, 440, CANVAS_W, CANVAS_H - 440);
  // path stones
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  const stones = [[180, 640, 46, 12], [330, 668, 60, 13], [520, 640, 52, 12], [700, 672, 58, 13], [900, 646, 50, 12], [1080, 670, 56, 13]];
  for (const [x, y, w, h] of stones) {
    ctx.beginPath();
    ctx.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // grass tufts
  ctx.strokeStyle = "#2f5d23";
  ctx.lineWidth = 2;
  for (const [x, y] of [[60, 620], [1240, 600], [1180, 690], [40, 690], [640, 700]]) {
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 6, y - 16);
    ctx.moveTo(x, y); ctx.lineTo(x, y - 20);
    ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 15);
    ctx.stroke();
  }
}

function drawWarung(ctx, t) {
  // back wall of the stall
  ctx.fillStyle = "#6b4226";
  ctx.fillRect(180, 250, 920, 220);
  ctx.fillStyle = "#7d4f2e";
  for (let x = 180; x < 1100; x += 46) ctx.fillRect(x, 250, 4, 220);
  // roof
  ctx.fillStyle = "#8a3b2a";
  ctx.beginPath();
  ctx.moveTo(140, 258); ctx.lineTo(1140, 258); ctx.lineTo(1090, 196); ctx.lineTo(190, 196); ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#a34a35";
  ctx.fillRect(140, 252, 1000, 8);
  // roof tile lines
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 2;
  for (const y of [214, 230, 246]) {
    ctx.beginPath();
    ctx.moveTo(170, y); ctx.lineTo(1110, y);
    ctx.stroke();
  }
  // menu board on the left wall
  ctx.fillStyle = "#3a2415";
  roundRect(ctx, 208, 286, 128, 92, 8);
  ctx.fill();
  ctx.strokeStyle = "#e8a34c";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#ffd678";
  ctx.font = "bold 15px serif";
  ctx.textAlign = "center";
  ctx.fillText("MENU", 272, 308);
  ctx.fillStyle = "#f4e3c2";
  ctx.font = "13px serif";
  ctx.fillText("Soto Ayam", 272, 330);
  ctx.fillText("Nasi Goreng", 272, 348);
  ctx.fillText("Es Teh Manis", 272, 366);
  ctx.textAlign = "left";
  // hanging basket of oranges
  ctx.strokeStyle = "#2c1a0e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(452, 258); ctx.lineTo(452, 296);
  ctx.stroke();
  ctx.fillStyle = "#8a5a33";
  ctx.beginPath();
  ctx.ellipse(452, 312, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e2703a";
  for (const [ox, oy] of [[-14, 300], [0, 296], [14, 300], [-7, 308], [8, 308]]) {
    ctx.beginPath();
    ctx.arc(452 + ox, oy, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // hanging chili strings, right wall
  for (const cx of [1052, 1072]) {
    ctx.strokeStyle = "#2c1a0e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, 258); ctx.lineTo(cx, 332);
    ctx.stroke();
    ctx.fillStyle = "#c0392b";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(cx, 272 + i * 14, 4, 7, 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // warm light pools on the wall under the bulbs
  for (const [x, y] of [[300, 330], [430, 345], [560, 350], [690, 348], [820, 340], [950, 322]]) {
    const pool = ctx.createRadialGradient(x, y, 4, x, y, 60);
    pool.addColorStop(0, "rgba(255,205,110,0.20)");
    pool.addColorStop(1, "rgba(255,205,110,0)");
    ctx.fillStyle = pool;
    ctx.fillRect(x - 60, y - 60, 120, 120);
  }
  // dark wainscot band at the bottom of the wall
  ctx.fillStyle = "rgba(0,0,0,0.22)";
  ctx.fillRect(180, 428, 920, 42);
  // counter
  ctx.fillStyle = "#5d3a20";
  ctx.fillRect(200, 470, 880, 26);
  ctx.fillStyle = "#8a5a33";
  ctx.fillRect(200, 470, 880, 8);
  ctx.fillStyle = "#4a2c17";
  ctx.fillRect(210, 496, 860, 120);
  // counter jars
  const jars = [
    [240, 420, "#d98e32"], [300, 428, "#c96f4a"], [360, 424, "#e0b25f"],
  ];
  for (const [x, y, c] of jars) {
    ctx.fillStyle = c;
    roundRect(ctx, x, y, 34, 50, 8);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.fillRect(x + 6, y + 6, 6, 34);
  }
  // hanging lamp bulbs (string lights)
  ctx.strokeStyle = "#2c1a0e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(180, 262);
  ctx.quadraticCurveTo(640, 320, 1100, 262);
  ctx.stroke();
  const bulbs = [[300, 285], [430, 300], [560, 305], [690, 303], [820, 295], [950, 278]];
  for (let i = 0; i < bulbs.length; i++) {
    const [x, y] = bulbs[i];
    const flick = 0.75 + 0.25 * Math.sin(t / 300 + i * 1.7);
    const glow = ctx.createRadialGradient(x, y + 10, 2, x, y + 10, 26);
    glow.addColorStop(0, `rgba(255,214,120,${0.75 * flick})`);
    glow.addColorStop(1, "rgba(255,214,120,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - 26, y - 16, 52, 52);
    ctx.fillStyle = "#ffd678";
    ctx.beginPath();
    ctx.arc(x, y + 10, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawStoveAndPot(ctx, t) {
  // small clay stove left of the counter
  ctx.fillStyle = "#3d3d3d";
  roundRect(ctx, 258, 470, 96, 60, 10);
  ctx.fill();
  ctx.fillStyle = "#ff7b2f";
  ctx.beginPath();
  ctx.moveTo(276, 470); ctx.lineTo(292, 446); ctx.lineTo(306, 470); ctx.closePath();
  ctx.moveTo(312, 470); ctx.lineTo(328, 442); ctx.lineTo(342, 470); ctx.closePath();
  ctx.fill();
  // steaming pot
  ctx.fillStyle = "#2e2e38";
  ctx.beginPath();
  ctx.ellipse(306, 452, 52, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#454550";
  ctx.beginPath();
  ctx.ellipse(306, 446, 52, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c96f2e";
  ctx.beginPath();
  ctx.ellipse(306, 446, 44, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // steam wisps
  for (let i = 0; i < 5; i++) {
    const ph = (t / 1400 + i * 0.2) % 1;
    const sx = 306 + Math.sin(ph * 6 + i) * 12 - 22 + i * 11;
    const sy = 440 - ph * 70;
    ctx.fillStyle = `rgba(255,255,255,${0.35 * (1 - ph)})`;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 12 + ph * 8, 16 + ph * 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawShelfAndRadio(ctx) {
  // shelf
  ctx.fillStyle = "#5d3a20";
  ctx.fillRect(830, 340, 180, 12);
  // old radio
  ctx.fillStyle = "#7a4a21";
  roundRect(ctx, 858, 288, 96, 52, 10);
  ctx.fill();
  ctx.fillStyle = "#f4e3c2";
  ctx.beginPath();
  ctx.arc(884, 314, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#3a2a18";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(884, 314, 13, 0, Math.PI * 2);
  ctx.moveTo(884, 314); ctx.lineTo(884, 304);
  ctx.moveTo(884, 314); ctx.lineTo(892, 318);
  ctx.stroke();
  ctx.fillStyle = "#2e2e38";
  ctx.fillRect(912, 300, 32, 8);
  ctx.fillRect(912, 314, 32, 8);
  // radio antenna
  ctx.strokeStyle = "#888";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(940, 292); ctx.lineTo(972, 252);
  ctx.stroke();
  // music notes
  ctx.fillStyle = "#ffd678";
  ctx.font = "bold 20px serif";
  ctx.fillText("\u266A", 968, 268);
  ctx.fillText("\u266B", 990, 246);
}

function drawRiceSack(ctx) {
  // sack of rice, right foreground
  ctx.fillStyle = "#cbb37e";
  ctx.beginPath();
  ctx.moveTo(950, 620);
  ctx.quadraticCurveTo(940, 540, 985, 520);
  ctx.quadraticCurveTo(1045, 505, 1085, 540);
  ctx.quadraticCurveTo(1105, 580, 1090, 620);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#8a6f3f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(985, 522); ctx.quadraticCurveTo(1030, 512, 1075, 530);
  ctx.stroke();
  ctx.fillStyle = "#8a6f3f";
  ctx.font = "bold 15px serif";
  ctx.fillText("BERAS", 990, 590);
  // scattered rice grains
  ctx.fillStyle = "#efe3c2";
  for (const [x, y] of [[930, 632], [950, 640], [1100, 636], [1120, 628], [900, 620]]) {
    ctx.beginPath();
    ctx.ellipse(x, y, 4, 2, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawFireflies(ctx, t) {
  // drifting fireflies near the ground — the night feels alive.
  const flies = [
    [120, 640], [260, 690], [420, 660], [580, 700], [760, 660],
    [900, 700], [1160, 640], [1230, 690], [60, 680], [700, 620],
  ];
  for (let i = 0; i < flies.length; i++) {
    const [bx, by] = flies[i];
    const x = bx + Math.sin(t / 900 + i * 2.1) * 14;
    const y = by + Math.cos(t / 1100 + i * 1.3) * 8;
    const tw = 0.5 + 0.5 * Math.sin(t / 300 + i * 2.7);
    const glow = ctx.createRadialGradient(x, y, 1, x, y, 12);
    glow.addColorStop(0, `rgba(190,255,120,${0.55 + 0.4 * tw})`);
    glow.addColorStop(1, "rgba(190,255,120,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - 12, y - 12, 24, 24);
    ctx.fillStyle = `rgba(220,255,150,${0.7 + 0.3 * tw})`;
    ctx.beginPath();
    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawScene(ctx, t) {
  drawSky(ctx, t);
  drawDistantTown(ctx);
  drawGround(ctx);
  drawWarung(ctx, t);
  drawStoveAndPot(ctx, t);
  drawShelfAndRadio(ctx);
  drawRiceSack(ctx);
  drawFireflies(ctx, t);
}
