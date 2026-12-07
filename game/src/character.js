// character.js — draws Mbak Rara, the warung keeper, and Kiki the cat.
// One job: the living figures in the scene. No game logic.
// Rara stands BEHIND the counter (waist up only), so the dialogue box
// never covers her. Kiki naps on the rice sack at the right.
import { CANVAS_H } from "./config.js";

function drawRara(ctx, t, mood) {
  const x = 660;
  const counterTop = 470;
  const bob = Math.sin(t / 700) * 2;
  // dress (kebaya-style, teal with batik hem) — visible above the counter
  ctx.fillStyle = "#1f7a6d";
  ctx.beginPath();
  ctx.moveTo(x - 40, counterTop);
  ctx.quadraticCurveTo(x - 44, 434 + bob, x - 20, 424 + bob);
  ctx.lineTo(x + 20, 424 + bob);
  ctx.quadraticCurveTo(x + 44, 434 + bob, x + 40, counterTop);
  ctx.closePath();
  ctx.fill();
  // batik hem peeking above the counter edge
  ctx.fillStyle = "#e8a34c";
  ctx.fillRect(x - 40, counterTop - 8, 80, 8);
  // apron
  ctx.fillStyle = "#f4e3c2";
  ctx.beginPath();
  ctx.moveTo(x - 24, 436 + bob);
  ctx.lineTo(x + 24, 436 + bob);
  ctx.lineTo(x + 18, counterTop);
  ctx.lineTo(x - 18, counterTop);
  ctx.closePath();
  ctx.fill();
  // arms
  ctx.strokeStyle = "#e8b98a";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18, 436 + bob);
  ctx.quadraticCurveTo(x - 42, 452 + bob, x - 34, counterTop - 2);
  ctx.moveTo(x + 18, 436 + bob);
  if (mood === "happy") {
    ctx.quadraticCurveTo(x + 46, 420 + bob, x + 56, 386 + bob); // waving
  } else {
    ctx.quadraticCurveTo(x + 42, 452 + bob, x + 34, counterTop - 2);
  }
  ctx.stroke();
  // head + headscarf
  ctx.fillStyle = "#c96f4a";
  ctx.beginPath();
  ctx.arc(x, 392 + bob, 26, 0, Math.PI * 2);
  ctx.fill();
  // hair bun
  ctx.fillStyle = "#2b1a12";
  ctx.beginPath();
  ctx.arc(x, 370 + bob, 16, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, 368 + bob, 8, 0, Math.PI * 2);
  ctx.fill();
  // face
  ctx.fillStyle = "#f2c79b";
  ctx.beginPath();
  ctx.arc(x, 394 + bob, 19, 0, Math.PI * 2);
  ctx.fill();
  // eyes
  ctx.fillStyle = "#241812";
  ctx.beginPath();
  ctx.arc(x - 7, 392 + bob, 2.4, 0, Math.PI * 2);
  ctx.arc(x + 7, 392 + bob, 2.4, 0, Math.PI * 2);
  ctx.fill();
  // smile (bigger when happy)
  ctx.strokeStyle = "#8a4a2a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (mood === "happy") {
    ctx.arc(x, 398 + bob, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  } else {
    ctx.arc(x, 400 + bob, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  }
  ctx.stroke();
  // blush
  ctx.fillStyle = "rgba(230,120,90,0.5)";
  ctx.beginPath();
  ctx.arc(x - 13, 401 + bob, 4, 0, Math.PI * 2);
  ctx.arc(x + 13, 401 + bob, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawKiki(ctx, t, awake) {
  // Kiki naps curled on the rice sack; tail flicks when awake.
  const x = 1015;
  const y = 512;
  // soft shadow on the sack
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(x, y + 18, 46, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // body (curled loaf)
  ctx.fillStyle = "#e8a34c";
  ctx.beginPath();
  ctx.ellipse(x, y, 42, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // stripes
  ctx.strokeStyle = "#b57a2e";
  ctx.lineWidth = 3;
  for (const dx of [-24, -8, 8, 24]) {
    ctx.beginPath();
    ctx.moveTo(x + dx, y - 16);
    ctx.quadraticCurveTo(x + dx + 4, y - 4, x + dx, y + 8);
    ctx.stroke();
  }
  // head
  ctx.fillStyle = "#e8a34c";
  ctx.beginPath();
  ctx.arc(x - 38, y - 8, 15, 0, Math.PI * 2);
  ctx.fill();
  // ears
  ctx.beginPath();
  ctx.moveTo(x - 50, y - 16); ctx.lineTo(x - 46, y - 28); ctx.lineTo(x - 40, y - 18);
  ctx.moveTo(x - 30, y - 20); ctx.lineTo(x - 26, y - 30); ctx.lineTo(x - 20, y - 18);
  ctx.fill();
  if (awake) {
    // open eyes + red collar (the bell is gone!)
    ctx.fillStyle = "#241812";
    ctx.beginPath();
    ctx.arc(x - 42, y - 10, 2.2, 0, Math.PI * 2);
    ctx.arc(x - 32, y - 10, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#c0392b";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x - 38, y - 2, 12, 0.3, Math.PI - 0.3);
    ctx.stroke();
  } else {
    // closed eyes (sleeping curves)
    ctx.strokeStyle = "#5d3a20";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(x - 42, y - 10, 4, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.arc(x - 32, y - 10, 4, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    // "Z" puffs
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.font = "bold 16px serif";
    ctx.fillText("z", x + 18, y - 26 - Math.sin(t / 600) * 3);
    ctx.font = "bold 12px serif";
    ctx.fillText("z", x + 32, y - 38 - Math.sin(t / 600) * 3);
  }
  // tail
  const wag = awake ? Math.sin(t / 180) * 10 : Math.sin(t / 900) * 3;
  ctx.strokeStyle = "#e8a34c";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x + 40, y + 6);
  ctx.quadraticCurveTo(x + 62, y - 2, x + 58, y - 22 + wag);
  ctx.stroke();
}

export function drawCharacters(ctx, t, state) {
  drawRara(ctx, t, state.won ? "happy" : "calm");
  drawKiki(ctx, t, state.checked.has("sack") || state.won);
}
