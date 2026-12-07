// character.js — draws Mbak Rara, the warung keeper, and Kiki the cat.
// One job: the living figures in the scene. No game logic.
import { CANVAS_H } from "./config.js";

function drawRara(ctx, t, mood) {
  const x = 660;
  const groundY = 622;
  const bob = Math.sin(t / 700) * 2;
  // shadow
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.beginPath();
  ctx.ellipse(x, groundY + 6, 46, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // dress (kebaya-style, teal with batik hem)
  ctx.fillStyle = "#1f7a6d";
  ctx.beginPath();
  ctx.moveTo(x - 34, groundY);
  ctx.quadraticCurveTo(x - 40, 520 + bob, x - 18, 500 + bob);
  ctx.lineTo(x + 18, 500 + bob);
  ctx.quadraticCurveTo(x + 40, 520 + bob, x + 34, groundY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e8a34c";
  ctx.fillRect(x - 34, groundY - 14, 68, 8);
  // apron
  ctx.fillStyle = "#f4e3c2";
  ctx.beginPath();
  ctx.moveTo(x - 22, 512 + bob);
  ctx.lineTo(x + 22, 512 + bob);
  ctx.lineTo(x + 16, 580);
  ctx.lineTo(x - 16, 580);
  ctx.closePath();
  ctx.fill();
  // arms
  ctx.strokeStyle = "#e8b98a";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 16, 512 + bob);
  ctx.quadraticCurveTo(x - 40, 540 + bob, x - 30, 566 + bob);
  ctx.moveTo(x + 16, 512 + bob);
  if (mood === "happy") {
    ctx.quadraticCurveTo(x + 44, 500 + bob, x + 52, 470 + bob); // waving
  } else {
    ctx.quadraticCurveTo(x + 40, 540 + bob, x + 30, 566 + bob);
  }
  ctx.stroke();
  // head + headscarf
  ctx.fillStyle = "#c96f4a";
  ctx.beginPath();
  ctx.arc(x, 470 + bob, 26, 0, Math.PI * 2);
  ctx.fill();
  // hair bun
  ctx.fillStyle = "#2b1a12";
  ctx.beginPath();
  ctx.arc(x, 448 + bob, 16, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, 446 + bob, 8, 0, Math.PI * 2);
  ctx.fill();
  // face
  ctx.fillStyle = "#f2c79b";
  ctx.beginPath();
  ctx.arc(x, 472 + bob, 19, 0, Math.PI * 2);
  ctx.fill();
  // eyes
  ctx.fillStyle = "#241812";
  ctx.beginPath();
  ctx.arc(x - 7, 470 + bob, 2.4, 0, Math.PI * 2);
  ctx.arc(x + 7, 470 + bob, 2.4, 0, Math.PI * 2);
  ctx.fill();
  // smile (bigger when happy)
  ctx.strokeStyle = "#8a4a2a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (mood === "happy") {
    ctx.arc(x, 476 + bob, 9, 0.15 * Math.PI, 0.85 * Math.PI);
  } else {
    ctx.arc(x, 478 + bob, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  }
  ctx.stroke();
  // blush
  ctx.fillStyle = "rgba(230,120,90,0.5)";
  ctx.beginPath();
  ctx.arc(x - 13, 479 + bob, 4, 0, Math.PI * 2);
  ctx.arc(x + 13, 479 + bob, 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawKiki(ctx, t, awake) {
  // Kiki naps curled on the rice sack; tail flicks when awake.
  const x = 1015;
  const y = 512;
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
    // open eyes + bell on collar
    ctx.fillStyle = "#241812";
    ctx.beginPath();
    ctx.arc(x - 42, y - 10, 2.2, 0, Math.PI * 2);
    ctx.arc(x - 32, y - 10, 2.2, 0, Math.PI * 2);
    ctx.fill();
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
