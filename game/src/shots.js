// shots.js — poses the game for its four screenshots.
// One job: translate ?shot=1..4 into a fixed game state, so every
// screenshot is a real render of the game's own code in that state.
import { HOTSPOTS, WIN_LINE } from "./config.js";

export function applyShot(shot, state, dialogue) {
  const n = Number(shot) || 1;
  if (n >= 2) {
    state.checked.add("pot");
    dialogue.log(HOTSPOTS[0].log);
    dialogue.say(HOTSPOTS[0].clue);
  }
  if (n >= 3) {
    state.checked.add("radio");
    dialogue.log(HOTSPOTS[1].log);
    state.checked.add("sack");
    dialogue.log(HOTSPOTS[2].log);
    state.bellVisible = true;
    dialogue.say(HOTSPOTS[2].clue);
  }
  if (n >= 4) {
    state.bellVisible = false;
    state.won = true;
    dialogue.say(WIN_LINE);
  }
  return n;
}
