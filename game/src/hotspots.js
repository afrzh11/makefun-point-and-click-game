// hotspots.js — the three clickable hotspots and the hidden bell.
// One job: hotspot look, pulse, hit-testing and checked marks.
import { HOTSPOTS, BELL } from "./config.js";

export function hitHotspot(px, py) {
  for (const h of HOTSPOTS) {
    const dx = px - h.x;
    const dy = py - h.y;
    if (dx * dx + dy * dy <= h.r * h.r) return h;
  }
  return null;
}

export function hitBell(px, py, bellVisible) {
  if (!bellVisible) return false;
  const dx = px - BELL.x;
  const dy = py - BELL.y;
  return dx * dx + dy * dy <= BELL.r * BELL.r;
}

function drawMarker(ctx, x, y, r, t, checked, label, index) {
  const pulse = 1 + 0.14 * Math.sin(t / 350 + index * 2);
  // soft glow pool inside the ring — the hotspot reads as "click me"
  const pool = ctx.createRadialGradient(x, y, 4, x, y, r * 1.5);
  pool.addColorStop(0, checked ? "rgba(120,220,140,0.28)" : "rgba(255,214,120,0.30)");
  pool.addColorStop(1, "rgba(255,214,120,0)");
  ctx.fillStyle = pool;
  ctx.fillRect(x - r * 1.5, y - r * 1.5, r * 3, r * 3);
  // glow ring
  ctx.strokeStyle = checked ? "rgba(120,220,140,0.9)" : "rgba(255,214,120,0.95)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = checked ? "rgba(120,220,140,0.45)" : "rgba(255,214,120,0.4)";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(x, y, (r + 9) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  // number badge
  ctx.fillStyle = checked ? "#3f9e57" : "#e2703a";
  ctx.beginPath();
  ctx.arc(x, y - r - 8, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 15px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(checked ? "\u2713" : String(index + 1), x, y - r - 7);
  // label with a sparkle mark
  ctx.font = "bold 14px sans-serif";
  const text = "\u2726 " + label;
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = "rgba(20,12,8,0.85)";
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y + r + 4, w, 24, 7);
  ctx.fill();
  ctx.strokeStyle = "#e8a34c";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#ffe9b0";
  ctx.fillText(text, x, y + r + 17);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

export function drawBell(ctx, t, visible) {
  if (!visible) return;
  const pulse = 1 + 0.08 * Math.sin(t / 300);
  const glow = ctx.createRadialGradient(BELL.x, BELL.y, 4, BELL.x, BELL.y, 72 * pulse);
  glow.addColorStop(0, "rgba(255,230,140,0.95)");
  glow.addColorStop(0.5, "rgba(255,214,120,0.45)");
  glow.addColorStop(1, "rgba(255,230,140,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(BELL.x - 72, BELL.y - 72, 144, 144);
  // little golden bell, bigger now
  ctx.fillStyle = "#ffd94a";
  ctx.beginPath();
  ctx.moveTo(BELL.x - 19, BELL.y + 11);
  ctx.quadraticCurveTo(BELL.x - 19, BELL.y - 16, BELL.x, BELL.y - 19);
  ctx.quadraticCurveTo(BELL.x + 19, BELL.y - 16, BELL.x + 19, BELL.y + 11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e8a34c";
  ctx.fillRect(BELL.x - 22, BELL.y + 11, 44, 5);
  ctx.fillStyle = "#fff2b0";
  ctx.beginPath();
  ctx.arc(BELL.x, BELL.y + 19, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // gold pill label
  ctx.font = "bold 14px sans-serif";
  const text = "\u2726 Lonceng!";
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = "#ffd94a";
  ctx.beginPath();
  ctx.roundRect(BELL.x - w / 2, BELL.y - 52, w, 24, 12);
  ctx.fill();
  ctx.fillStyle = "#5d3a20";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, BELL.x, BELL.y - 39);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

export function drawHotspots(ctx, t, state) {
  HOTSPOTS.forEach((h, i) => {
    if (state.won) return;
    drawMarker(ctx, h.x, h.y, h.r, t, state.checked.has(h.id), h.label, i);
  });
  drawBell(ctx, t, state.bellVisible && !state.won);
}
