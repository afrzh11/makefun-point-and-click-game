// main.js — wires everything together: loop, clicks, keys, win condition.
// One job: the game's state machine and input. Drawing lives in scene.js,
// character.js and hotspots.js; words live in dialogue.js and inventory.js.
import { CANVAS_W, CANVAS_H, HOTSPOTS, WIN_LINE, OBJECTIVE } from "./config.js";
import { drawScene } from "./scene.js";
import { drawCharacters } from "./character.js";
import { drawHotspots, hitHotspot, hitBell } from "./hotspots.js";
import { createDialogue } from "./dialogue.js";
import { createInventory } from "./inventory.js";
import { applyShot } from "./shots.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
canvas.width = CANVAS_W;
canvas.height = CANVAS_H;

const state = {
  checked: new Set(),
  bellVisible: false,
  won: false,
};

const dialogue = createDialogue();
createInventory((item) => dialogue.say(`${item.name}: ${item.desc}`));

function checkWin() {
  if (!state.won && state.checked.size === HOTSPOTS.length) {
    state.bellVisible = true;
    dialogue.say(
      "Semua petunjuk ketemu! Bunyi kelinting itu dari karung beras — klik loncengnya!",
    );
  }
}

function examine(hotspot) {
  if (state.won || state.checked.has(hotspot.id)) return;
  state.checked.add(hotspot.id);
  dialogue.say(hotspot.clue);
  dialogue.log(hotspot.log);
  checkWin();
}

canvas.addEventListener("click", (event) => {
  if (state.won) return;
  const rect = canvas.getBoundingClientRect();
  const px = ((event.clientX - rect.left) / rect.width) * CANVAS_W;
  const py = ((event.clientY - rect.top) / rect.height) * CANVAS_H;
  if (hitBell(px, py, state.bellVisible)) {
    state.won = true;
    state.bellVisible = false;
    dialogue.say(WIN_LINE);
    document.getElementById("banner").hidden = false;
    return;
  }
  const hotspot = hitHotspot(px, py);
  if (hotspot) examine(hotspot);
});

window.addEventListener("keydown", (event) => {
  if (state.won) return;
  const index = ["1", "2", "3"].indexOf(event.key);
  if (index >= 0) examine(HOTSPOTS[index]);
});

function frame(t) {
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  drawScene(ctx, t);
  drawCharacters(ctx, t, state);
  drawHotspots(ctx, t, state);
  requestAnimationFrame(frame);
}

// Pose for screenshots (?shot=1..4) or start fresh for real play.
dialogue.reset();
const shot = new URLSearchParams(window.location.search).get("shot");
if (shot) {
  applyShot(shot, state, dialogue);
  if (state.won) document.getElementById("banner").hidden = false;
}

document.getElementById("objective").textContent = OBJECTIVE;
requestAnimationFrame(frame);
