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
  const pulse = 1 + 0.12 * Math.sin(t / 350 + index * 2);
  // glow ring
  ctx.strokeStyle = checked ? "rgba(120,220,140,0.9)" : "rgba(255,214,120,0.95)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = checked ? "rgba(120,220,140,0.35)" : "rgba(255,214,120,0.3)";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x, y, (r + 8) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  // number badge
  ctx.fillStyle = checked ? "#3f9e57" : "#e2703a";
  ctx.beginPath();
  ctx.arc(x, y - r - 6, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.font = "bold 14px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(checked ? "\u2713" : String(index + 1), x, y - r - 5);
  // label
  ctx.font = "bold 13px sans-serif";
  const w = ctx.measureText(label).width + 16;
  ctx.fillStyle = "rgba(20,12,8,0.78)";
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y + r + 4, w, 22, 6);
  ctx.fill();
  ctx.fillStyle = "#ffe9b0";
  ctx.fillText(label, x, y + r + 16);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

export function drawBell(ctx, t, visible) {
  if (!visible) return;
  const glow = ctx.createRadialGradient(BELL.x, BELL.y, 4, BELL.x, BELL.y, 46);
  glow.addColorStop(0, "rgba(255,230,140,0.9)");
  glow.addColorStop(1, "rgba(255,230,140,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(BELL.x - 46, BELL.y - 46, 92, 92);
  // little golden bell
  ctx.fillStyle = "#ffd94a";
  ctx.beginPath();
  ctx.moveTo(BELL.x - 14, BELL.y + 8);
  ctx.quadraticCurveTo(BELL.x - 14, BELL.y - 12, BELL.x, BELL.y - 14);
  ctx.quadraticCurveTo(BELL.x + 14, BELL.y - 12, BELL.x + 14, BELL.y + 8);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e8a34c";
  ctx.fillRect(BELL.x - 16, BELL.y + 8, 32, 4);
  ctx.fillStyle = "#fff2b0";
  ctx.beginPath();
  ctx.arc(BELL.x, BELL.y + 14, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#8a6f3f";
  ctx.font = "bold 13px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Lonceng!", BELL.x, BELL.y - 24);
  ctx.textAlign = "left";
}

export function drawHotspots(ctx, t, state) {
  HOTSPOTS.forEach((h, i) => {
    if (state.won) return;
    drawMarker(ctx, h.x, h.y, h.r, t, state.checked.has(h.id), h.label, i);
  });
  drawBell(ctx, t, state.bellVisible && !state.won);
}
